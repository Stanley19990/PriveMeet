import { z } from "zod"
import { createServerClient } from "@/lib/supabase"

export const updateProfileSchema = z.object({
  firstName: z.string().min(1).max(80).optional(),
  lastName: z.string().min(1).max(80).optional(),
  location: z.string().max(120).optional(),
  profession: z.string().max(120).optional(),
  income: z.string().max(80).optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().max(80).optional(),
  education: z.string().max(160).optional(),
  avatar: z.string().url().optional().or(z.literal("")),
  bio: z.string().max(1200).optional(),
  photos: z.array(z.string()).max(8).optional(),
  interests: z.array(z.string().max(40)).max(20).optional(),
  lifestyle: z.array(z.string().max(80)).max(20).optional(),
  relationshipGoals: z.array(z.string().max(120)).max(12).optional(),
  favoriteExperiences: z.array(z.string().max(120)).max(12).optional(),
  languages: z.array(z.string().max(80)).max(12).optional(),
  height: z.string().max(40).optional(),
  bodyType: z.string().max(80).optional(),
  smoking: z.string().max(80).optional(),
  drinking: z.string().max(80).optional(),
  children: z.string().max(80).optional(),
  city: z.string().max(120).optional(),
  country: z.string().max(120).optional(),
  travelFrequency: z.string().max(120).optional(),
  idealFirstDate: z.string().max(600).optional(),
  seekingAgeMin: z.number().int().min(18).max(99).optional(),
  seekingAgeMax: z.number().int().min(18).max(99).optional(),
  seekingLocation: z.string().max(160).optional(),
  profileFaqs: z
    .array(
      z.object({
        question: z.string().max(160),
        answer: z.string().max(600),
      }),
    )
    .max(8)
    .optional(),
  preferences: z.record(z.any()).optional(),
  publicProfile: z.boolean().optional(),
  discoverable: z.boolean().optional(),
  privateAlbumEnabled: z.boolean().optional(),
  allowMessagesFrom: z.enum(["none", "matches", "premium", "everyone"]).optional(),
  allowCallsFrom: z.enum(["none", "matches", "premium"]).optional(),
})

export interface AppProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  membershipType: "free" | "premium"
  verificationLevel: string
  isVerified: boolean
  isAdmin: boolean
  joinDate: string
  location: string
  profession: string
  income?: string
  dateOfBirth?: string
  gender?: string
  education?: string
  moderationStatus: string
  riskScore: number
  bio: string
  photos: string[]
  interests: string[]
  lifestyle: string[]
  relationshipGoals: string[]
  favoriteExperiences: string[]
  languages: string[]
  profileDetails: Record<string, any>
  profileFaqs: { question: string; answer: string }[]
  preferences: Record<string, any>
  stats: Record<string, any>
  privacy: {
    publicProfile: boolean
    discoverable: boolean
    privateAlbumEnabled: boolean
    allowMessagesFrom: string
    allowCallsFrom: string
  }
}

function normalizeProfile(user: any, profile: any): AppProfile {
  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name || "",
    lastName: user.last_name || "",
    avatar: user.avatar_url || undefined,
    membershipType: user.membership_type === "premium" ? "premium" : "free",
    verificationLevel: user.verification_level || "none",
    isVerified: Boolean(user.is_verified),
    isAdmin: Boolean(user.is_admin),
    joinDate: user.join_date || user.created_at,
    location: user.location || "",
    profession: user.profession || "",
    income: user.income || undefined,
    dateOfBirth: user.date_of_birth || undefined,
    gender: user.gender || undefined,
    education: user.education || profile?.profile_details?.education || undefined,
    moderationStatus: user.moderation_status || "active",
    riskScore: Number(user.risk_score || 0),
    bio: profile?.bio || "",
    photos: profile?.photos || (user.avatar_url ? [user.avatar_url] : []),
    interests: profile?.interests || [],
    lifestyle: profile?.lifestyle || [],
    relationshipGoals: profile?.relationship_goals || profile?.preferences?.lookingFor || [],
    favoriteExperiences: profile?.favorite_experiences || [],
    languages: profile?.languages || [],
    profileDetails: profile?.profile_details || {},
    profileFaqs: profile?.profile_faqs || [],
    preferences: profile?.preferences || {},
    stats: profile?.stats || { profileViews: 0, matches: 0, messages: 0 },
    privacy: {
      publicProfile: profile?.public_profile !== false,
      discoverable: profile?.discoverable !== false,
      privateAlbumEnabled: Boolean(profile?.private_album_enabled),
      allowMessagesFrom: profile?.allow_messages_from || "matches",
      allowCallsFrom: profile?.allow_calls_from || "matches",
    },
  }
}

export class ProfileService {
  static async getById(userId: string) {
    const supabase = createServerClient()
    const { data: user, error: userError } = await supabase.from("users").select("*").eq("id", userId).single()

    if (userError || !user) {
      return null
    }

    const { data: profile } = await supabase.from("user_profiles").select("*").eq("user_id", userId).maybeSingle()
    return normalizeProfile(user, profile)
  }

  static async update(userId: string, input: z.infer<typeof updateProfileSchema>) {
    const payload = updateProfileSchema.parse(input)
    const supabase = createServerClient()
    const { data: existingProfile } = await supabase
      .from("user_profiles")
      .select("profile_details")
      .eq("user_id", userId)
      .maybeSingle()

    const userUpdates: Record<string, any> = {
      updated_at: new Date().toISOString(),
    }

    if (payload.firstName !== undefined) userUpdates.first_name = payload.firstName
    if (payload.lastName !== undefined) userUpdates.last_name = payload.lastName
    if (payload.location !== undefined) userUpdates.location = payload.location
    if (payload.profession !== undefined) userUpdates.profession = payload.profession
    if (payload.income !== undefined) userUpdates.income = payload.income
    if (payload.dateOfBirth !== undefined) userUpdates.date_of_birth = payload.dateOfBirth || null
    if (payload.gender !== undefined) userUpdates.gender = payload.gender
    if (payload.education !== undefined) userUpdates.education = payload.education
    if (payload.avatar !== undefined) userUpdates.avatar_url = payload.avatar || null

    const { error: userError } = await supabase.from("users").update(userUpdates).eq("id", userId)

    if (userError) {
      throw new Error(userError.message)
    }

    const profileUpdates: Record<string, any> = {
      updated_at: new Date().toISOString(),
    }

    if (payload.bio !== undefined) profileUpdates.bio = payload.bio
    if (payload.photos !== undefined) profileUpdates.photos = payload.photos
    if (payload.interests !== undefined) profileUpdates.interests = payload.interests
    if (payload.lifestyle !== undefined) profileUpdates.lifestyle = payload.lifestyle
    if (payload.relationshipGoals !== undefined) profileUpdates.relationship_goals = payload.relationshipGoals
    if (payload.favoriteExperiences !== undefined) profileUpdates.favorite_experiences = payload.favoriteExperiences
    if (payload.languages !== undefined) profileUpdates.languages = payload.languages
    if (payload.profileFaqs !== undefined) profileUpdates.profile_faqs = payload.profileFaqs
    if (payload.preferences !== undefined) profileUpdates.preferences = payload.preferences
    const profileDetails = {
      ...(payload.education !== undefined ? { education: payload.education } : {}),
      ...(payload.height !== undefined ? { height: payload.height } : {}),
      ...(payload.bodyType !== undefined ? { bodyType: payload.bodyType } : {}),
      ...(payload.smoking !== undefined ? { smoking: payload.smoking } : {}),
      ...(payload.drinking !== undefined ? { drinking: payload.drinking } : {}),
      ...(payload.children !== undefined ? { children: payload.children } : {}),
      ...(payload.city !== undefined ? { city: payload.city } : {}),
      ...(payload.country !== undefined ? { country: payload.country } : {}),
      ...(payload.travelFrequency !== undefined ? { travelFrequency: payload.travelFrequency } : {}),
      ...(payload.idealFirstDate !== undefined ? { idealFirstDate: payload.idealFirstDate } : {}),
      ...(payload.seekingAgeMin !== undefined ? { seekingAgeMin: payload.seekingAgeMin } : {}),
      ...(payload.seekingAgeMax !== undefined ? { seekingAgeMax: payload.seekingAgeMax } : {}),
      ...(payload.seekingLocation !== undefined ? { seekingLocation: payload.seekingLocation } : {}),
    }
    if (Object.keys(profileDetails).length > 0) {
      profileUpdates.profile_details = {
        ...(existingProfile?.profile_details || {}),
        ...profileDetails,
      }
    }
    if (payload.publicProfile !== undefined) profileUpdates.public_profile = payload.publicProfile
    if (payload.discoverable !== undefined) profileUpdates.discoverable = payload.discoverable
    if (payload.privateAlbumEnabled !== undefined) profileUpdates.private_album_enabled = payload.privateAlbumEnabled
    if (payload.allowMessagesFrom !== undefined) profileUpdates.allow_messages_from = payload.allowMessagesFrom
    if (payload.allowCallsFrom !== undefined) profileUpdates.allow_calls_from = payload.allowCallsFrom

    const { error: profileError } = await supabase
      .from("user_profiles")
      .upsert({ user_id: userId, ...profileUpdates }, { onConflict: "user_id" })

    if (profileError) {
      throw new Error(profileError.message)
    }

    return ProfileService.getById(userId)
  }

  static async discover(currentUserId?: string, limit = 24) {
    const supabase = createServerClient()
    const { data: users, error } = await supabase
      .from("users")
      .select("*")
      .eq("moderation_status", "active")
      .is("deleted_at", null)
      .neq("id", currentUserId || "00000000-0000-0000-0000-000000000000")
      .order("last_active_at", { ascending: false, nullsFirst: false })
      .limit(limit)

    if (error || !users?.length) {
      return []
    }

    const ids = users.map((user: any) => user.id)
    const { data: profiles } = await supabase
      .from("user_profiles")
      .select("*")
      .in("user_id", ids)
      .eq("public_profile", true)
      .eq("discoverable", true)

    const profileByUserId = new Map((profiles || []).map((profile: any) => [profile.user_id, profile]))

    return users
      .filter((user: any) => profileByUserId.has(user.id))
      .map((user: any) => normalizeProfile(user, profileByUserId.get(user.id)))
  }
}
