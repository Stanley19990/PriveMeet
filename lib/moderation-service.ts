import { z } from "zod"
import { createServerClient } from "@/lib/supabase"

const reportTypes = ["profile", "message", "image", "behavior"] as const
const reportStatuses = ["pending", "reviewed", "resolved", "dismissed"] as const
const reportPriorities = ["high", "medium", "low"] as const

export const createProfileReportSchema = z.object({
  reportedUserId: z.string().uuid(),
  type: z.enum(reportTypes).default("profile"),
  reason: z.string().min(2).max(120),
  details: z.string().min(10).max(4000),
  evidence: z.string().max(1000).optional(),
})

export const updateProfileReportSchema = z.object({
  status: z.enum(reportStatuses).optional(),
  action: z.enum(["resolve", "dismiss", "suspend"]).optional(),
  moderatorNotes: z.string().max(4000).optional(),
})

export type ModerationReport = {
  id: string
  type: (typeof reportTypes)[number]
  reportedUser: string
  reportedUserId: string
  reportedBy: string
  reporterId: string | null
  reason: string
  description: string
  status: (typeof reportStatuses)[number]
  priority: (typeof reportPriorities)[number]
  timestamp: string
  evidence?: string
  moderatorNotes?: string
}

export type ProfileReviewItem = {
  id: string
  email: string
  name: string
  avatar?: string
  location: string
  profession: string
  membershipType: string
  isVerified: boolean
  verificationLevel: string
  moderationStatus: string
  riskScore: number
  joinedAt: string
  bio: string
  photos: string[]
  interests: string[]
  discoverable: boolean
  publicProfile: boolean
  verificationNotes?: string
  profileQualityScore: number
}

export const updateProfileReviewSchema = z.object({
  userId: z.string().uuid(),
  action: z.enum(["approve", "reject", "suspend", "reactivate"]),
  moderatorNotes: z.string().max(4000).optional(),
})

function normalizePriority(reason: string, type: string): (typeof reportPriorities)[number] {
  const severeSignals = ["harassment", "scam", "threat", "abuse", "blackmail", "minor", "violence"]
  const normalizedReason = reason.toLowerCase()

  if (type === "behavior" || severeSignals.some((signal) => normalizedReason.includes(signal))) {
    return "high"
  }

  if (normalizedReason.includes("fake") || normalizedReason.includes("spam")) {
    return "medium"
  }

  return "low"
}

function displayName(user: any) {
  if (!user) return "Unknown user"
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ").trim()
  return name || user.email || "Unknown user"
}

function normalizeReportStatus(status: string): ModerationReport["status"] {
  return reportStatuses.includes(status as ModerationReport["status"]) ? (status as ModerationReport["status"]) : "pending"
}

function normalizeReportType(type: string): ModerationReport["type"] {
  return reportTypes.includes(type as ModerationReport["type"]) ? (type as ModerationReport["type"]) : "profile"
}

function normalizeReportPriority(priority: string): ModerationReport["priority"] {
  return reportPriorities.includes(priority as ModerationReport["priority"])
    ? (priority as ModerationReport["priority"])
    : "medium"
}

export class ModerationService {
  static async createReport(reporterId: string, input: z.infer<typeof createProfileReportSchema>) {
    const payload = createProfileReportSchema.parse(input)
    const priority = normalizePriority(payload.reason, payload.type)

    const { data, error } = await createServerClient()
      .from("profile_reports")
      .insert({
        reporter_id: reporterId,
        reported_user_id: payload.reportedUserId,
        type: payload.type,
        reason: payload.reason,
        details: payload.details,
        evidence: payload.evidence,
        priority,
        status: "pending",
      })
      .select("*")
      .single()

    if (error) {
      throw new Error(error.message)
    }

    await createServerClient()
      .from("users")
      .update({ risk_score: 10, updated_at: new Date().toISOString() })
      .eq("id", payload.reportedUserId)
      .lt("risk_score", 10)

    return data
  }

  static async listReports(): Promise<ModerationReport[]> {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from("profile_reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)

    if (error) {
      throw new Error(error.message)
    }

    const reports = data || []
    const userIds = Array.from(
      new Set(reports.flatMap((report) => [report.reported_user_id, report.reporter_id]).filter(Boolean)),
    )

    const usersById = new Map<string, any>()
    if (userIds.length > 0) {
      const { data: users, error: usersError } = await supabase
        .from("users")
        .select("id,email,first_name,last_name")
        .in("id", userIds)

      if (usersError) {
        throw new Error(usersError.message)
      }

      for (const user of users || []) {
        usersById.set(user.id, user)
      }
    }

    return reports.map((report) => ({
      id: report.id,
      type: normalizeReportType(report.type),
      reportedUser: displayName(usersById.get(report.reported_user_id)),
      reportedUserId: report.reported_user_id,
      reportedBy: report.reporter_id ? displayName(usersById.get(report.reporter_id)) : "Anonymous report",
      reporterId: report.reporter_id,
      reason: report.reason,
      description: report.details || "",
      status: normalizeReportStatus(report.status),
      priority: normalizeReportPriority(report.priority),
      timestamp: report.created_at,
      evidence: report.evidence || undefined,
      moderatorNotes: report.moderator_notes || undefined,
    }))
  }

  static async updateReport(id: string, reviewerId: string, input: z.infer<typeof updateProfileReportSchema>) {
    const payload = updateProfileReportSchema.parse(input)
    const status =
      payload.action === "dismiss"
        ? "dismissed"
        : payload.action === "resolve" || payload.action === "suspend"
          ? "resolved"
          : payload.status

    const updates: Record<string, any> = {
      reviewer_id: reviewerId,
      moderator_notes: payload.moderatorNotes,
    }

    if (status) {
      updates.status = status
      if (status === "resolved" || status === "dismissed") {
        updates.resolved_at = new Date().toISOString()
      }
    }

    const supabase = createServerClient()
    const { data, error } = await supabase.from("profile_reports").update(updates).eq("id", id).select("*").single()

    if (error) {
      throw new Error(error.message)
    }

    if (payload.action === "suspend") {
      await supabase
        .from("users")
        .update({
          moderation_status: "suspended",
          risk_score: 100,
          updated_at: new Date().toISOString(),
        })
        .eq("id", data.reported_user_id)
    }

    return data
  }

  static async listProfileReviews(): Promise<ProfileReviewItem[]> {
    const supabase = createServerClient()
    const { data: users, error } = await supabase
      .from("users")
      .select(
        "id,email,first_name,last_name,avatar_url,membership_type,is_verified,verification_level,join_date,location,profession,moderation_status,risk_score,is_admin,deleted_at,created_at",
      )
      .is("deleted_at", null)
      .eq("is_admin", false)
      .order("risk_score", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(200)

    if (error) {
      throw new Error(error.message)
    }

    const ids = (users || []).map((user: any) => user.id)
    const profilesByUserId = new Map<string, any>()

    if (ids.length > 0) {
      const { data: profiles, error: profilesError } = await supabase
        .from("user_profiles")
        .select(
          "user_id,bio,photos,interests,public_profile,discoverable,verification_notes,profile_quality_score,created_at",
        )
        .in("user_id", ids)

      if (profilesError) {
        throw new Error(profilesError.message)
      }

      for (const profile of profiles || []) {
        profilesByUserId.set(profile.user_id, profile)
      }
    }

    return (users || []).map((user: any) => {
      const profile = profilesByUserId.get(user.id)
      return {
        id: user.id,
        email: user.email,
        name: displayName(user),
        avatar: user.avatar_url || undefined,
        location: user.location || "",
        profession: user.profession || "",
        membershipType: user.membership_type || "free",
        isVerified: Boolean(user.is_verified),
        verificationLevel: user.verification_level || "none",
        moderationStatus: user.moderation_status || "pending_review",
        riskScore: Number(user.risk_score || 0),
        joinedAt: user.join_date || user.created_at,
        bio: profile?.bio || "",
        photos: profile?.photos || [],
        interests: profile?.interests || [],
        discoverable: Boolean(profile?.discoverable),
        publicProfile: profile?.public_profile !== false,
        verificationNotes: profile?.verification_notes || undefined,
        profileQualityScore: Number(profile?.profile_quality_score || 0),
      }
    })
  }

  static async updateProfileReview(reviewerId: string, input: z.infer<typeof updateProfileReviewSchema>) {
    const payload = updateProfileReviewSchema.parse(input)
    const supabase = createServerClient()
    const now = new Date().toISOString()
    const statusByAction = {
      approve: "active",
      reject: "rejected",
      suspend: "suspended",
      reactivate: "active",
    } as const
    const riskByAction = {
      approve: 0,
      reject: 80,
      suspend: 100,
      reactivate: 10,
    } as const
    const discoverable = payload.action === "approve" || payload.action === "reactivate"

    const { error: userError } = await supabase
      .from("users")
      .update({
        moderation_status: statusByAction[payload.action],
        risk_score: riskByAction[payload.action],
        is_verified: discoverable,
        verification_level: discoverable ? "photo" : "none",
        updated_at: now,
      })
      .eq("id", payload.userId)

    if (userError) {
      throw new Error(userError.message)
    }

    const { error: profileError } = await supabase
      .from("user_profiles")
      .upsert(
        {
          user_id: payload.userId,
          discoverable,
          public_profile: discoverable,
          verification_notes: payload.moderatorNotes || null,
          profile_quality_score: discoverable ? 80 : 0,
          updated_at: now,
        },
        { onConflict: "user_id" },
      )

    if (profileError) {
      throw new Error(profileError.message)
    }

    await supabase.from("audit_logs").insert({
      actor_id: reviewerId,
      action: `profile_${payload.action}`,
      target_type: "user",
      target_id: payload.userId,
      metadata: { moderatorNotes: payload.moderatorNotes || null },
    })

    return { userId: payload.userId, action: payload.action }
  }
}
