"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { CreditCard, Target, MapPin, Users, Calendar, ArrowLeft, CheckCircle, DollarSign } from "lucide-react"

export default function AdPaymentPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [adData, setAdData] = useState<any>(null)

  useEffect(() => {
    // Get ad data from sessionStorage (set in ads page)
    const storedAdData = sessionStorage.getItem("adData")
    if (storedAdData) {
      setAdData(JSON.parse(storedAdData))
    }
  }, [])

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method)
    setShowPaymentForm(true)
  }

  const handlePaymentSubmit = () => {
    // Simulate payment processing
    setTimeout(() => {
      // Clear ad data from sessionStorage
      sessionStorage.removeItem("adData")
      router.push("/payment/success?type=ad")
    }, 2000)
  }

  if (!adData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Ad Data Not Found</h1>
            <Button onClick={() => router.push("/ads")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Create Ad
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button variant="ghost" onClick={() => router.push("/ads")} className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Create Ad
              </Button>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 bg-clip-text text-transparent">
                Complete Your Ad Purchase
              </h1>
              <p className="text-gray-600 mt-2">Your ad will be submitted for approval after payment</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Ad Summary */}
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    Advertisement Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{adData.title}</h3>
                    <p className="text-gray-600 mt-2">{adData.description}</p>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Type: {adData.adType}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span>Target: {adData.targetAudience}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <span>Location: {adData.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      <span>Duration: {adData.duration} days</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Badge variant="outline">{adData.ageRange} years old</Badge>
                    <Badge variant="outline">{adData.targetAudience}</Badge>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold text-blue-600">${adData.budget}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Your ad will be reviewed by our team within 24 hours after payment.
                    </p>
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
                      <p className="text-gray-600 mb-6">
                        Select your preferred payment method to submit your advertisement.
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          onClick={() => handlePaymentMethodSelect("stripe")}
                          variant="outline"
                          className="h-20 flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50"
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
                      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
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
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                              <input
                                type="text"
                                placeholder="MM/YY"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                              <input
                                type="text"
                                placeholder="123"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                            <input
                              type="text"
                              placeholder="John Doe"
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                        >
                          <DollarSign className="h-4 w-4 mr-2" />
                          Pay ${adData.budget}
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
