"use client"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Crown, Check, Star, MessageCircle, Heart, Eye, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function SubscriptionPage() {
  const { user } = useAuth()
  const router = useRouter()

  const plans = [
    {
      id: "1month" as const,
      name: "1 Month Premium",
      price: 25,
      duration: "1 month",
      popular: false,
      savings: null,
    },
    {
      id: "3months" as const,
      name: "3 Months Premium",
      price: 65,
      duration: "3 months",
      popular: true,
      savings: "Save $10",
    },
    {
      id: "6months" as const,
      name: "6 Months Premium",
      price: 150,
      duration: "6 months",
      popular: false,
      savings: "Save $50",
    },
  ]

  const premiumFeatures = [
    {
      icon: MessageCircle,
      title: "Unlimited Messaging",
      description: "Send and read unlimited messages with all members",
      free: false,
    },
    {
      icon: Eye,
      title: "See Who Viewed You",
      description: "Know exactly who's interested in your profile",
      free: false,
    },
    {
      icon: Heart,
      title: "Advanced Matching",
      description: "Get priority in matching algorithm and see mutual likes",
      free: false,
    },
    {
      icon: Crown,
      title: "Premium Badge",
      description: "Stand out with a premium badge on your profile",
      free: false,
    },
    {
      icon: Shield,
      title: "Enhanced Privacy",
      description: "Control who can see your profile and online status",
      free: false,
    },
    {
      icon: Zap,
      title: "Boost Your Profile",
      description: "Get 10x more profile views with premium boost",
      free: false,
    },
    {
      icon: Star,
      title: "Browse Premium Profiles",
      description: "Access to all premium member profiles",
      free: true,
    },
    {
      icon: Heart,
      title: "Like Profiles",
      description: "Like and match with other members",
      free: true,
    },
  ]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Crown className="h-12 w-12 text-rose-600 animate-pulse" />
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                Upgrade to Premium
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Unlock exclusive features and connect with elite members seeking meaningful relationships
            </p>
          </div>

          {/* Current Status */}
          {user?.subscriptionStatus.isActive && (
            <div className="max-w-2xl mx-auto mb-8">
              <Card className="border-green-200 bg-green-50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Crown className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="font-bold text-green-800">You're Already Premium!</h3>
                      <p className="text-green-600">
                        Your {user.subscriptionStatus.plan} subscription is active until{" "}
                        {user.subscriptionStatus.endDate &&
                          new Date(user.subscriptionStatus.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Pricing Plans */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative border-0 shadow-xl transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? "bg-gradient-to-b from-rose-500 to-purple-600 text-white"
                    : "bg-white/90 backdrop-blur-sm"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-yellow-400 text-purple-900 font-bold px-4 py-2">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center p-8">
                  <CardTitle className={`text-2xl font-bold ${plan.popular ? "text-white" : "text-gray-800"}`}>
                    {plan.name}
                  </CardTitle>
                  <div className="mt-4">
                    <span className={`text-5xl font-bold ${plan.popular ? "text-white" : "text-rose-600"}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-lg ${plan.popular ? "text-rose-100" : "text-gray-600"}`}>
                      /{plan.duration}
                    </span>
                  </div>
                  {plan.savings && (
                    <Badge
                      className={`mt-2 ${plan.popular ? "bg-white/20 text-white" : "bg-green-100 text-green-800"}`}
                    >
                      {plan.savings}
                    </Badge>
                  )}
                </CardHeader>

                <CardContent className="p-8 pt-0">
                  <Link href={`/payment/subscription?plan=${plan.id}`}>
                    <Button
                      disabled={user?.subscriptionStatus.isActive}
                      className={`w-full h-12 font-semibold text-lg transition-all duration-300 ${
                        plan.popular
                          ? "bg-white text-purple-600 hover:bg-gray-100"
                          : "bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white"
                      }`}
                    >
                      {user?.subscriptionStatus.isActive ? "Current Plan" : "Choose Plan"}
                    </Button>
                  </Link>

                  <p className={`text-center text-sm mt-4 ${plan.popular ? "text-rose-100" : "text-gray-500"}`}>
                    Cancel anytime • Secure payment
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features Comparison */}
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center p-8">
                <CardTitle className="text-3xl font-bold text-gray-800 mb-4">What's Included</CardTitle>
                <p className="text-gray-600">Compare free and premium features</p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {premiumFeatures.map((feature, index) => {
                    const Icon = feature.icon
                    return (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-lg hover:bg-rose-50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full flex items-center justify-center">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{feature.title}</h3>
                          <p className="text-gray-600 text-sm">{feature.description}</p>
                        </div>
                        <div className="flex gap-4">
                          <div className="text-center">
                            <p className="text-xs text-gray-500 mb-1">Free</p>
                            {feature.free ? (
                              <Check className="h-5 w-5 text-green-600 mx-auto" />
                            ) : (
                              <div className="w-5 h-5 bg-gray-300 rounded-full mx-auto"></div>
                            )}
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-500 mb-1">Premium</p>
                            <Check className="h-5 w-5 text-rose-600 mx-auto" />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-rose-600 to-purple-600 text-white p-12 rounded-3xl shadow-2xl max-w-3xl mx-auto">
              <Crown className="h-16 w-16 mx-auto mb-6 animate-bounce" />
              <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Match?</h2>
              <p className="text-xl text-rose-100 mb-8">
                Join thousands of premium members who've found meaningful connections
              </p>
              <div className="flex items-center justify-center gap-8 text-rose-100">
                <div className="text-center">
                  <div className="text-3xl font-bold">100K+</div>
                  <div>Elite Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">98%</div>
                  <div>Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">24/7</div>
                  <div>Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
