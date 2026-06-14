import Stripe from "stripe"
import { createServerClient } from "@/lib/supabase"

type SubscriptionPlanKey = "premium-monthly" | "premium-yearly"

const planConfig: Record<SubscriptionPlanKey, { amount: number; months: number; membershipType: "premium"; envPriceKey: string }> = {
  "premium-monthly": {
    amount: 29.99,
    months: 1,
    membershipType: "premium",
    envPriceKey: "STRIPE_PRICE_PREMIUM_MONTHLY",
  },
  "premium-yearly": {
    amount: 299.99,
    months: 12,
    membershipType: "premium",
    envPriceKey: "STRIPE_PRICE_PREMIUM_YEARLY",
  },
}

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) throw new Error("STRIPE_SECRET_KEY is not configured")
  return new Stripe(secretKey)
}

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
}

export class PaymentService {
  static getSubscriptionPlan(plan: string) {
    const config = planConfig[plan as SubscriptionPlanKey]
    if (!config) throw new Error("Invalid subscription plan")
    return config
  }

  static async createStripeSubscriptionCheckout(userId: string, plan: string) {
    const config = this.getSubscriptionPlan(plan)
    const priceId = process.env[config.envPriceKey]
    if (!priceId) throw new Error(`${config.envPriceKey} is not configured`)

    const supabase = createServerClient()
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("id,email,first_name,last_name")
      .eq("id", userId)
      .single()

    if (userError || !user) throw new Error("User profile not found")

    const stripe = getStripe()
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: user.email,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${getAppUrl()}/payment/success?type=subscription&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${getAppUrl()}/payment/cancel?type=subscription`,
      metadata: {
        userId,
        plan,
        amount: String(config.amount),
      },
      subscription_data: {
        metadata: {
          userId,
          plan,
          amount: String(config.amount),
        },
      },
      allow_promotion_codes: true,
      billing_address_collection: "required",
    })

    return { checkoutUrl: session.url, sessionId: session.id }
  }

  static async recordPaymentEvent(provider: string, eventId: string, eventType: string, payload: unknown) {
    const supabase = createServerClient()
    const { error } = await supabase.from("payment_events").upsert(
      {
        provider,
        provider_event_id: eventId,
        event_type: eventType,
        payload,
        processed_at: new Date().toISOString(),
      },
      { onConflict: "provider_event_id" },
    )

    if (error) throw new Error(error.message)
  }

  static async activateSubscription(input: {
    userId: string
    plan: string
    provider: string
    providerCustomerId?: string | null
    providerSubscriptionId?: string | null
    paymentId?: string | null
  }) {
    const config = this.getSubscriptionPlan(input.plan)
    const startDate = new Date()
    const endDate = new Date(startDate)
    endDate.setMonth(endDate.getMonth() + config.months)

    const supabase = createServerClient()
    const { data, error } = await supabase
      .from("subscriptions")
      .upsert(
        {
          user_id: input.userId,
          plan: input.plan,
          status: "active",
          start_date: startDate.toISOString(),
          end_date: endDate.toISOString(),
          amount: config.amount,
          payment_method: input.provider,
          payment_id: input.paymentId || input.providerSubscriptionId,
          provider_customer_id: input.providerCustomerId,
          provider_subscription_id: input.providerSubscriptionId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "provider_subscription_id" },
      )
      .select("*")
      .single()

    if (error) throw new Error(error.message)

    const { error: userError } = await supabase
      .from("users")
      .update({ membership_type: config.membershipType, updated_at: new Date().toISOString() })
      .eq("id", input.userId)

    if (userError) throw new Error(userError.message)
    return data
  }

  static async cancelSubscriptionByProvider(providerSubscriptionId: string) {
    const supabase = createServerClient()
    const { data: subscription, error } = await supabase
      .from("subscriptions")
      .update({ status: "cancelled", updated_at: new Date().toISOString() })
      .eq("provider_subscription_id", providerSubscriptionId)
      .select("*")
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (subscription?.user_id) {
      const { error: userError } = await supabase
        .from("users")
        .update({ membership_type: "free", updated_at: new Date().toISOString() })
        .eq("id", subscription.user_id)
      if (userError) throw new Error(userError.message)
    }

    return subscription
  }

  static async markSubscriptionPaymentFailed(providerSubscriptionId: string) {
    const { error } = await createServerClient()
      .from("subscriptions")
      .update({ status: "past_due", updated_at: new Date().toISOString() })
      .eq("provider_subscription_id", providerSubscriptionId)

    if (error) throw new Error(error.message)
  }
}
