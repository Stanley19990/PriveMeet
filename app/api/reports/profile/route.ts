import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { createProfileReportSchema, ModerationService } from "@/lib/moderation-service"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "reports:profile", 8, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const body = await request.json()
  const parsed = createProfileReportSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid report details" }, { status: 400 })
  }

  try {
    const report = await ModerationService.createReport(auth.user.id, parsed.data)
    return NextResponse.json({ success: true, report })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to submit report" }, { status: 500 })
  }
}
