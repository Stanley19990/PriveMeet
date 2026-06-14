"use client"

import { useEffect } from "react"
import { useNotifications } from "@/contexts/notification-context"
import { useAuth } from "@/contexts/auth-context"

export function useNotificationTriggers() {
  const { addNotification } = useNotifications()
  const { user } = useAuth()

  // Simulate receiving notifications for demo purposes
  useEffect(() => {
    if (!user) return

    const triggers = [
      // New match notification
      () => {
        addNotification({
          type: "match",
          title: "New Match! 💕",
          message: "You have a new match with Sophia M. from Manhattan",
          priority: "high",
          avatar: "/placeholder.svg?height=40&width=40",
          actionUrl: "/matches",
          metadata: {
            userId: "sophia_m",
            userName: "Sophia M.",
            matchId: "match_123",
          },
        })
      },

      // New message notification
      () => {
        addNotification({
          type: "message",
          title: "New Message 💬",
          message: "Isabella K. sent you a message: 'Hi there! Thanks for reaching out...'",
          priority: "high",
          avatar: "/placeholder.svg?height=40&width=40",
          actionUrl: "/messages",
          metadata: {
            userId: "isabella_k",
            userName: "Isabella K.",
            messageId: "msg_456",
          },
        })
      },

      // Profile view notification
      () => {
        addNotification({
          type: "profile_view",
          title: "Profile View 👀",
          message: "Victoria L. viewed your profile",
          priority: "medium",
          avatar: "/placeholder.svg?height=40&width=40",
          actionUrl: "/profile",
          metadata: {
            userId: "victoria_l",
            userName: "Victoria L.",
          },
        })
      },

      // Like notification
      () => {
        addNotification({
          type: "like",
          title: "Someone Likes You! ⭐",
          message: "Emma R. liked your profile",
          priority: "medium",
          avatar: "/placeholder.svg?height=40&width=40",
          actionUrl: "/likes",
          metadata: {
            userId: "emma_r",
            userName: "Emma R.",
          },
        })
      },

      // Premium notification
      () => {
        addNotification({
          type: "premium",
          title: "Premium Feature Available! 👑",
          message: "Upgrade to Elite to unlock exclusive matches in your area",
          priority: "low",
          actionUrl: "/join",
        })
      },

      // System notification
      () => {
        addNotification({
          type: "system",
          title: "Profile Verification Complete ✅",
          message: "Your profile has been successfully verified. You now have a verified badge!",
          priority: "medium",
          actionUrl: "/profile",
        })
      },
    ]

    // Trigger random notifications for demo
    const intervals: NodeJS.Timeout[] = []

    // Schedule random notifications
    triggers.forEach((trigger, index) => {
      const delay = (index + 1) * 15000 + Math.random() * 30000 // 15-45 seconds apart
      const interval = setTimeout(trigger, delay)
      intervals.push(interval)
    })

    // Cleanup
    return () => {
      intervals.forEach(clearTimeout)
    }
  }, [user, addNotification])

  // Function to manually trigger notifications (for testing)
  const triggerTestNotifications = {
    match: () => {
      addNotification({
        type: "match",
        title: "Test Match! 💕",
        message: "This is a test match notification",
        priority: "high",
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/matches",
      })
    },

    message: () => {
      addNotification({
        type: "message",
        title: "Test Message 💬",
        message: "This is a test message notification",
        priority: "high",
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/messages",
      })
    },

    profileView: () => {
      addNotification({
        type: "profile_view",
        title: "Test Profile View 👀",
        message: "This is a test profile view notification",
        priority: "medium",
        actionUrl: "/profile",
      })
    },

    like: () => {
      addNotification({
        type: "like",
        title: "Test Like ⭐",
        message: "This is a test like notification",
        priority: "medium",
        actionUrl: "/likes",
      })
    },

    premium: () => {
      addNotification({
        type: "premium",
        title: "Test Premium 👑",
        message: "This is a test premium notification",
        priority: "low",
        actionUrl: "/join",
      })
    },

    system: () => {
      addNotification({
        type: "system",
        title: "Test System ⚙️",
        message: "This is a test system notification",
        priority: "medium",
        actionUrl: "/settings",
      })
    },
  }

  return { triggerTestNotifications }
}
