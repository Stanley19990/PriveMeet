"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { CreditCard, Gift, Heart, ArrowLeft, CheckCircle, DollarSign, User } from "lucide-react"

export default function GiftPaymentPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [giftData, setGiftData] = useState<any>(null)
  const [recipientData, setRecipientData] = useState<any>(null)
  const [isLoadingGift, setIsLoadingGift] = useState(true)

  useEffect(() => {
    const giftId = searchParams.get("giftId")
    const recipientId = searchParams.get("recipientId")
    const recipientName = searchParams.get("recipientName")

    const loadGift = async () => {
      setIsLoadingGift(true)
      setGiftData(null)
      setRecipientData(null)

      try {
        if (!giftId || !recipientId || !recipientName) return

        const response = await fetch("/api/gifts/catalog")
        if (!response.ok) throw new Error("Unable to load gift")

        const payload = await response.json()
        const gift = (payload.gifts || []).find((item: any) => String(item.id) === giftId)
        if (!gift) return

        setGiftData({
          id: gift.id,
          name: gift.name,
          description: gift.description,
          price: Number(gift.price || 0),
          icon: gift.category === "experience" ? "🍽️" : gift.category === "luxury" ? "💎" : "🎁",
        })

        setRecipientData({
          id: recipientId,
          name: recipientName,
        })
      } finally {
        setIsLoadingGift(false)
      }
    }

    loadGift()
  }, [searchParams])

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method)
    setShowPaymentForm(true)
  }

  const handlePaymentSubmit = () => {
    // Simulate payment processing
    setTimeout(() => {
      router.push("/payment/success?type=gift")
    }, 2000)
  }

  if (isLoadingGift) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
          <Navigation />
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-gray-600">Loading gift checkout...</div>
          </div>
          <Footer />
        </div>
      </ProtectedRoute>
    )
  }

  if (!giftData || !recipientData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Gift Not Found</h1>
            <Button onClick={() => router.push("/gifts")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Gifts
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button variant="ghost" onClick={() => router.push("/gifts")} className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Gifts
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                Send Your Gift
              </h1>
              <p className="text-gray-600 mt-2">Complete your thoughtful gesture</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Gift Summary */}
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-rose-600" />
                    Gift Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-rose-50 to-purple-50 rounded-lg">
                    <div className="text-4xl">{giftData.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900">{giftData.name}</h3>
                      <p className="text-gray-600">{giftData.description}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <User className="h-4 w-4 text-rose-600" />
                      <span className="font-medium">Recipient: {recipientData.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-4 w-4 text-rose-600" />
                      <span>Thoughtful gift delivery</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold text-rose-600">${giftData.price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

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
                    <div className="space-y-4">
                      <p className="text-gray-600 mb-6">Select your preferred payment method to send this gift.</p>

                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          onClick={() => handlePaymentMethodSelect("stripe")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-rose-500 hover:bg-rose-50"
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
                      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-rose-50 to-purple-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium">
                          Payment Method:{" "}
                          {selectedPaymentMethod.charAt(0).toUpperCase() + selectedPaymentMethod.slice(1)}
                        </span>
                      </div>

                      {/* Payment Form based on selected method */}
                      {selectedPaymentMethod === "stripe" && (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                            <input
                              type="text"
                              placeholder="1234 5678 9012 3456"
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                              <input
                                type="text"
                                placeholder="123"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                            <input
                              type="text"
                              placeholder="John Doe"
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      )}

                      {selectedPaymentMethod === "paypal" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-blue-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to PayPal to complete your payment securely.
                          </p>
                        </div>
                      )}

                      {selectedPaymentMethod === "payoneer" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-orange-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to Payoneer to complete your payment.
                          </p>
                        </div>
                      )}

                      {selectedPaymentMethod === "wise" && (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 bg-green-600 rounded"></div>
                          </div>
                          <p className="text-gray-600 mb-4">
                            You will be redirected to Wise for secure bank transfer payment.
                          </p>
                        </div>
                      )}

                      <div className="flex gap-4">
                        <Button variant="outline" onClick={() => setShowPaymentForm(false)} className="flex-1">
                          Change Method
                        </Button>
                        <Button
                          onClick={handlePaymentSubmit}
                          className="flex-1 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                        >
                          <DollarSign className="h-4 w-4 mr-2" />
                          Send Gift ${giftData.price}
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
