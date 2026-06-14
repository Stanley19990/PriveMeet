"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { CreditCard, Crown, CheckCircle, ArrowLeft, Star, Zap } from "lucide-react"

export default function SubscriptionPaymentPage() {
  const router = useRouter()
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState("premium-monthly")
  const [paymentError, setPaymentError] = useState("")
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false)

  const plans = {
    "premium-monthly": {
      name: "Premium Monthly",
      price: 29.99,
      duration: "per month",
      features: [
        "Unlimited messaging",
        "Advanced matching algorithm",
        "See who liked you",
        "Premium profile boost",
        "Ad-free experience",
        "Priority customer support",
      ],
    },
    "premium-yearly": {
      name: "Premium Yearly",
      price: 299.99,
      duration: "per year",
      originalPrice: 359.88,
      savings: 59.89,
      features: [
        "All Premium Monthly features",
        "2 months free",
        "Exclusive yearly member badge",
        "Priority event access",
        "Free gift credits monthly",
        "VIP customer support",
      ],
    },
  }

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method)
    setShowPaymentForm(true)
  }

  const handlePaymentSubmit = async () => {
    setIsSubmittingPayment(true)
    setPaymentError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Sign in again to continue payment")

      const response = await fetch("/api/subscriptions/create", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ plan: selectedPlan, paymentMethod: selectedPaymentMethod || "stripe" }),
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) throw new Error(payload?.error || "Payment checkout could not be created")
      if (!payload?.checkoutUrl) throw new Error("Payment provider did not return a checkout URL")

      window.location.href = payload.checkoutUrl
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : "Payment checkout could not be created")
    } finally {
      setIsSubmittingPayment(false)
    }
  }

  const currentPlan = plans[selectedPlan as keyof typeof plans]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-rose-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button variant="ghost" onClick={() => router.push("/subscription")} className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Plans
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
                Upgrade to Premium
              </h1>
              <p className="text-gray-600 mt-2">Unlock all premium features and find your perfect match</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Plan Selection & Summary */}
              <div className="space-y-6">
                {/* Plan Selection */}
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-purple-600" />
                      Choose Your Plan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPlan === "premium-monthly"
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300"
                      }`}
                      onClick={() => setSelectedPlan("premium-monthly")}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg">Premium Monthly</h3>
                          <p className="text-gray-600">Perfect for trying premium features</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-600">$29.99</p>
                          <p className="text-sm text-gray-500">per month</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all relative ${
                        selectedPlan === "premium-yearly"
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300"
                      }`}
                      onClick={() => setSelectedPlan("premium-yearly")}
                    >
                      <Badge className="absolute -top-2 -right-2 bg-green-500 text-white">Save $59.89</Badge>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg">Premium Yearly</h3>
                          <p className="text-gray-600">Best value - 2 months free!</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-600">$299.99</p>
                          <p className="text-sm text-gray-500 line-through">$359.88</p>
                          <p className="text-sm text-green-600">per year</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Plan Features */}
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-rose-600" />
                      What's Included
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {currentPlan.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Section */}
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-purple-600" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!showPaymentForm ? (
                    <div className="space-y-6">
                      {/* Order Summary */}
                      <div className="bg-gradient-to-r from-purple-50 to-rose-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">Order Summary</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>{currentPlan.name}</span>
                            <span>${currentPlan.price}</span>
                          </div>
                          {selectedPlan === "premium-yearly" && "savings" in currentPlan && currentPlan.savings && (
                            <div className="flex justify-between text-green-600">
                              <span>Yearly Savings</span>
                              <span>-${currentPlan.savings}</span>
                            </div>
                          )}
                          <Separator />
                          <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span className="text-purple-600">${currentPlan.price}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 text-center">
                        Select your preferred payment method to upgrade your account.
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          onClick={() => handlePaymentMethodSelect("stripe")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-purple-500 hover:bg-purple-50"
                        >
                          <CreditCard className="h-6 w-6 mb-2" />
                          <div className="font-semibold">Stripe</div>
                          <div className="text-xs text-gray-500">Credit/Debit Card</div>
                        </Button>

                        <Button
                          onClick={() => handlePaymentMethodSelect("paypal")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50"
                        >
                          <div className="w-6 h-6 bg-blue-600 rounded mb-2"></div>
                          <div className="font-semibold">PayPal</div>
                          <div className="text-xs text-gray-500">PayPal Account</div>
                        </Button>

                        <Button
                          onClick={() => handlePaymentMethodSelect("payoneer")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-orange-500 hover:bg-orange-50"
                        >
                          <div className="w-6 h-6 bg-orange-600 rounded mb-2"></div>
                          <div className="font-semibold">Payoneer</div>
                          <div className="text-xs text-gray-500">Global Payments</div>
                        </Button>

                        <Button
                          onClick={() => handlePaymentMethodSelect("wise")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-green-500 hover:bg-green-50"
                        >
                          <div className="w-6 h-6 bg-green-600 rounded mb-2"></div>
                          <div className="font-semibold">Wise</div>
                          <div className="text-xs text-gray-500">Bank Transfer</div>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-rose-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium">
                          Payment Method:{" "}
                          {selectedPaymentMethod.charAt(0).toUpperCase() + selectedPaymentMethod.slice(1)}
                        </span>
                      </div>

                      {/* Payment Form based on selected method */}
                      {selectedPaymentMethod === "stripe" && (
                        <div className="rounded-lg border border-purple-100 bg-purple-50 p-4 text-sm text-purple-900">
                          You will be redirected to Stripe Checkout. PrivMeet does not store card details.
                        </div>
                      )}

                      {selectedPaymentMethod === "paypal" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-blue-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to PayPal to complete your subscription payment.
                          </p>
                        </div>
                      )}

                      {selectedPaymentMethod === "payoneer" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-orange-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to Payoneer to complete your subscription.
                          </p>
                        </div>
                      )}

                      {selectedPaymentMethod === "wise" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-green-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to Wise for secure subscription payment.
                          </p>
                        </div>
                      )}

                      {paymentError && (
                        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{paymentError}</div>
                      )}

                      <div className="flex gap-4">
                        <Button variant="outline" onClick={() => setShowPaymentForm(false)} className="flex-1">
                          Change Method
                        </Button>
                        <Button
                          onClick={handlePaymentSubmit}
                          disabled={isSubmittingPayment}
                          className="flex-1 bg-gradient-to-r from-purple-500 to-rose-600 hover:from-purple-600 hover:to-rose-700"
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          {isSubmittingPayment ? "Opening Checkout..." : `Upgrade Now $${currentPlan.price}`}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
