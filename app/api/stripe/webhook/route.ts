import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { PaymentService } from "@/lib/payment-service"

function getStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured")
  }

  return new Stripe(secretKey)
}

// TODO: Integrate backend logic here later
// This route will handle Stripe webhook events

export async function POST(request: NextRequest) {
  try {
    // TODO: Get the raw body and signature
    const body = await request.text()
    const signature = request.headers.get("stripe-signature")

    if (!signature) {
      return NextResponse.json({ error: "No signature provided" }, { status: 400 })
    }

    // TODO: Verify webhook signature with Stripe
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!webhookSecret) {
      return NextResponse.json({ error: "Stripe webhook secret is not configured" }, { status: 500 })
    }

    const event = getStripeClient().webhooks.constructEvent(body, signature, webhookSecret)

    await PaymentService.recordPaymentEvent("stripe", event.id, event.type, event.data.object)

    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(event.data.object)
        break
      case "payment_intent.succeeded":
        await handlePaymentSuccess(event.data.object)
        break
      case "customer.subscription.created":
        await handleSubscriptionCreated(event.data.object)
        break
      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event.data.object)
        break
      case "customer.subscription.deleted":
        await handleSubscriptionCancelled(event.data.object)
        break
      case "invoice.payment_succeeded":
        await handleInvoicePaymentSucceeded(event.data.object)
        break
      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event.data.object)
        break
      default:
        console.log(`Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Stripe webhook error:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 400 })
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  if (session.mode !== "subscription") return

  const userId = session.metadata?.userId
  const plan = session.metadata?.plan
  if (!userId || !plan) throw new Error("Stripe checkout session is missing subscription metadata")

  await PaymentService.activateSubscription({
    userId,
    plan,
    provider: "stripe",
    providerCustomerId: typeof session.customer === "string" ? session.customer : session.customer?.id,
    providerSubscriptionId: typeof session.subscription === "string" ? session.subscription : session.subscription?.id,
    paymentId: session.payment_intent ? String(session.payment_intent) : session.id,
  })
}

async function handlePaymentSuccess(paymentIntent: any) {
  if (paymentIntent.metadata?.userId && paymentIntent.metadata?.plan) {
    await PaymentService.activateSubscription({
      userId: paymentIntent.metadata.userId,
      plan: paymentIntent.metadata.plan,
      provider: "stripe",
      providerCustomerId: paymentIntent.customer ? String(paymentIntent.customer) : null,
      paymentId: paymentIntent.id,
    })
  }
}

async function handleSubscriptionCreated(subscription: any) {
  if (subscription.metadata?.userId && subscription.metadata?.plan) {
    await PaymentService.activateSubscription({
      userId: subscription.metadata.userId,
      plan: subscription.metadata.plan,
      provider: "stripe",
      providerCustomerId: subscription.customer ? String(subscription.customer) : null,
      providerSubscriptionId: subscription.id,
      paymentId: subscription.latest_invoice ? String(subscription.latest_invoice) : subscription.id,
    })
  }
}

async function handleSubscriptionUpdated(subscription: any) {
  if (subscription.status === "canceled" || subscription.cancel_at_period_end) {
    await PaymentService.cancelSubscriptionByProvider(subscription.id)
    return
  }

  if (subscription.metadata?.userId && subscription.metadata?.plan && subscription.status === "active") {
    await PaymentService.activateSubscription({
      userId: subscription.metadata.userId,
      plan: subscription.metadata.plan,
      provider: "stripe",
      providerCustomerId: subscription.customer ? String(subscription.customer) : null,
      providerSubscriptionId: subscription.id,
      paymentId: subscription.latest_invoice ? String(subscription.latest_invoice) : subscription.id,
    })
  }
}

async function handleSubscriptionCancelled(subscription: any) {
  await PaymentService.cancelSubscriptionByProvider(subscription.id)
}

async function handleInvoicePaymentSucceeded(invoice: any) {
  if (invoice.subscription && invoice.customer) {
    console.log("Stripe invoice paid", invoice.id)
  }
}

async function handleInvoicePaymentFailed(invoice: any) {
  if (invoice.subscription) {
    await PaymentService.markSubscriptionPaymentFailed(String(invoice.subscription))
  }
}
