import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { PaymentService } from "@/lib/payment-service"
import { DatabaseService } from "@/services/database"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "subscriptions:create", 8, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const body = await request.json()
    const plan = String(body.plan || "")
    const paymentMethod = String(body.paymentMethod || "stripe")

    PaymentService.getSubscriptionPlan(plan)

    if (paymentMethod !== "stripe") {
      return NextResponse.json(
        { error: `${paymentMethod} subscriptions are not enabled yet. Use Stripe until provider credentials are configured.` },
        { status: 501 },
      )
    }

    const checkout = await PaymentService.createStripeSubscriptionCheckout(auth.user.id, plan)
    return NextResponse.json({ success: true, ...checkout })
  } catch (error) {
    console.error("Subscription checkout error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to create checkout" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const subscription = await DatabaseService.getActiveSubscription(auth.user.id)
    return NextResponse.json({ success: true, subscription })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to get subscription" }, { status: 500 })
  }
}
