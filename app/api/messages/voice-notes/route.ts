import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { createVoiceNoteSchema, MessagingService } from "@/lib/messaging-service"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "voice-notes:create", 20, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const body = await request.json()
  const parsed = createVoiceNoteSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid voice note details" }, { status: 400 })
  }

  try {
    const result = await MessagingService.createVoiceNote(auth.user.id, parsed.data)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to save voice note" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const conversationId = request.nextUrl.searchParams.get("conversationId") || ""
  const storagePath = request.nextUrl.searchParams.get("storagePath") || ""

  if (!conversationId || !storagePath) {
    return NextResponse.json({ error: "Missing voice note details" }, { status: 400 })
  }

  try {
    const signedUrl = await MessagingService.createVoiceNoteSignedUrl(auth.user.id, conversationId, storagePath)
    return NextResponse.json({ success: true, signedUrl })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to load voice note" }, { status: 500 })
  }
}
