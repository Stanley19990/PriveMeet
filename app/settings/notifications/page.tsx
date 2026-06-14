"use client"

import { Navigation } from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { NotificationSettings } from "@/components/notification-settings"

function NotificationSettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Notification Settings</h1>
          <p className="text-gray-600 mt-1">Customize how and when you receive notifications</p>
        </div>

        <NotificationSettings />
      </div>
    </div>
  )
}

export default function NotificationSettingsPageWrapper() {
  return (
    <ProtectedRoute>
      <NotificationSettingsPage />
    </ProtectedRoute>
  )
}
