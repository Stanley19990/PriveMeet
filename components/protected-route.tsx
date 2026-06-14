"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Crown, Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAdmin?: boolean
  requirePremium?: boolean
}

export function ProtectedRoute({ children, requireAdmin = false, requirePremium = false }: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login")
    } else if (!isLoading && isAuthenticated && requireAdmin && !user?.isAdmin) {
      router.push("/dashboard")
    } else if (!isLoading && isAuthenticated && requirePremium && user?.membershipType !== "premium") {
      router.push("/join")
    }
  }, [isLoading, isAuthenticated, user, requireAdmin, requirePremium, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Crown className="h-12 w-12 text-rose-600 animate-pulse" />
              <span className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                PrivMeet
              </span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-rose-600" />
              <span className="text-lg text-gray-600">Loading your exclusive experience...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect to login
  }

  if (requireAdmin && !user?.isAdmin) {
    return null // Will redirect to dashboard
  }

  if (requirePremium && user?.membershipType !== "premium") {
    return null // Will redirect to upgrade
  }

  return <>{children}</>
}
