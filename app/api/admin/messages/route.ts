import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { adminSendMessageSchema, MessagingService } from "@/lib/messaging-service"

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const query = request.nextUrl.searchParams.get("q") || ""
    const inbox = await MessagingService.listConversations(admin.user.id)
    const users = await MessagingService.searchUsersForAdmin(query)

    return NextResponse.json({ success: true, ...inbox, users })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load admin messages" },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const parsed = adminSendMessageSchema.safeParse(await request.json())

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid admin message", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const result = await MessagingService.sendAdminMessage(admin.user.id, parsed.data)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send admin message" },
      { status: 500 },
    )
  }
}
