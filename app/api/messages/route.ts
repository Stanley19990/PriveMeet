import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { MessagingService, sendMessageSchema } from "@/lib/messaging-service"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const conversationId = request.nextUrl.searchParams.get("conversationId")

  try {
    if (conversationId) {
      const messages = await MessagingService.getMessages(auth.user.id, conversationId)
      return NextResponse.json({ success: true, messages })
    }

    const inbox = await MessagingService.listConversations(auth.user.id)
    return NextResponse.json({ success: true, ...inbox })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to load messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "messages:send", 30, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const body = await request.json()
  const parsed = sendMessageSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 })
  }

  try {
    const message = await MessagingService.sendMessage(auth.user.id, parsed.data)
    return NextResponse.json({ success: true, message })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to send message" }, { status: 500 })
  }
}
