import { type NextRequest, NextResponse } from "next/server"
import PayoneerService from "@/lib/payoneer"

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, userEmail, type } = await request.json()

    if (!amount || !userEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Initialize Payoneer service
    await PayoneerService.initialize()

    if (type === "subscription") {
      // Create subscription
      const subscription = await PayoneerService.createSubscription(`plan_${currency}_${amount}`, userEmail)

      return NextResponse.json({
        success: true,
        subscription,
        redirectUrl: `/payment/success?provider=payoneer&id=${subscription.id}`,
      })
    } else {
      // Create one-time payment
      const payment = await PayoneerService.createPayment(amount, currency, userEmail)

      return NextResponse.json({
        success: true,
        payment,
        redirectUrl: `/payment/success?provider=payoneer&id=${payment.id}`,
      })
    }
  } catch (error) {
    console.error("Payoneer payment error:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const paymentId = searchParams.get("id")

    if (!paymentId) {
      return NextResponse.json({ error: "Payment ID required" }, { status: 400 })
    }

    await PayoneerService.initialize()
    const payment = await PayoneerService.verifyPayment(paymentId)

    return NextResponse.json({ payment })
  } catch (error) {
    console.error("Payoneer payment verification error:", error)
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 })
  }
}
