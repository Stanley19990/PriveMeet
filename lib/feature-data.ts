import { z } from "zod"
import { createServerClient } from "@/lib/supabase"
import { canStartCall, hasMembership } from "@/lib/access-control"
import type { MembershipType } from "@/lib/platform-types"

export const createGiftOrderSchema = z.object({
  giftId: z.string().min(1),
  recipientId: z.string().min(1),
  message: z.string().max(1000).optional(),
  anonymous: z.boolean().default(false),
})

export const upsertGiftCatalogSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2).max(160),
  description: z.string().min(5).max(1000),
  category: z.string().min(2).max(120),
  price: z.number().min(0).max(100000),
  currency: z.string().max(8).default("USD"),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isPremium: z.boolean().default(false),
  requiresDelivery: z.boolean().default(false),
  active: z.boolean().default(true),
})

export const createEventApplicationSchema = z.object({
  eventId: z.string().min(1),
  userId: z.string().min(1),
})

export const createEventSubmissionSchema = z.object({
  title: z.string().min(3).max(160),
  description: z.string().min(20).max(3000),
  city: z.string().min(2).max(120),
  venue: z.string().max(180).optional(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().optional(),
  eventType: z.enum(["one_time", "recurring"]).default("one_time"),
  hostType: z.enum(["member_hosted", "venue_partner", "privmeet_official"]).default("member_hosted"),
  recurrenceRule: z.string().max(240).optional(),
  price: z.number().min(0).max(100000).default(0),
  capacity: z.number().int().min(2).max(1000).default(20),
  submissionFee: z.number().min(0).max(100000).default(0),
  organizerPayoutType: z.enum(["none", "fixed", "percentage"]).default("none"),
  organizerPayoutRate: z.number().min(0).max(100).default(0),
  category: z.string().max(120).optional(),
  features: z.array(z.string().max(120)).max(12).default([]),
  dressCode: z.string().max(120).optional(),
  ageRange: z.string().max(80).optional(),
  imageUrl: z.string().url().optional(),
  mediaUrls: z.array(z.string().url()).max(8).default([]),
  safetyPlan: z.string().min(20).max(3000),
  guestRequirements: z.string().max(1500).optional(),
  refundPolicy: z.string().max(1500).optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().max(60).optional(),
  minimumMembership: z.enum(["free", "premium", "vip", "concierge"]).default("premium"),
})

export const createCallRequestSchema = z.object({
  conversationId: z.string().min(1),
  type: z.enum(["audio", "video"]),
  scheduledFor: z.string().datetime().optional(),
})

export class GiftService {
  static async getCatalog() {
    const { data, error } = await createServerClient()
      .from("gift_catalog")
      .select("*")
      .eq("active", true)
      .order("price", { ascending: true })

    if (error) {
      console.error("Get gift catalog failed:", error)
      return []
    }

    return data
  }

  static async createOrder(senderId: string, input: z.infer<typeof createGiftOrderSchema>) {
    const payload = createGiftOrderSchema.parse(input)
    const { data, error } = await createServerClient()
      .from("gift_orders")
      .insert({
        gift_id: payload.giftId,
        sender_id: senderId,
        recipient_id: payload.recipientId,
        message: payload.message,
        anonymous: payload.anonymous,
        status: "pending_acceptance",
        payment_status: "pending",
      })
      .select("*")
      .single()

    if (error) {
      console.error("Create gift order failed:", error)
      return null
    }

    return data
  }

  static async listAdminOrders() {
    const { data, error } = await createServerClient()
      .from("gift_orders")
      .select(`
        *,
        gift_catalog(*),
        sender:users!gift_orders_sender_id_fkey(id, first_name, last_name, email),
        recipient:users!gift_orders_recipient_id_fkey(id, first_name, last_name, email)
      `)
      .order("created_at", { ascending: false })
      .limit(200)

    if (error) throw new Error(error.message)
    return data || []
  }

  static async listAdminCatalog() {
    const { data, error } = await createServerClient()
      .from("gift_catalog")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  }

  static async upsertCatalog(input: z.infer<typeof upsertGiftCatalogSchema>) {
    const payload = upsertGiftCatalogSchema.parse(input)
    const row = {
      ...(payload.id ? { id: payload.id } : {}),
      name: payload.name,
      description: payload.description,
      category: payload.category,
      price: payload.price,
      currency: payload.currency,
      image_url: payload.imageUrl || null,
      is_premium: payload.isPremium,
      requires_delivery: payload.requiresDelivery,
      active: payload.active,
      updated_at: new Date().toISOString(),
    }

    const { data, error } = await createServerClient()
      .from("gift_catalog")
      .upsert(row)
      .select("*")
      .single()

    if (error) throw new Error(error.message)
    return data
  }

  static async updateOrderStatus(orderId: string, status: string, paymentStatus?: string) {
    const updates: Record<string, any> = {
      status,
      updated_at: new Date().toISOString(),
    }
    if (paymentStatus) updates.payment_status = paymentStatus

    const { data, error } = await createServerClient()
      .from("gift_orders")
      .update(updates)
      .eq("id", orderId)
      .select("*")
      .single()

    if (error) throw new Error(error.message)
    return data
  }
}

export class EventService {
  static async listAdminEvents() {
    const { data, error } = await createServerClient()
      .from("elite_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)

    if (error) throw new Error(error.message)
    return data || []
  }

  static async updateEventReview(
    eventId: string,
    adminId: string,
    input: { status: "pending" | "published" | "rejected" | "draft"; adminNotes?: string },
  ) {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from("elite_events")
      .update({
        status: input.status,
        admin_notes: input.adminNotes || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", eventId)
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    if (input.adminNotes) {
      await supabase.from("event_review_comments").insert({
        event_id: eventId,
        author_id: adminId,
        visibility: "organizer",
        body: input.adminNotes,
      })
    }

    return data
  }

  static async listPublishedEvents(city?: string) {
    let query = createServerClient()
      .from("elite_events")
      .select("*")
      .eq("status", "published")
      .order("starts_at", { ascending: true })

    if (city) {
      query = query.ilike("city", city)
    }

    const { data, error } = await query

    if (error) {
      console.error("List events failed:", error)
      return []
    }

    return data
  }

  static async apply(input: z.infer<typeof createEventApplicationSchema>) {
    const payload = createEventApplicationSchema.parse(input)
    const { data, error } = await createServerClient()
      .from("event_applications")
      .insert({
        event_id: payload.eventId,
        user_id: payload.userId,
        status: "pending",
        ticket_status: "pending",
      })
      .select("*")
      .single()

    if (error) {
      console.error("Create event application failed:", error)
      return null
    }

    return data
  }

  static async submitEvent(userId: string, input: z.infer<typeof createEventSubmissionSchema>) {
    const payload = createEventSubmissionSchema.parse(input)
    const supabase = createServerClient()

    const { data: user, error: userError } = await supabase
      .from("users")
      .select("id,membership_type,first_name,last_name")
      .eq("id", userId)
      .single()

    if (userError || !user) {
      throw new Error("User profile not found")
    }

    if (!["premium", "vip", "concierge"].includes(user.membership_type)) {
      throw new Error("Premium membership is required to submit events")
    }

    const { data, error } = await supabase
      .from("elite_events")
      .insert({
        title: payload.title,
        description: payload.description,
        city: payload.city,
        venue: payload.venue,
        starts_at: payload.startsAt,
        ends_at: payload.endsAt,
        event_type: payload.eventType,
        host_type: payload.hostType,
        recurrence_rule: payload.eventType === "recurring" ? payload.recurrenceRule : null,
        price: payload.price,
        capacity: payload.capacity,
        submission_fee: payload.submissionFee,
        organizer_payout_type: payload.organizerPayoutType,
        organizer_payout_rate: payload.organizerPayoutRate,
        currency: "USD",
        requires_verification: true,
        minimum_membership: payload.minimumMembership,
        status: "pending",
        image_url: payload.imageUrl,
        submitted_by: userId,
        organizer: [user.first_name, user.last_name].filter(Boolean).join(" ") || "PrivMeet member",
        category: payload.category,
        features: payload.features,
        media_urls: payload.mediaUrls,
        dress_code: payload.dressCode,
        age_range: payload.ageRange,
        safety_plan: payload.safetyPlan,
        guest_requirements: payload.guestRequirements,
        refund_policy: payload.refundPolicy,
        contact_email: payload.contactEmail,
        contact_phone: payload.contactPhone,
      })
      .select("*")
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return data
  }
}

export class CallService {
  static async requestCall(requesterId: string, input: z.infer<typeof createCallRequestSchema>) {
    const payload = createCallRequestSchema.parse(input)
    const supabase = createServerClient()

    const { data: participants, error: participantsError } = await supabase
      .from("conversation_participants")
      .select("user_id, accepted")
      .eq("conversation_id", payload.conversationId)

    if (participantsError) throw new Error(participantsError.message)

    const requester = (participants || []).find((participant) => participant.user_id === requesterId)
    const recipient = (participants || []).find((participant) => participant.user_id !== requesterId)

    if (!requester || !recipient) {
      throw new Error("Conversation not found")
    }

    const hasAcceptedConversation = Boolean(requester.accepted && recipient.accepted)

    const { data: users, error: usersError } = await supabase
      .from("users")
      .select("id,membership_type,moderation_status,deleted_at")
      .in("id", [requesterId, recipient.user_id])

    if (usersError) throw new Error(usersError.message)

    const requesterUser = (users || []).find((item) => item.id === requesterId)
    const recipientUser = (users || []).find((item) => item.id === recipient.user_id)
    const requesterMembership = (requesterUser?.membership_type || "free") as MembershipType

    if (!canStartCall(requesterMembership, hasAcceptedConversation)) {
      throw new Error("Premium membership and an accepted conversation are required to start calls")
    }

    if (recipientUser?.deleted_at || recipientUser?.moderation_status !== "active") {
      throw new Error("This member is not available for calls")
    }

    const { data: recipientProfile, error: profileError } = await supabase
      .from("user_profiles")
      .select("allow_calls_from")
      .eq("user_id", recipient.user_id)
      .maybeSingle()

    if (profileError) throw new Error(profileError.message)

    const allowCallsFrom = recipientProfile?.allow_calls_from || "matches"
    if (allowCallsFrom === "none") {
      throw new Error("This member is not accepting calls")
    }
    if (allowCallsFrom === "premium" && !hasMembership(requesterMembership, "premium")) {
      throw new Error("Premium membership is required to call this member")
    }

    const cooldownSince = new Date(Date.now() - 2 * 60 * 1000).toISOString()
    const { data: recentCalls, error: recentError } = await supabase
      .from("conversation_calls")
      .select("id")
      .eq("requester_id", requesterId)
      .eq("recipient_id", recipient.user_id)
      .eq("status", "requested")
      .gte("created_at", cooldownSince)
      .limit(1)

    if (recentError) throw new Error(recentError.message)
    if ((recentCalls || []).length > 0) {
      throw new Error("Please wait before sending another call request")
    }

    const roomSeed =
      typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`

    const { data, error } = await supabase
      .from("conversation_calls")
      .insert({
        conversation_id: payload.conversationId,
        requester_id: requesterId,
        recipient_id: recipient.user_id,
        type: payload.type,
        status: "requested",
        scheduled_for: payload.scheduledFor,
        provider_room_id: `privmeet-${roomSeed}`,
      })
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    await supabase.from("messages").insert({
      conversation_id: payload.conversationId,
      sender_id: requesterId,
      body: `${payload.type === "video" ? "Video" : "Audio"} call requested`,
      type: "text",
      delivered_at: new Date().toISOString(),
    })

    await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", payload.conversationId)

    return data
  }

  static async getCall(userId: string, callId: string) {
    const { data, error } = await createServerClient()
      .from("conversation_calls")
      .select("*")
      .eq("id", callId)
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (!data) throw new Error("Call not found")
    if (data.requester_id !== userId && data.recipient_id !== userId) {
      throw new Error("Call not found")
    }

    return data
  }

  static async updateCallStatus(userId: string, callId: string, status: "accepted" | "declined" | "ended" | "missed") {
    const supabase = createServerClient()
    const { data: call, error: callError } = await supabase
      .from("conversation_calls")
      .select("*")
      .eq("id", callId)
      .maybeSingle()

    if (callError) throw new Error(callError.message)
    if (!call) throw new Error("Call not found")
    if (call.requester_id !== userId && call.recipient_id !== userId) {
      throw new Error("Call not found")
    }

    if ((status === "accepted" || status === "declined") && call.recipient_id !== userId) {
      throw new Error("Only the recipient can answer this call")
    }

    const updates: Record<string, string> = { status }
    if (status === "accepted") updates.started_at = new Date().toISOString()
    if (status === "ended" || status === "declined" || status === "missed") updates.ended_at = new Date().toISOString()

    const { data, error } = await supabase
      .from("conversation_calls")
      .update(updates)
      .eq("id", callId)
      .select("*")
      .single()

    if (error) throw new Error(error.message)
    return data
  }
}
