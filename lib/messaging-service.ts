import { z } from "zod"
import { createServerClient } from "@/lib/supabase"
import { canSendVoiceNote, getVoiceNoteLimitSeconds } from "@/lib/access-control"
import type { MembershipType } from "@/lib/platform-types"

export const sendMessageSchema = z.object({
  conversationId: z.string().uuid().optional(),
  recipientId: z.string().uuid().optional(),
  body: z.string().min(1).max(4000),
  type: z.enum(["text", "image", "video", "audio", "file"]).default("text"),
  fileUrl: z.string().url().optional(),
})

export const adminSendMessageSchema = z.object({
  conversationId: z.string().uuid().optional(),
  recipientId: z.string().uuid().optional(),
  recipientEmail: z.string().email().optional(),
  body: z.string().min(1).max(4000),
  context: z.enum(["support", "event", "verification", "moderation", "general"]).default("support"),
})

export const createVoiceNoteSchema = z.object({
  conversationId: z.string().uuid(),
  storagePath: z.string().min(1).max(1000),
  durationSeconds: z.number().int().min(1).max(600),
  mimeType: z.string().min(1).max(120),
})

function mapMessage(message: any, currentUserId: string) {
  const isOwnMessage = message.sender_id === currentUserId
  const isRead = Boolean(message.read_at) || isOwnMessage
  return {
    id: message.id,
    conversationId: message.conversation_id,
    senderId: message.sender_id,
    receiverId: "",
    content: message.body || "",
    timestamp: message.created_at,
    type: message.type || "text",
    fileUrl: message.file_url || undefined,
    isRead,
    deliveryStatus: message.read_at ? "read" : message.delivered_at ? "delivered" : "sent",
    deliveredAt: message.delivered_at || undefined,
    readAt: message.read_at || undefined,
  }
}

function displayName(user: any) {
  if (!user) return "Unknown member"
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ").trim()
  return name || user.email || "Unknown member"
}

export class MessagingService {
  static async searchUsersForAdmin(query = "") {
    const cleanedQuery = query.trim()
    let request = createServerClient()
      .from("users")
      .select("id,email,first_name,last_name,avatar_url,membership_type,is_verified,is_admin,moderation_status,last_active_at")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(30)

    if (cleanedQuery) {
      request = request.or(
        `email.ilike.%${cleanedQuery}%,first_name.ilike.%${cleanedQuery}%,last_name.ilike.%${cleanedQuery}%`,
      )
    }

    const { data, error } = await request
    if (error) throw new Error(error.message)

    return (data || []).map((user) => ({
      id: user.id,
      email: user.email,
      name: displayName(user),
      avatar: user.avatar_url || "/placeholder.svg",
      membershipType: user.membership_type,
      isVerified: Boolean(user.is_verified),
      isAdmin: Boolean(user.is_admin),
      moderationStatus: user.moderation_status,
      lastSeen: user.last_active_at,
    }))
  }

  static async listConversations(userId: string) {
    const supabase = createServerClient()
    const { data: mine, error } = await supabase
      .from("conversation_participants")
      .select("conversation_id")
      .eq("user_id", userId)

    if (error) throw new Error(error.message)

    const conversationIds = (mine || []).map((row) => row.conversation_id)
    if (conversationIds.length === 0) return { conversations: [], contacts: [] }

    const { data: participants, error: participantsError } = await supabase
      .from("conversation_participants")
      .select("conversation_id,user_id")
      .in("conversation_id", conversationIds)

    if (participantsError) throw new Error(participantsError.message)

    const otherUserIds = Array.from(
      new Set((participants || []).map((row) => row.user_id).filter((id) => id && id !== userId)),
    )

    const usersById = new Map<string, any>()
    if (otherUserIds.length > 0) {
      const { data: users, error: usersError } = await supabase
        .from("users")
        .select("id,email,first_name,last_name,avatar_url,membership_type,is_verified,last_active_at")
        .in("id", otherUserIds)

      if (usersError) throw new Error(usersError.message)

      for (const user of users || []) usersById.set(user.id, user)
    }

    const { data: latestMessages, error: messagesError } = await supabase
      .from("messages")
      .select("*")
      .in("conversation_id", conversationIds)
      .order("created_at", { ascending: false })

    if (messagesError) throw new Error(messagesError.message)

    const latestByConversation = new Map<string, any>()
    const unreadByConversation = new Map<string, number>()
    for (const message of latestMessages || []) {
      if (!latestByConversation.has(message.conversation_id)) {
        latestByConversation.set(message.conversation_id, message)
      }

      if (message.sender_id !== userId && !message.read_at) {
        unreadByConversation.set(message.conversation_id, (unreadByConversation.get(message.conversation_id) || 0) + 1)
      }
    }

    const contacts = otherUserIds.map((id) => {
      const user = usersById.get(id)
      return {
        id,
        name: displayName(user),
        avatar: user?.avatar_url || "/placeholder.svg",
        isOnline: Boolean(user?.last_active_at && Date.now() - new Date(user.last_active_at).getTime() < 10 * 60 * 1000),
        isPremium: user?.membership_type === "premium" || user?.membership_type === "vip" || user?.membership_type === "concierge",
        isVerified: Boolean(user?.is_verified),
        lastSeen: user?.last_active_at || null,
      }
    })

    const conversations = conversationIds.map((conversationId) => {
      const participantIds = (participants || [])
        .filter((participant) => participant.conversation_id === conversationId)
        .map((participant) => participant.user_id)
      const lastMessage = latestByConversation.get(conversationId)

      return {
        id: conversationId,
        participants: participantIds,
        lastMessage: lastMessage
          ? mapMessage(lastMessage, userId)
          : {
              id: `${conversationId}-empty`,
              conversationId,
              senderId: userId,
              receiverId: "",
              content: "Conversation started",
              timestamp: new Date().toISOString(),
              type: "text",
              isRead: true,
            },
        unreadCount: unreadByConversation.get(conversationId) || 0,
        isPremium: true,
      }
    })

    return { conversations, contacts }
  }

  static async resolveUserByEmail(email: string) {
    const { data, error } = await createServerClient()
      .from("users")
      .select("id,email,first_name,last_name,avatar_url,membership_type,is_verified,is_admin,moderation_status,last_active_at")
      .ilike("email", email)
      .maybeSingle()

    if (error) throw new Error(error.message)
    return data
  }

  static async getMessages(userId: string, conversationId: string) {
    await this.requireParticipant(userId, conversationId)

    const supabase = createServerClient()
    await supabase
      .from("messages")
      .update({ read_at: new Date().toISOString() })
      .eq("conversation_id", conversationId)
      .neq("sender_id", userId)
      .is("read_at", null)

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })

    if (error) throw new Error(error.message)

    return (data || []).map((message) => mapMessage(message, userId))
  }

  static async sendMessage(userId: string, input: z.infer<typeof sendMessageSchema>) {
    const payload = sendMessageSchema.parse(input)
    const conversationId = payload.conversationId || (await this.findOrCreateConversation(userId, payload.recipientId))

    await this.requireParticipant(userId, conversationId)

    const { data, error } = await createServerClient()
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: userId,
        body: payload.body,
        type: payload.type,
        file_url: payload.fileUrl,
        delivered_at: new Date().toISOString(),
      })
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    await createServerClient()
      .from("conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId)

    return mapMessage(data, userId)
  }

  static async sendAdminMessage(adminId: string, input: z.infer<typeof adminSendMessageSchema>) {
    const payload = adminSendMessageSchema.parse(input)
    let recipientId = payload.recipientId

    if (!recipientId && payload.recipientEmail) {
      const recipient = await this.resolveUserByEmail(payload.recipientEmail)
      recipientId = recipient?.id
    }

    const conversationId =
      payload.conversationId || (await this.findOrCreateConversation(adminId, recipientId, { acceptedByRecipient: true }))

    await this.requireParticipant(adminId, conversationId)

    const { data, error } = await createServerClient()
      .from("messages")
      .insert({
        conversation_id: conversationId,
        sender_id: adminId,
        body: payload.body,
        type: "text",
        delivered_at: new Date().toISOString(),
      })
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    await createServerClient()
      .from("conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId)

    return {
      conversationId,
      message: mapMessage(data, adminId),
    }
  }

  static async createVoiceNote(userId: string, input: z.infer<typeof createVoiceNoteSchema>) {
    const payload = createVoiceNoteSchema.parse(input)
    await this.requireParticipant(userId, payload.conversationId)

    const supabase = createServerClient()
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("membership_type,moderation_status,deleted_at")
      .eq("id", userId)
      .single()

    if (userError) throw new Error(userError.message)

    const membership = (user?.membership_type || "free") as MembershipType
    if (!canSendVoiceNote(membership)) {
      throw new Error("Premium membership is required to send voice notes")
    }

    if (user?.deleted_at || user?.moderation_status !== "active") {
      throw new Error("Your account is not eligible to send voice notes")
    }

    if (!payload.storagePath.startsWith(`${userId}/`)) {
      throw new Error("Invalid voice note storage path")
    }

    if (payload.durationSeconds > getVoiceNoteLimitSeconds(membership)) {
      throw new Error("Voice note is longer than your membership allows")
    }

    const { data, error } = await supabase
      .from("voice_notes")
      .insert({
        conversation_id: payload.conversationId,
        sender_id: userId,
        storage_path: payload.storagePath,
        duration_seconds: payload.durationSeconds,
        mime_type: payload.mimeType,
      })
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    const { data: message, error: messageError } = await supabase
      .from("messages")
      .insert({
        conversation_id: payload.conversationId,
        sender_id: userId,
        body: `Voice note (${payload.durationSeconds}s)`,
        type: "audio",
        file_url: payload.storagePath,
        delivered_at: new Date().toISOString(),
      })
      .select("*")
      .single()

    if (messageError) throw new Error(messageError.message)

    await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", payload.conversationId)

    return { voiceNote: data, message: mapMessage(message, userId) }
  }

  static async createVoiceNoteSignedUrl(userId: string, conversationId: string, storagePath: string) {
    await this.requireParticipant(userId, conversationId)

    const supabase = createServerClient()
    const { data: voiceNote, error: voiceNoteError } = await supabase
      .from("voice_notes")
      .select("id")
      .eq("conversation_id", conversationId)
      .eq("storage_path", storagePath)
      .maybeSingle()

    if (voiceNoteError) throw new Error(voiceNoteError.message)
    if (!voiceNote) throw new Error("Voice note not found")

    const { data, error } = await supabase.storage.from("voice-notes").createSignedUrl(storagePath, 60 * 10)
    if (error) throw new Error(error.message)

    return data.signedUrl
  }

  private static async requireParticipant(userId: string, conversationId: string) {
    const { data, error } = await createServerClient()
      .from("conversation_participants")
      .select("conversation_id")
      .eq("conversation_id", conversationId)
      .eq("user_id", userId)
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (!data) throw new Error("Conversation not found")
  }

  private static async findOrCreateConversation(
    userId: string,
    recipientId?: string,
    options: { acceptedByRecipient?: boolean } = {},
  ) {
    if (!recipientId) throw new Error("Conversation or recipient is required")
    if (recipientId === userId) throw new Error("Cannot create a conversation with yourself")

    const supabase = createServerClient()
    const { data: mine, error: mineError } = await supabase
      .from("conversation_participants")
      .select("conversation_id")
      .eq("user_id", userId)

    if (mineError) throw new Error(mineError.message)

    const myConversationIds = (mine || []).map((row) => row.conversation_id)
    if (myConversationIds.length > 0) {
      const { data: existing, error: existingError } = await supabase
        .from("conversation_participants")
        .select("conversation_id")
        .eq("user_id", recipientId)
        .in("conversation_id", myConversationIds)
        .limit(1)
        .maybeSingle()

      if (existingError) throw new Error(existingError.message)
      if (existing?.conversation_id) return existing.conversation_id
    }

    const { data: conversation, error } = await supabase.from("conversations").insert({}).select("id").single()
    if (error) throw new Error(error.message)

    const { error: participantError } = await supabase.from("conversation_participants").insert([
      { conversation_id: conversation.id, user_id: userId, accepted: true },
      { conversation_id: conversation.id, user_id: recipientId, accepted: Boolean(options.acceptedByRecipient) },
    ])

    if (participantError) throw new Error(participantError.message)
    return conversation.id
  }
}
