export async function sendSubscriptionWelcomeEmail(userId: string, subscription: unknown) {
  console.info("Subscription welcome email queued", { userId, subscription })
}

export async function sendCancellationEmail(subscriptionId: string) {
  console.info("Subscription cancellation email queued", { subscriptionId })
}
