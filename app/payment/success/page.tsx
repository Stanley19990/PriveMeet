"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Crown, Sparkles } from "lucide-react"
import Link from "next/link"

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [sessionId, setSessionId] = useState<string | null>(null)

  useEffect(() => {
    const id = searchParams.get("session_id")
    setSessionId(id)

    // In a real app, you would verify the session with Stripe here
    if (id) {
      console.log("Payment successful, session ID:", id)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm max-w-md mx-auto">
        <CardContent className="p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Successful!</h1>

          <div className="flex items-center justify-center gap-2 mb-6">
            <Crown className="h-6 w-6 text-rose-600" />
            <Sparkles className="h-6 w-6 text-purple-600" />
            <Crown className="h-6 w-6 text-rose-600" />
          </div>

          <p className="text-gray-600 mb-8">
            Thank you for your purchase! Your payment has been processed successfully.
          </p>

          <div className="space-y-3">
            <Link href="/dashboard">
              <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/browse">
              <Button variant="outline" className="w-full bg-transparent">
                Browse Profiles
              </Button>
            </Link>
          </div>

          {sessionId && <p className="text-xs text-gray-500 mt-6">Transaction ID: {sessionId}</p>}
        </CardContent>
      </Card>
    </div>
  )
}
