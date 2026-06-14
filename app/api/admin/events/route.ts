import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { EventService } from "@/lib/feature-data"

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const events = await EventService.listAdminEvents()
    return NextResponse.json({ success: true, events })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load events" },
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
  const eventId = String(body.eventId || "")
  const status = String(body.status || "")

  if (!eventId || !["pending", "published", "rejected", "draft"].includes(status)) {
    return NextResponse.json({ error: "Invalid event review update" }, { status: 400 })
  }

  try {
    const event = await EventService.updateEventReview(eventId, admin.user.id, {
      status: status as "pending" | "published" | "rejected" | "draft",
      adminNotes: body.adminNotes ? String(body.adminNotes) : undefined,
    })
    return NextResponse.json({ success: true, event })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update event" },
      { status: 500 },
    )
  }
}
