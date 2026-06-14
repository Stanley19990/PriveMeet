import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { MessagingService } from "@/lib/messaging-service"
import { SupportService, updateContactMessageSchema } from "@/lib/support-service"

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const messages = await SupportService.listContactMessages()
    return NextResponse.json({ success: true, messages })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to load inbox" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const body = await request.json()
  const id = String(body.id || "")
  const parsed = updateContactMessageSchema.safeParse(body)

  if (!id || !parsed.success) {
    return NextResponse.json({ error: "Invalid inbox update" }, { status: 400 })
  }

  try {
    const message = await SupportService.updateContactMessage(id, parsed.data)
    let inAppMessage = null

    if (parsed.data.reply && message?.sender_email) {
      try {
        const recipient = await MessagingService.resolveUserByEmail(message.sender_email)

        if (recipient?.id) {
          inAppMessage = await MessagingService.sendAdminMessage(admin.user.id, {
            recipientId: recipient.id,
            body: parsed.data.reply,
            context: message.type === "report" ? "moderation" : "support",
          })
        }
      } catch (error) {
        console.error("Admin inbox in-app reply failed:", error)
      }
    }

    return NextResponse.json({ success: true, message, inAppMessage })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to update inbox" }, { status: 500 })
  }
}
