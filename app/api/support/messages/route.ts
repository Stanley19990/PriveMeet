import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { MessagingService } from "@/lib/messaging-service"
import { createServerClient } from "@/lib/supabase"

async function getSupportAdmin() {
  const { data, error } = await createServerClient()
    .from("users")
    .select("id,email,first_name,last_name,avatar_url,is_verified")
    .eq("is_admin", true)
    .eq("moderation_status", "active")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

function displayName(user: any) {
  const name = [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim()
  return name || user?.email || "PrivMeet Support"
}

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const admin = await getSupportAdmin()

    if (!admin?.id) {
      return NextResponse.json({ success: true, admin: null, conversation: null, messages: [] })
    }

    const inbox = await MessagingService.listConversations(auth.user.id)
    const conversation = inbox.conversations.find((item) => item.participants.includes(admin.id)) || null
    const messages = conversation ? await MessagingService.getMessages(auth.user.id, conversation.id) : []

    return NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        name: displayName(admin),
        email: admin.email,
        avatar: admin.avatar_url || "/placeholder.svg",
        isVerified: Boolean(admin.is_verified),
      },
      conversation,
      messages,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load support messages" },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const admin = await getSupportAdmin()
    const body = await request.json()
    const messageBody = String(body.body || "").trim()
    const conversationId = body.conversationId ? String(body.conversationId) : undefined

    if (!admin?.id) {
      return NextResponse.json({ error: "Support admin is not configured yet" }, { status: 503 })
    }

    if (!messageBody) {
      return NextResponse.json({ error: "Message cannot be empty" }, { status: 400 })
    }

    const message = await MessagingService.sendMessage(auth.user.id, {
      conversationId,
      recipientId: conversationId ? undefined : admin.id,
      body: messageBody,
      type: "text",
    })

    return NextResponse.json({ success: true, message })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send support message" },
      { status: 500 },
    )
  }
}
