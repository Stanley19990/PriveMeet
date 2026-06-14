import { type NextRequest, NextResponse } from "next/server"
import { createContactMessageSchema, SupportService } from "@/lib/support-service"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "contact:create", 5, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const parsed = createContactMessageSchema.safeParse(await request.json())

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact message", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const message = await SupportService.createContactMessage(parsed.data)
    return NextResponse.json({ success: true, message })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Contact submission failed" }, { status: 500 })
  }
}
