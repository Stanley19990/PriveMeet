"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./auth-context"

export interface Notification {
  id: string
  type: "match" | "message" | "like" | "view" | "profile_view" | "premium" | "system"
  title: string
  message: string
  timestamp: Date
  read: boolean
  priority: "high" | "medium" | "low"
  avatar?: string
  actionUrl?: string
  data?: any
  metadata?: any
}

export interface NotificationPreferences {
  push: {
    enabled: boolean
    matches: boolean
    messages: boolean
    likes: boolean
    views: boolean
    premium: boolean
    system: boolean
  }
  email: {
    enabled: boolean
    matches: boolean
    messages: boolean
    likes: boolean
    views: boolean
    premium: boolean
    system: boolean
    frequency: "instant" | "daily" | "weekly"
  }
  inApp: {
    enabled: boolean
    sound: boolean
    desktop: boolean
  }
  quietHours: {
    enabled: boolean
    start: string
    end: string
  }
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  preferences: NotificationPreferences
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  clearAll: () => void
  updatePreferences: (preferences: Partial<NotificationPreferences>) => void
  requestPermission: () => Promise<boolean>
  sendTestNotification: (type: Notification["type"]) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

const defaultPreferences: NotificationPreferences = {
  push: {
    enabled: false,
    matches: true,
    messages: true,
    likes: true,
    views: false,
    premium: true,
    system: true,
  },
  email: {
    enabled: true,
    matches: true,
    messages: true,
    likes: false,
    views: false,
    premium: true,
    system: true,
    frequency: "instant",
  },
  inApp: {
    enabled: true,
    sound: true,
    desktop: true,
  },
  quietHours: {
    enabled: false,
    start: "22:00",
    end: "08:00",
  },
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences)
  const { user } = useAuth()

  // Load notifications and preferences from localStorage
  useEffect(() => {
    if (user) {
      const savedNotifications = localStorage.getItem(`notifications_${user.id}`)
      const savedPreferences = localStorage.getItem(`notification_preferences_${user.id}`)

      if (savedNotifications) {
        try {
          const parsed = JSON.parse(savedNotifications).map((n: any) => ({
            ...n,
            timestamp: new Date(n.timestamp),
          }))
          setNotifications(parsed)
        } catch (error) {
          console.error("Error loading notifications:", error)
        }
      }

      if (savedPreferences) {
        try {
          setPreferences(JSON.parse(savedPreferences))
        } catch (error) {
          console.error("Error loading preferences:", error)
        }
      }
    }
  }, [user])

  // Save notifications to localStorage
  useEffect(() => {
    if (user && notifications.length > 0) {
      localStorage.setItem(`notifications_${user.id}`, JSON.stringify(notifications))
    }
  }, [notifications, user])

  // Save preferences to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(`notification_preferences_${user.id}`, JSON.stringify(preferences))
    }
  }, [preferences, user])

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    }

    setNotifications((prev) => {
      const updated = [newNotification, ...prev]
      // Keep only the last 100 notifications
      return updated.slice(0, 100)
    })

    // Send push notification if enabled
    const preferenceKey = notification.type === "match" ? "matches" : notification.type === "profile_view" ? "views" : notification.type

    if (
      preferences.push.enabled &&
      preferenceKey in preferences.push &&
      preferences.push[preferenceKey as keyof typeof preferences.push]
    ) {
      sendPushNotification(newNotification)
    }

    // Send email notification if enabled
    if (
      preferences.email.enabled &&
      preferenceKey in preferences.email &&
      preferences.email[preferenceKey as keyof typeof preferences.email]
    ) {
      sendEmailNotification(newNotification)
    }

    // Play sound if enabled
    if (preferences.inApp.enabled && preferences.inApp.sound) {
      playNotificationSound(notification.priority)
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const updatePreferences = (newPreferences: Partial<NotificationPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...newPreferences }))
  }

  const requestPermission = async (): Promise<boolean> => {
    if (!("Notification" in window)) {
      return false
    }

    if (Notification.permission === "granted") {
      return true
    }

    if (Notification.permission === "denied") {
      return false
    }

    const permission = await Notification.requestPermission()
    return permission === "granted"
  }

  const sendPushNotification = (notification: Notification) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return
    }

    // Check quiet hours
    if (preferences.quietHours.enabled && isQuietHours()) {
      return
    }

    const options: NotificationOptions & { actions?: { action: string; title: string }[]; image?: string } = {
      body: notification.message,
      icon: "/icon-192x192.png",
      badge: "/badge-72x72.png",
      tag: notification.type,
      data: {
        url: notification.actionUrl || "/notifications",
        notificationId: notification.id,
      },
      actions: [
        {
          action: "view",
          title: "View",
        },
        {
          action: "dismiss",
          title: "Dismiss",
        },
      ],
    }

    if (notification.avatar) {
      options.image = notification.avatar
    }

    new Notification(notification.title, options)
  }

  const sendEmailNotification = async (notification: Notification) => {
    // Mock email service - replace with actual email service
    console.log("Sending email notification:", {
      to: user?.email,
      subject: notification.title,
      body: notification.message,
      type: notification.type,
    })

    // In a real implementation, you would call your email service here
    // await emailService.send({
    //   to: user?.email,
    //   template: notification.type,
    //   data: notification
    // })
  }

  const playNotificationSound = (priority: Notification["priority"]) => {
    try {
      const audio = new Audio()
      switch (priority) {
        case "high":
          audio.src = "/sounds/high-priority.mp3"
          break
        case "medium":
          audio.src = "/sounds/medium-priority.mp3"
          break
        case "low":
          audio.src = "/sounds/low-priority.mp3"
          break
      }
      audio.play().catch(() => {
        // Ignore audio play errors (user interaction required)
      })
    } catch (error) {
      // Ignore audio errors
    }
  }

  const isQuietHours = (): boolean => {
    const now = new Date()
    const currentTime = now.getHours() * 60 + now.getMinutes()

    const [startHour, startMin] = preferences.quietHours.start.split(":").map(Number)
    const [endHour, endMin] = preferences.quietHours.end.split(":").map(Number)

    const startTime = startHour * 60 + startMin
    const endTime = endHour * 60 + endMin

    if (startTime <= endTime) {
      return currentTime >= startTime && currentTime <= endTime
    } else {
      // Quiet hours span midnight
      return currentTime >= startTime || currentTime <= endTime
    }
  }

  const sendTestNotification = (type: Notification["type"]) => {
    const testNotifications = {
      match: {
        type: "match" as const,
        title: "New Match! 💕",
        message: "You have a new match with Sophia M.",
        priority: "high" as const,
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/matches",
      },
      message: {
        type: "message" as const,
        title: "New Message 💬",
        message: "Isabella K. sent you a message",
        priority: "high" as const,
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/messages",
      },
      like: {
        type: "like" as const,
        title: "Someone Likes You! ⭐",
        message: "Emma R. liked your profile",
        priority: "medium" as const,
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/likes",
      },
      view: {
        type: "view" as const,
        title: "Profile View 👀",
        message: "Victoria L. viewed your profile",
        priority: "low" as const,
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/profile",
      },
      profile_view: {
        type: "profile_view" as const,
        title: "Profile View 👀",
        message: "Victoria L. viewed your profile",
        priority: "low" as const,
        avatar: "/placeholder.svg?height=40&width=40",
        actionUrl: "/profile",
      },
      premium: {
        type: "premium" as const,
        title: "Premium Feature Available! 👑",
        message: "Upgrade to Elite for exclusive features",
        priority: "medium" as const,
        actionUrl: "/upgrade",
      },
      system: {
        type: "system" as const,
        title: "Profile Verification Complete ✅",
        message: "Your profile has been successfully verified",
        priority: "low" as const,
        actionUrl: "/profile",
      },
    }

    addNotification(testNotifications[type])
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    preferences,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    updatePreferences,
    requestPermission,
    sendTestNotification,
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}
