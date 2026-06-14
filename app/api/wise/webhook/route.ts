import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { PaymentService } from "@/lib/payment-service"

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-signature-sha256")

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 })
    }

    // Verify webhook signature
    if (process.env.WISE_WEBHOOK_SECRET) {
      const expectedSignature = crypto.createHmac("sha256", process.env.WISE_WEBHOOK_SECRET).update(body).digest("hex")
      if (signature !== expectedSignature) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
      }
    }

    const payload = JSON.parse(body)
    const eventId = String(payload.id || payload.event_id || `${payload.event_type}-${payload.data?.resource?.id || Date.now()}`)
    await PaymentService.recordPaymentEvent("wise", eventId, payload.event_type || "unknown", payload)

    switch (payload.event_type) {
      case "transfer.state_change":
        if (payload.data.current_state === "outgoing_payment_sent") {
          if (payload.data?.metadata?.userId && payload.data?.metadata?.plan) {
            await PaymentService.activateSubscription({
              userId: payload.data.metadata.userId,
              plan: payload.data.metadata.plan,
              provider: "wise",
              providerSubscriptionId: String(payload.data.resource?.id || payload.data.transfer_id || eventId),
              paymentId: String(payload.data.resource?.id || payload.data.transfer_id || eventId),
            })
          }
        } else if (payload.data.current_state === "cancelled") {
          const providerSubscriptionId = payload.data?.resource?.id || payload.data?.transfer_id
          if (providerSubscriptionId) await PaymentService.cancelSubscriptionByProvider(String(providerSubscriptionId))
        }
        break

      case "transfer.payout_failure":
        if (payload.data?.resource?.id) await PaymentService.markSubscriptionPaymentFailed(String(payload.data.resource.id))
        break

      default:
        console.log("Unhandled Wise webhook event:", payload.event_type)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Wise webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ message: "Wise webhook endpoint" })
}
