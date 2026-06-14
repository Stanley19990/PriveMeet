"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Check, Trash2, Settings } from "lucide-react"
import { useNotifications } from "@/contexts/notification-context"
import { formatDistanceToNow, isToday, isYesterday, format } from "date-fns"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"

function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, deleteNotification, markAllAsRead, clearAll } = useNotifications()
  const [filter, setFilter] = useState<"all" | "unread" | "matches" | "messages">("all")

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "match":
        return "💕"
      case "message":
        return "💬"
      case "like":
        return "⭐"
      case "view":
        return "👀"
      case "premium":
        return "👑"
      case "system":
        return "⚙️"
      default:
        return "🔔"
    }
  }

  const filteredNotifications = notifications.filter((notification) => {
    switch (filter) {
      case "unread":
        return !notification.read
      case "matches":
        return notification.type === "match" || notification.type === "like"
      case "messages":
        return notification.type === "message"
      default:
        return true
    }
  })

  const groupNotificationsByDate = (notifications: any[]) => {
    const groups: { [key: string]: any[] } = {}

    notifications.forEach((notification) => {
      let dateKey: string

      if (isToday(notification.timestamp)) {
        dateKey = "Today"
      } else if (isYesterday(notification.timestamp)) {
        dateKey = "Yesterday"
      } else {
        dateKey = format(notification.timestamp, "MMMM d, yyyy")
      }

      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(notification)
    })

    return groups
  }

  const groupedNotifications = groupNotificationsByDate(filteredNotifications)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/settings/notifications">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </Link>
            {unreadCount > 0 && (
              <Button onClick={markAllAsRead} size="sm">
                <Check className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            )}
            {notifications.length > 0 && (
              <Button variant="destructive" onClick={clearAll} size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>

        <Tabs value={filter} onValueChange={(value: any) => setFilter(value)} className="mb-6">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">
              Unread {unreadCount > 0 && <Badge className="ml-1">{unreadCount}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="matches">Matches</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>
        </Tabs>

        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bell className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600 text-center">
                {filter === "all" ? "You don't have any notifications yet." : `No ${filter} notifications found.`}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedNotifications).map(([date, notifications]) => (
              <div key={date}>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">{date}</h2>
                <div className="space-y-2">
                  {notifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                        !notification.read ? "border-blue-200 bg-blue-50" : ""
                      }`}
                      onClick={() => {
                        if (!notification.read) {
                          markAsRead(notification.id)
                        }
                      }}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          {notification.avatar ? (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={notification.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{getNotificationIcon(notification.type)}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="h-10 w-10 rounded-full bg-rose-100 flex items-center justify-center">
                              {getNotificationIcon(notification.type)}
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className={`text-sm ${!notification.read ? "font-semibold" : ""}`}>
                                  {notification.title}
                                </h3>
                                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                                <div className="flex items-center gap-4 mt-2">
                                  <span className="text-xs text-gray-400">
                                    {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                                  </span>
                                  <Badge variant="secondary" className="text-xs">
                                    {notification.type}
                                  </Badge>
                                  {notification.priority === "high" && (
                                    <Badge variant="destructive" className="text-xs">
                                      High Priority
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 ml-4">
                                {!notification.read && <div className="h-2 w-2 bg-blue-500 rounded-full"></div>}
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    deleteNotification(notification.id)
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function NotificationsPageWrapper() {
  return (
    <ProtectedRoute>
      <NotificationsPage />
    </ProtectedRoute>
  )
}
