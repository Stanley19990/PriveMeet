"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Crown, X, Sparkles, Heart, MessageCircle, Gift, Star, Lock } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

interface SubscriptionPromptProps {
  trigger?: "dashboard" | "browse" | "messages" | "events" | "gifts" | "profile_view" | "auto"
  isOpen?: boolean
  message?: string
  onClose?: () => void
}

export function SubscriptionPrompt({ trigger = "auto", isOpen, message, onClose }: SubscriptionPromptProps) {
  const { user } = useAuth()
  const [isVisible, setIsVisible] = useState(false)
  const [hasShownToday, setHasShownToday] = useState(false)

  useEffect(() => {
    if (typeof isOpen === "boolean") {
      setIsVisible(isOpen)
      return
    }

    // Don't show to premium users
    if (user?.membershipType === "premium") {
      return
    }

    // Check if we've shown the prompt today
    const lastShown = localStorage.getItem("subscription_prompt_last_shown")
    const today = new Date().toDateString()

    if (lastShown === today) {
      setHasShownToday(true)
      return
    }

    // Show prompt based on trigger and conditions
    const shouldShow = () => {
      switch (trigger) {
        case "dashboard":
          // Show on dashboard after 5 seconds
          setTimeout(() => setIsVisible(true), 5000)
          break
        case "browse":
        case "profile_view":
          // Show when user has viewed 3+ profiles
          const profileViews = Number.parseInt(localStorage.getItem("profile_views_today") || "0")
          if (profileViews >= 3) {
            setIsVisible(true)
          }
          break
        case "messages":
          // Show immediately when trying to access messages
          setIsVisible(true)
          break
        case "events":
        case "gifts":
          // Show when trying to access premium features
          setIsVisible(true)
          break
        case "auto":
          // Auto-show based on user activity
          const visitCount = Number.parseInt(localStorage.getItem("visit_count") || "0")
          if (visitCount >= 3) {
            setTimeout(() => setIsVisible(true), 3000)
          }
          break
      }
    }

    if (!hasShownToday) {
      shouldShow()
    }
  }, [user, trigger, hasShownToday, isOpen])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem("subscription_prompt_last_shown", new Date().toDateString())
    onClose?.()
  }

  const features = [
    {
      icon: MessageCircle,
      title: "Unlimited Messaging",
      description: "Send unlimited messages to all members",
      color: "text-blue-600",
    },
    {
      icon: Heart,
      title: "Unlimited Likes",
      description: "Like as many profiles as you want",
      color: "text-rose-600",
    },
    {
      icon: Gift,
      title: "Send Premium Gifts",
      description: "Access exclusive gift collection",
      color: "text-purple-600",
    },
    {
      icon: Star,
      title: "Priority Matching",
      description: "Get matched with premium members first",
      color: "text-amber-600",
    },
  ]

  if (!isVisible || user?.membershipType === "premium") {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="relative bg-gradient-to-r from-rose-600 to-purple-600 text-white">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </Button>

          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Crown className="h-12 w-12 text-yellow-300 animate-pulse" />
            </div>
            <CardTitle className="text-3xl font-bold mb-2">Unlock Premium Features</CardTitle>
            <p className="text-rose-100 text-lg">Join thousands of elite singles and find your perfect match</p>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          {/* Special Offer Alert */}
          <Alert className="mb-6 border-amber-200 bg-amber-50">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>Limited Time Offer:</strong> Get 50% off your first month when you upgrade today!
            </AlertDescription>
          </Alert>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-gray-50">
                  <div className={`p-2 rounded-full bg-white shadow-sm ${feature.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Pricing */}
          <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-lg p-6 mb-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Membership</h3>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-3xl font-bold text-rose-600">$25</span>
                <span className="text-gray-600">/month</span>
                <Badge className="bg-green-500 text-white">50% OFF</Badge>
              </div>
              <p className="text-sm text-gray-600">Cancel anytime • No hidden fees • Instant access</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button onClick={handleClose} variant="outline" className="flex-1 bg-transparent">
              Maybe Later
            </Button>
            <Link href="/subscription" className="flex-1">
              <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-lg h-12">
                <Crown className="h-5 w-5 mr-2" />
                Upgrade Now
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-6 pt-6 border-t text-center">
            <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Lock className="h-4 w-4" />
                Secure Payment
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                4.9/5 Rating
              </div>
              <div>10,000+ Happy Members</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
