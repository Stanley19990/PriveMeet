import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { PaymentService } from "@/lib/payment-service"

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-payoneer-signature")

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 })
    }

    if (process.env.PAYONEER_WEBHOOK_SECRET) {
      const expectedSignature = crypto
        .createHmac("sha256", process.env.PAYONEER_WEBHOOK_SECRET)
        .update(body)
        .digest("hex")
      if (signature !== expectedSignature) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
      }
    }

    const payload = JSON.parse(body)
    const eventId = String(payload.id || payload.event_id || `${payload.event_type}-${payload.data?.id || Date.now()}`)
    await PaymentService.recordPaymentEvent("payoneer", eventId, payload.event_type || "unknown", payload)

    switch (payload.event_type) {
      case "payment.completed":
      case "subscription.created":
        if (payload.data?.metadata?.userId && payload.data?.metadata?.plan) {
          await PaymentService.activateSubscription({
            userId: payload.data.metadata.userId,
            plan: payload.data.metadata.plan,
            provider: "payoneer",
            providerCustomerId: payload.data.customer_id ? String(payload.data.customer_id) : null,
            providerSubscriptionId: String(payload.data.subscription_id || payload.data.id || eventId),
            paymentId: String(payload.data.payment_id || payload.data.id || eventId),
          })
        }
        break

      case "payment.failed":
        if (payload.data?.subscription_id) {
          await PaymentService.markSubscriptionPaymentFailed(String(payload.data.subscription_id))
        }
        break

      case "subscription.cancelled":
        if (payload.data?.subscription_id || payload.data?.id) {
          await PaymentService.cancelSubscriptionByProvider(String(payload.data.subscription_id || payload.data.id))
        }
        break

      default:
        console.log("Unhandled Payoneer webhook event:", payload.event_type)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Payoneer webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ message: "Payoneer webhook endpoint" })
}
