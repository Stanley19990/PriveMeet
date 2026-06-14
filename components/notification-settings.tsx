"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Bell, Mail, Volume2, Moon, TestTube } from "lucide-react"
import { useNotifications } from "@/contexts/notification-context"
import { useToast } from "@/hooks/use-toast"

export function NotificationSettings() {
  const { preferences, updatePreferences, requestPermission, sendTestNotification } = useNotifications()
  const { toast } = useToast()
  const [isRequestingPermission, setIsRequestingPermission] = useState(false)

  const handlePushPermission = async () => {
    setIsRequestingPermission(true)
    try {
      const granted = await requestPermission()
      if (granted) {
        updatePreferences({
          push: { ...preferences.push, enabled: true },
        })
        toast({
          title: "Push notifications enabled",
          description: "You'll now receive push notifications for your selected preferences.",
        })
      } else {
        toast({
          title: "Permission denied",
          description: "Push notifications require browser permission to work.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to request notification permission.",
        variant: "destructive",
      })
    } finally {
      setIsRequestingPermission(false)
    }
  }

  const handleTestNotification = (type: any) => {
    sendTestNotification(type)
    toast({
      title: "Test notification sent",
      description: `A test ${type} notification has been sent.`,
    })
  }

  const getPermissionStatus = () => {
    if (!("Notification" in window)) {
      return { status: "unsupported", color: "gray", text: "Not Supported" }
    }

    switch (Notification.permission) {
      case "granted":
        return { status: "granted", color: "green", text: "Granted" }
      case "denied":
        return { status: "denied", color: "red", text: "Denied" }
      default:
        return { status: "default", color: "yellow", text: "Not Requested" }
    }
  }

  const permissionStatus = getPermissionStatus()

  return (
    <div className="space-y-6">
      {/* Push Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <CardTitle>Push Notifications</CardTitle>
            </div>
            <Badge variant={permissionStatus.color === "green" ? "default" : "secondary"}>
              {permissionStatus.text}
            </Badge>
          </div>
          <CardDescription>Receive instant notifications in your browser, even when the app is closed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="push-enabled">Enable Push Notifications</Label>
            <div className="flex items-center gap-2">
              {!preferences.push.enabled && permissionStatus.status !== "granted" && (
                <Button
                  size="sm"
                  onClick={handlePushPermission}
                  disabled={isRequestingPermission || permissionStatus.status === "denied"}
                >
                  {isRequestingPermission ? "Requesting..." : "Request Permission"}
                </Button>
              )}
              <Switch
                id="push-enabled"
                checked={preferences.push.enabled}
                onCheckedChange={(enabled) => updatePreferences({ push: { ...preferences.push, enabled } })}
                disabled={permissionStatus.status !== "granted"}
              />
            </div>
          </div>

          {preferences.push.enabled && (
            <div className="space-y-3 pl-4 border-l-2 border-gray-200">
              {Object.entries(preferences.push).map(([key, value]) => {
                if (key === "enabled") return null
                return (
                  <div key={key} className="flex items-center justify-between">
                    <Label htmlFor={`push-${key}`} className="capitalize">
                      {key === "views" ? "Profile Views" : key}
                    </Label>
                    <Switch
                      id={`push-${key}`}
                      checked={value}
                      onCheckedChange={(checked) =>
                        updatePreferences({
                          push: { ...preferences.push, [key]: checked },
                        })
                      }
                    />
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Email Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            <CardTitle>Email Notifications</CardTitle>
          </div>
          <CardDescription>Receive notifications via email for important updates.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-enabled">Enable Email Notifications</Label>
            <Switch
              id="email-enabled"
              checked={preferences.email.enabled}
              onCheckedChange={(enabled) => updatePreferences({ email: { ...preferences.email, enabled } })}
            />
          </div>

          {preferences.email.enabled && (
            <div className="space-y-4 pl-4 border-l-2 border-gray-200">
              <div className="space-y-3">
                {Object.entries(preferences.email).map(([key, value]) => {
                  if (key === "enabled" || key === "frequency") return null
                  return (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={`email-${key}`} className="capitalize">
                        {key === "views" ? "Profile Views" : key}
                      </Label>
                      <Switch
                        id={`email-${key}`}
                        checked={Boolean(value)}
                        onCheckedChange={(checked) =>
                          updatePreferences({
                            email: { ...preferences.email, [key]: checked },
                          })
                        }
                      />
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="email-frequency">Email Frequency</Label>
                <Select
                  value={preferences.email.frequency}
                  onValueChange={(frequency: any) => updatePreferences({ email: { ...preferences.email, frequency } })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instant">Instant</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* In-App Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Volume2 className="h-5 w-5" />
            <CardTitle>In-App Notifications</CardTitle>
          </div>
          <CardDescription>Control how notifications appear within the app.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="inapp-enabled">Enable In-App Notifications</Label>
            <Switch
              id="inapp-enabled"
              checked={preferences.inApp.enabled}
              onCheckedChange={(enabled) => updatePreferences({ inApp: { ...preferences.inApp, enabled } })}
            />
          </div>

          {preferences.inApp.enabled && (
            <div className="space-y-3 pl-4 border-l-2 border-gray-200">
              <div className="flex items-center justify-between">
                <Label htmlFor="sound-enabled">Notification Sounds</Label>
                <Switch
                  id="sound-enabled"
                  checked={preferences.inApp.sound}
                  onCheckedChange={(sound) => updatePreferences({ inApp: { ...preferences.inApp, sound } })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="desktop-enabled">Desktop Notifications</Label>
                <Switch
                  id="desktop-enabled"
                  checked={preferences.inApp.desktop}
                  onCheckedChange={(desktop) => updatePreferences({ inApp: { ...preferences.inApp, desktop } })}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quiet Hours */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Moon className="h-5 w-5" />
            <CardTitle>Quiet Hours</CardTitle>
          </div>
          <CardDescription>Pause notifications during specific hours.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="quiet-enabled">Enable Quiet Hours</Label>
            <Switch
              id="quiet-enabled"
              checked={preferences.quietHours.enabled}
              onCheckedChange={(enabled) => updatePreferences({ quietHours: { ...preferences.quietHours, enabled } })}
            />
          </div>

          {preferences.quietHours.enabled && (
            <div className="grid grid-cols-2 gap-4 pl-4 border-l-2 border-gray-200">
              <div>
                <Label htmlFor="quiet-start">Start Time</Label>
                <Input
                  id="quiet-start"
                  type="time"
                  value={preferences.quietHours.start}
                  onChange={(e) =>
                    updatePreferences({
                      quietHours: { ...preferences.quietHours, start: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="quiet-end">End Time</Label>
                <Input
                  id="quiet-end"
                  type="time"
                  value={preferences.quietHours.end}
                  onChange={(e) =>
                    updatePreferences({
                      quietHours: { ...preferences.quietHours, end: e.target.value },
                    })
                  }
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Test Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <TestTube className="h-5 w-5" />
            <CardTitle>Test Notifications</CardTitle>
          </div>
          <CardDescription>Try different notification types to see how they work.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {["match", "message", "like", "view", "premium", "system"].map((type) => (
              <Button
                key={type}
                variant="outline"
                size="sm"
                onClick={() => handleTestNotification(type)}
                className="capitalize"
              >
                Test {type}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
