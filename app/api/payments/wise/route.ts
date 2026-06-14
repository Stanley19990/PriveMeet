import { type NextRequest, NextResponse } from "next/server"
import WiseService from "@/lib/wise"

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, recipientEmail, type } = await request.json()

    if (!amount || !recipientEmail) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Initialize Wise service
    await WiseService.initialize()

    if (type === "subscription") {
      // Create recurring transfer for subscription
      const subscription = await WiseService.createSubscription(`plan_${currency}_${amount}`, recipientEmail, amount)

      return NextResponse.json({
        success: true,
        subscription,
        redirectUrl: `/payment/success?provider=wise&id=${subscription.id}`,
      })
    } else {
      // Create one-time transfer
      const payment = await WiseService.createPayment(amount, currency, recipientEmail)

      // Fund the payment
      await WiseService.fundPayment(payment.id)

      return NextResponse.json({
        success: true,
        payment,
        redirectUrl: `/payment/success?provider=wise&id=${payment.id}`,
      })
    }
  } catch (error) {
    console.error("Wise payment error:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const transferId = searchParams.get("id")

    if (!transferId) {
      return NextResponse.json({ error: "Transfer ID required" }, { status: 400 })
    }

    await WiseService.initialize()
    const transfer = await WiseService.verifyPayment(transferId)

    return NextResponse.json({ transfer })
  } catch (error) {
    console.error("Wise payment verification error:", error)
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 })
  }
}
