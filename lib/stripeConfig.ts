export interface StripeConfig {
  publishableKey: string
  secretKey: string
  webhookSecret: string
  currency: string
}

export interface PaymentIntent {
  id: string
  amount: number
  currency: string
  status: string
  clientSecret: string | null
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: "month" | "year"
  features: string[]
}
