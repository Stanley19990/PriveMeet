import Stripe from "stripe"
import type { StripeConfig, PaymentIntent, SubscriptionPlan } from "./stripeConfig" // Declare StripeConfig, PaymentIntent, and SubscriptionPlan

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_your_stripe_secret_key", {
})

// Stripe configuration
export const stripeConfig: StripeConfig = {
  publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
  secretKey: process.env.STRIPE_SECRET_KEY || "",
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
  currency: "usd",
}

// Product and price configurations
export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "price_1month",
    name: "1 Month Premium",
    price: 25,
    interval: "month",
    features: ["Unlimited messaging", "Advanced search", "Profile boost", "Read receipts"],
  },
  {
    id: "price_3months",
    name: "3 Months Premium",
    price: 65,
    interval: "month",
    features: ["Unlimited messaging", "Advanced search", "Profile boost", "Read receipts", "Priority support"],
  },
  {
    id: "price_6months",
    name: "6 Months Premium",
    price: 150,
    interval: "month",
    features: [
      "Unlimited messaging",
      "Advanced search",
      "Profile boost",
      "Read receipts",
      "Priority support",
      "Exclusive events",
    ],
  },
]

// Helper functions
export const stripeHelpers = {
  // Create checkout session for subscription
  createSubscriptionCheckout: async (
    priceId: string,
    customerId?: string,
    customerEmail?: string,
    metadata?: Record<string, string>,
  ) => {
    try {
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        payment_method_types: ["card"],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        customer: customerId,
        customer_email: !customerId ? customerEmail : undefined,
        success_url: process.env.NEXT_PUBLIC_APP_URL + "/payment/success?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: process.env.NEXT_PUBLIC_APP_URL + "/payment/cancel",
        metadata: metadata || {},
        allow_promotion_codes: true,
        billing_address_collection: "required",
      })

      return { session, error: null }
    } catch (error) {
      console.error("Error creating subscription checkout:", error)
      return { session: null, error }
    }
  },

  // Create checkout session for one-time payment (ads)
  createPaymentCheckout: async (
    amount: number,
    description: string,
    customerId?: string,
    customerEmail?: string,
    metadata?: Record<string, string>,
  ) => {
    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: stripeConfig.currency,
              product_data: {
                name: description,
              },
              unit_amount: amount,
            },
            quantity: 1,
          },
        ],
        customer: customerId,
        customer_email: !customerId ? customerEmail : undefined,
        success_url: process.env.NEXT_PUBLIC_APP_URL + "/payment/success?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: process.env.NEXT_PUBLIC_APP_URL + "/payment/cancel",
        metadata: metadata || {},
        billing_address_collection: "required",
      })

      return { session, error: null }
    } catch (error) {
      console.error("Error creating payment checkout:", error)
      return { session: null, error }
    }
  },

  // Create or retrieve customer
  createCustomer: async (email: string, name?: string, metadata?: Record<string, string>) => {
    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata: metadata || {},
      })

      return { customer, error: null }
    } catch (error) {
      console.error("Error creating customer:", error)
      return { customer: null, error }
    }
  },

  // Retrieve customer by email
  getCustomerByEmail: async (email: string) => {
    try {
      const customers = await stripe.customers.list({
        email,
        limit: 1,
      })

      return { customer: customers.data[0] || null, error: null }
    } catch (error) {
      console.error("Error retrieving customer:", error)
      return { customer: null, error }
    }
  },

  // Retrieve checkout session
  getCheckoutSession: async (sessionId: string) => {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["line_items", "customer"],
      })

      return { session, error: null }
    } catch (error) {
      console.error("Error retrieving checkout session:", error)
      return { session: null, error }
    }
  },

  // Cancel subscription
  cancelSubscription: async (subscriptionId: string) => {
    try {
      const subscription = await stripe.subscriptions.cancel(subscriptionId)
      return { subscription, error: null }
    } catch (error) {
      console.error("Error canceling subscription:", error)
      return { subscription: null, error }
    }
  },

  // Construct webhook event
  constructWebhookEvent: (body: string | Buffer, signature: string) => {
    try {
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
      if (!webhookSecret) throw new Error("STRIPE_WEBHOOK_SECRET is not configured")

      const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
      return { event, error: null }
    } catch (error) {
      console.error("Error constructing webhook event:", error)
      return { event: null, error }
    }
  },
}

// Stripe service class
export class StripeService {
  // Initialize Stripe client
  private static stripeClient = new Stripe(stripeConfig.secretKey, {
  })

  // Create payment intent
  static async createPaymentIntent(amount: number, currency = "usd"): Promise<PaymentIntent> {
    try {
      const paymentIntent = await StripeService.stripeClient.paymentIntents.create({
        amount,
        currency,
      })
      return {
        id: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status,
        clientSecret: paymentIntent.client_secret,
      }
    } catch (error) {
      console.error("Error creating payment intent:", error)
      throw new Error("Stripe integration not implemented yet")
    }
  }

  // Create subscription
  static async createSubscription(customerId: string, priceId: string): Promise<any> {
    try {
      const subscription = await StripeService.stripeClient.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
      })
      return subscription
    } catch (error) {
      console.error("Error creating subscription:", error)
      throw new Error("Stripe integration not implemented yet")
    }
  }

  // Handle webhook events
  static async handleWebhook(payload: string, signature: string): Promise<any> {
    try {
      const event = stripeHelpers.constructWebhookEvent(payload, signature).event
      if (!event) {
        throw new Error("Invalid webhook event")
      }
      // TODO: Process the event based on its type
      return event
    } catch (error) {
      console.error("Error handling webhook:", error)
      throw new Error("Stripe webhook handling not implemented yet")
    }
  }

  // Cancel subscription
  static async cancelSubscription(subscriptionId: string): Promise<any> {
    try {
      const subscription = await StripeService.stripeClient.subscriptions.cancel(subscriptionId)
      return subscription
    } catch (error) {
      console.error("Error canceling subscription:", error)
      throw new Error("Stripe integration not implemented yet")
    }
  }
}

export default StripeService
