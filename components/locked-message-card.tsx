"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Lock, Crown } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

interface LockedMessageCardProps {
  contact: {
    id: string
    name: string
    avatar: string
    isOnline: boolean
    isPremium: boolean
  }
  lastMessage: {
    content: string
    timestamp: Date
  }
  unreadCount: number
  onClick?: () => void
}

export function LockedMessageCard({ contact, lastMessage, unreadCount, onClick }: LockedMessageCardProps) {
  const { user } = useAuth()
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)

  const isPremiumUser = user?.membershipType === "premium"

  const handleClick = () => {
    if (isPremiumUser) {
      onClick?.()
    } else {
      setShowUpgradePrompt(true)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <>
      <Card
        className={`cursor-pointer hover:shadow-md transition-all duration-200 ${
          !isPremiumUser ? "relative overflow-hidden" : ""
        }`}
        onClick={handleClick}
      >
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar className={!isPremiumUser ? "blur-sm" : ""}>
                <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {contact.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              {contact.isOnline && isPremiumUser && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
              {contact.isPremium && <Crown className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className={`font-medium truncate ${!isPremiumUser ? "blur-sm" : ""}`}>
                  {isPremiumUser ? contact.name : "████ ████"}
                </h3>
                <span className="text-xs text-gray-500">{formatTime(lastMessage.timestamp)}</span>
              </div>
              <p className={`text-sm text-gray-600 truncate ${!isPremiumUser ? "blur-sm" : ""}`}>
                {isPremiumUser ? lastMessage.content : "████████ ████ ████████"}
              </p>
            </div>

            {unreadCount > 0 && isPremiumUser && (
              <Badge variant="destructive" className="text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>

          {/* Lock Overlay for Free Users */}
          {!isPremiumUser && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <Lock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-600 mb-2">Premium Feature</p>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700"
                >
                  <Crown className="h-3 w-3 mr-1" />
                  Unlock
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upgrade Prompt Modal */}
      {showUpgradePrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <Lock className="h-12 w-12 text-rose-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Messages Locked</h3>
                <p className="text-gray-600">
                  Upgrade to Premium to unlock unlimited messaging and connect with elite singles.
                </p>
              </div>

              <div className="space-y-3">
                <Link href="/subscription">
                  <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade to Premium
                  </Button>
                </Link>
                <Button variant="outline" onClick={() => setShowUpgradePrompt(false)} className="w-full">
                  Maybe Later
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
