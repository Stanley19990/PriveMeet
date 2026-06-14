import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { ModerationService, updateProfileReportSchema, updateProfileReviewSchema } from "@/lib/moderation-service"

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const reports = await ModerationService.listReports()
    const profileReviews = await ModerationService.listProfileReviews()
    return NextResponse.json({ success: true, reports, profileReviews })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load moderation reports" },
      { status: 500 },
    )
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const body = await request.json()

  if (body.userId) {
    const parsed = updateProfileReviewSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile review update" }, { status: 400 })
    }

    try {
      const review = await ModerationService.updateProfileReview(admin.user.id, parsed.data)
      return NextResponse.json({ success: true, review })
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Failed to update profile review" },
        { status: 500 },
      )
    }
  }

  const id = String(body.id || "")
  const parsed = updateProfileReportSchema.safeParse(body)

  if (!id || !parsed.success) {
    return NextResponse.json({ error: "Invalid moderation update" }, { status: 400 })
  }

  try {
    const report = await ModerationService.updateReport(id, admin.user.id, parsed.data)
    return NextResponse.json({ success: true, report })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update moderation report" },
      { status: 500 },
    )
  }
}
