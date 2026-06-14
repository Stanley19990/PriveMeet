"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { toast } from "sonner"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import {
  Settings,
  Users,
  CreditCard,
  Shield,
  BarChart3,
  Globe,
  Database,
  Bell,
  Lock,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Crown,
  Sparkles,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

export default function AdminSettingsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  // Platform Settings State
  const [platformSettings, setPlatformSettings] = useState({
    name: "PrivMeet Elite",
    tagline: "Where Elite Singles Connect",
    description: "The premier dating platform for verified high-income professionals seeking meaningful connections.",
    supportEmail: "support@privmeet.com",
    adminEmail: "admin@privmeet.com",
    maintenanceMode: false,
    registrationEnabled: true,
    emailVerificationRequired: true,
    profileApprovalRequired: false,
  })

  // User Management Settings
  const [userSettings, setUserSettings] = useState({
    maxPhotosPerProfile: 10,
    minAge: 18,
    maxAge: 80,
    incomeVerificationRequired: false,
    autoVerifyProfiles: false,
    profileInactivityDays: 90,
    deleteInactiveProfiles: false,
  })

  // Payment Settings
  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    paypalEnabled: true,
    payoneerEnabled: true,
    wiseEnabled: true,
    subscriptionTrialDays: 7,
    refundPeriodDays: 14,
    autoRenewalEnabled: true,
  })

  // Content Moderation Settings
  const [moderationSettings, setModerationSettings] = useState({
    autoModerateMessages: true,
    autoModerateProfiles: true,
    profanityFilterEnabled: true,
    imageModeration: true,
    reportThreshold: 3,
    autoSuspendReported: false,
  })

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotificationsEnabled: true,
    pushNotificationsEnabled: true,
    smsNotificationsEnabled: false,
    marketingEmailsEnabled: true,
    weeklyReportsEnabled: true,
    realTimeAlertsEnabled: true,
  })

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorRequired: false,
    sessionTimeoutMinutes: 120,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    requireStrongPasswords: true,
    ipWhitelistEnabled: false,
  })

  // Advertisement Settings
  const [adSettings, setAdSettings] = useState({
    adsEnabled: true,
    autoApproveAds: false,
    maxAdsPerUser: 5,
    adReviewTimeHours: 24,
    adExpirationDays: 30,
    featuredAdPricing: 149,
  })

  useEffect(() => {
    if (!isLoading && (!user || !user.isAdmin)) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!user || !user.isAdmin) {
    return null
  }

  const handleSaveSettings = async () => {
    setSaving(true)
    try {
      // Simulate API call to save settings
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setLastSaved(new Date())
      toast.success("Settings saved successfully!")
    } catch (error) {
      toast.error("Failed to save settings. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleResetToDefaults = () => {
    // Reset all settings to default values
    setPlatformSettings({
      name: "PrivMeet Elite",
      tagline: "Where Elite Singles Connect",
      description: "The premier dating platform for verified high-income professionals seeking meaningful connections.",
      supportEmail: "support@privmeet.com",
      adminEmail: "admin@privmeet.com",
      maintenanceMode: false,
      registrationEnabled: true,
      emailVerificationRequired: true,
      profileApprovalRequired: false,
    })
    toast.info("Settings reset to defaults")
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto p-6 max-w-6xl">
          {/* Enhanced Header with Branding */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Link href="/admin">
                    <Button variant="outline" size="sm" className="bg-white/50 backdrop-blur-sm">
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Back to Dashboard
                    </Button>
                  </Link>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Settings className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                      Platform Settings
                    </h1>
                    <p className="text-gray-600 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      Configure and manage your PrivMeet Elite platform
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {lastSaved && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 bg-white/50 px-3 py-2 rounded-lg backdrop-blur-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Last saved: {lastSaved.toLocaleTimeString()}
                    </div>
                  )}
                  <Button
                    onClick={handleResetToDefaults}
                    variant="outline"
                    className="flex items-center gap-2 bg-white/50 backdrop-blur-sm"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Reset to Defaults
                  </Button>
                  <Button
                    onClick={handleSaveSettings}
                    disabled={saving}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg"
                  >
                    {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    {saving ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm mt-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-full">
                  <Crown className="h-4 w-4 text-purple-600" />
                  <span className="text-purple-700 font-medium">Elite Platform</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-700 font-medium">Admin Access</span>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="general" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-white/80 backdrop-blur-sm shadow-lg rounded-xl p-2">
              <TabsTrigger
                value="general"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white"
              >
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">General</span>
              </TabsTrigger>
              <TabsTrigger
                value="users"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white"
              >
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Users</span>
              </TabsTrigger>
              <TabsTrigger
                value="payments"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-violet-500 data-[state=active]:text-white"
              >
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Payments</span>
              </TabsTrigger>
              <TabsTrigger
                value="moderation"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-500 data-[state=active]:text-white"
              >
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Moderation</span>
              </TabsTrigger>
              <TabsTrigger
                value="notifications"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-500 data-[state=active]:text-white"
              >
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
              >
                <Lock className="h-4 w-4" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
              <TabsTrigger
                value="ads"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
              >
                <BarChart3 className="h-4 w-4" />
                <span className="hidden sm:inline">Ads</span>
              </TabsTrigger>
              <TabsTrigger
                value="advanced"
                className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500 data-[state=active]:to-slate-500 data-[state=active]:text-white"
              >
                <Database className="h-4 w-4" />
                <span className="hidden sm:inline">Advanced</span>
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                      <Globe className="h-4 w-4 text-white" />
                    </div>
                    Platform Information
                  </CardTitle>
                  <CardDescription>Basic information about your platform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="platform-name">Platform Name</Label>
                      <Input
                        id="platform-name"
                        value={platformSettings.name}
                        onChange={(e) => setPlatformSettings((prev) => ({ ...prev, name: e.target.value }))}
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="platform-tagline">Tagline</Label>
                      <Input
                        id="platform-tagline"
                        value={platformSettings.tagline}
                        onChange={(e) => setPlatformSettings((prev) => ({ ...prev, tagline: e.target.value }))}
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="platform-description">Description</Label>
                    <Textarea
                      id="platform-description"
                      value={platformSettings.description}
                      onChange={(e) => setPlatformSettings((prev) => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="bg-white/50 backdrop-blur-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="support-email">Support Email</Label>
                      <Input
                        id="support-email"
                        type="email"
                        value={platformSettings.supportEmail}
                        onChange={(e) => setPlatformSettings((prev) => ({ ...prev, supportEmail: e.target.value }))}
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        value={platformSettings.adminEmail}
                        onChange={(e) => setPlatformSettings((prev) => ({ ...prev, adminEmail: e.target.value }))}
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-green-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Platform Status</CardTitle>
                  <CardDescription>Control platform availability and registration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-gray-500">Temporarily disable platform access</p>
                    </div>
                    <Switch
                      checked={platformSettings.maintenanceMode}
                      onCheckedChange={(checked) =>
                        setPlatformSettings((prev) => ({ ...prev, maintenanceMode: checked }))
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Registration Enabled</Label>
                      <p className="text-sm text-gray-500">Allow new user registrations</p>
                    </div>
                    <Switch
                      checked={platformSettings.registrationEnabled}
                      onCheckedChange={(checked) =>
                        setPlatformSettings((prev) => ({ ...prev, registrationEnabled: checked }))
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Email Verification Required</Label>
                      <p className="text-sm text-gray-500">Require email verification for new accounts</p>
                    </div>
                    <Switch
                      checked={platformSettings.emailVerificationRequired}
                      onCheckedChange={(checked) =>
                        setPlatformSettings((prev) => ({ ...prev, emailVerificationRequired: checked }))
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Profile Approval Required</Label>
                      <p className="text-sm text-gray-500">Manually approve all new profiles</p>
                    </div>
                    <Switch
                      checked={platformSettings.profileApprovalRequired}
                      onCheckedChange={(checked) =>
                        setPlatformSettings((prev) => ({ ...prev, profileApprovalRequired: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* User Management Settings */}
            <TabsContent value="users" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-green-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                      <Users className="h-4 w-4 text-white" />
                    </div>
                    User Profile Settings
                  </CardTitle>
                  <CardDescription>Configure user profile requirements and limits</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="max-photos">Max Photos Per Profile</Label>
                      <Input
                        id="max-photos"
                        type="number"
                        min="1"
                        max="20"
                        value={userSettings.maxPhotosPerProfile}
                        onChange={(e) =>
                          setUserSettings((prev) => ({ ...prev, maxPhotosPerProfile: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="min-age">Minimum Age</Label>
                      <Input
                        id="min-age"
                        type="number"
                        min="18"
                        max="100"
                        value={userSettings.minAge}
                        onChange={(e) =>
                          setUserSettings((prev) => ({ ...prev, minAge: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-age">Maximum Age</Label>
                      <Input
                        id="max-age"
                        type="number"
                        min="18"
                        max="100"
                        value={userSettings.maxAge}
                        onChange={(e) =>
                          setUserSettings((prev) => ({ ...prev, maxAge: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Income Verification Required</Label>
                        <p className="text-sm text-gray-500">Require income documents for verification</p>
                      </div>
                      <Switch
                        checked={userSettings.incomeVerificationRequired}
                        onCheckedChange={(checked) =>
                          setUserSettings((prev) => ({ ...prev, incomeVerificationRequired: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Auto-Verify Profiles</Label>
                        <p className="text-sm text-gray-500">Automatically verify profiles that meet criteria</p>
                      </div>
                      <Switch
                        checked={userSettings.autoVerifyProfiles}
                        onCheckedChange={(checked) =>
                          setUserSettings((prev) => ({ ...prev, autoVerifyProfiles: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Account Management</CardTitle>
                  <CardDescription>Settings for inactive accounts and cleanup</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="inactivity-days">Profile Inactivity Period (Days)</Label>
                    <Input
                      id="inactivity-days"
                      type="number"
                      min="30"
                      max="365"
                      value={userSettings.profileInactivityDays}
                      onChange={(e) =>
                        setUserSettings((prev) => ({ ...prev, profileInactivityDays: Number.parseInt(e.target.value) }))
                      }
                      className="bg-white/50 backdrop-blur-sm"
                    />
                    <p className="text-sm text-gray-500">Days before marking a profile as inactive</p>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Delete Inactive Profiles</Label>
                      <p className="text-sm text-gray-500">Automatically delete profiles after inactivity period</p>
                    </div>
                    <Switch
                      checked={userSettings.deleteInactiveProfiles}
                      onCheckedChange={(checked) =>
                        setUserSettings((prev) => ({ ...prev, deleteInactiveProfiles: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Payment Settings */}
            <TabsContent value="payments" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-purple-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-white" />
                    </div>
                    Payment Methods
                  </CardTitle>
                  <CardDescription>Enable or disable payment providers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg bg-white/50 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                          <CreditCard className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <Label>Stripe</Label>
                          <p className="text-sm text-gray-500">Credit/Debit Cards</p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.stripeEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings((prev) => ({ ...prev, stripeEnabled: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-white/50 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                          <CreditCard className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <Label>PayPal</Label>
                          <p className="text-sm text-gray-500">PayPal Payments</p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.paypalEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings((prev) => ({ ...prev, paypalEnabled: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-white/50 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                          <CreditCard className="h-4 w-4 text-orange-600" />
                        </div>
                        <div>
                          <Label>Payoneer</Label>
                          <p className="text-sm text-gray-500">Global Payments</p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.payoneerEnabled}
                        onCheckedChange={(checked) =>
                          setPaymentSettings((prev) => ({ ...prev, payoneerEnabled: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-white/50 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                          <CreditCard className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <Label>Wise</Label>
                          <p className="text-sm text-gray-500">International Transfers</p>
                        </div>
                      </div>
                      <Switch
                        checked={paymentSettings.wiseEnabled}
                        onCheckedChange={(checked) => setPaymentSettings((prev) => ({ ...prev, wiseEnabled: checked }))}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-indigo-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Subscription Settings</CardTitle>
                  <CardDescription>Configure subscription and billing options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="trial-days">Trial Period (Days)</Label>
                      <Input
                        id="trial-days"
                        type="number"
                        min="0"
                        max="30"
                        value={paymentSettings.subscriptionTrialDays}
                        onChange={(e) =>
                          setPaymentSettings((prev) => ({
                            ...prev,
                            subscriptionTrialDays: Number.parseInt(e.target.value),
                          }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="refund-days">Refund Period (Days)</Label>
                      <Input
                        id="refund-days"
                        type="number"
                        min="0"
                        max="30"
                        value={paymentSettings.refundPeriodDays}
                        onChange={(e) =>
                          setPaymentSettings((prev) => ({ ...prev, refundPeriodDays: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="auto-renewal"
                          checked={paymentSettings.autoRenewalEnabled}
                          onCheckedChange={(checked) =>
                            setPaymentSettings((prev) => ({ ...prev, autoRenewalEnabled: checked }))
                          }
                        />
                        <Label htmlFor="auto-renewal">Auto-Renewal</Label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Moderation Settings */}
            <TabsContent value="moderation" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-orange-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                      <Shield className="h-4 w-4 text-white" />
                    </div>
                    Automated Moderation
                  </CardTitle>
                  <CardDescription>Configure automatic content moderation features</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Auto-Moderate Messages</Label>
                        <p className="text-sm text-gray-500">Automatically scan messages for inappropriate content</p>
                      </div>
                      <Switch
                        checked={moderationSettings.autoModerateMessages}
                        onCheckedChange={(checked) =>
                          setModerationSettings((prev) => ({ ...prev, autoModerateMessages: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Auto-Moderate Profiles</Label>
                        <p className="text-sm text-gray-500">Automatically review profile content</p>
                      </div>
                      <Switch
                        checked={moderationSettings.autoModerateProfiles}
                        onCheckedChange={(checked) =>
                          setModerationSettings((prev) => ({ ...prev, autoModerateProfiles: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Profanity Filter</Label>
                        <p className="text-sm text-gray-500">Filter out inappropriate language</p>
                      </div>
                      <Switch
                        checked={moderationSettings.profanityFilterEnabled}
                        onCheckedChange={(checked) =>
                          setModerationSettings((prev) => ({ ...prev, profanityFilterEnabled: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Image Moderation</Label>
                        <p className="text-sm text-gray-500">Automatically scan uploaded images</p>
                      </div>
                      <Switch
                        checked={moderationSettings.imageModeration}
                        onCheckedChange={(checked) =>
                          setModerationSettings((prev) => ({ ...prev, imageModeration: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-red-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Reporting & Enforcement</CardTitle>
                  <CardDescription>Configure user reporting and enforcement actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="report-threshold">Report Threshold</Label>
                    <Input
                      id="report-threshold"
                      type="number"
                      min="1"
                      max="10"
                      value={moderationSettings.reportThreshold}
                      onChange={(e) =>
                        setModerationSettings((prev) => ({ ...prev, reportThreshold: Number.parseInt(e.target.value) }))
                      }
                      className="bg-white/50 backdrop-blur-sm"
                    />
                    <p className="text-sm text-gray-500">Number of reports before automatic action</p>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Auto-Suspend Reported Users</Label>
                      <p className="text-sm text-gray-500">Automatically suspend users who reach report threshold</p>
                    </div>
                    <Switch
                      checked={moderationSettings.autoSuspendReported}
                      onCheckedChange={(checked) =>
                        setModerationSettings((prev) => ({ ...prev, autoSuspendReported: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-yellow-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                      <Bell className="h-4 w-4 text-white" />
                    </div>
                    Notification Channels
                  </CardTitle>
                  <CardDescription>Configure notification delivery methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-gray-500">Send notifications via email</p>
                      </div>
                      <Switch
                        checked={notificationSettings.emailNotificationsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, emailNotificationsEnabled: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-gray-500">Send browser/mobile push notifications</p>
                      </div>
                      <Switch
                        checked={notificationSettings.pushNotificationsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, pushNotificationsEnabled: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-gray-500">Send notifications via SMS</p>
                      </div>
                      <Switch
                        checked={notificationSettings.smsNotificationsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, smsNotificationsEnabled: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Marketing & Reports</CardTitle>
                  <CardDescription>Configure marketing communications and admin reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Marketing Emails</Label>
                        <p className="text-sm text-gray-500">Send promotional and marketing emails</p>
                      </div>
                      <Switch
                        checked={notificationSettings.marketingEmailsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, marketingEmailsEnabled: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Weekly Reports</Label>
                        <p className="text-sm text-gray-500">Send weekly platform reports to admins</p>
                      </div>
                      <Switch
                        checked={notificationSettings.weeklyReportsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, weeklyReportsEnabled: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Real-time Alerts</Label>
                        <p className="text-sm text-gray-500">Send immediate alerts for critical events</p>
                      </div>
                      <Switch
                        checked={notificationSettings.realTimeAlertsEnabled}
                        onCheckedChange={(checked) =>
                          setNotificationSettings((prev) => ({ ...prev, realTimeAlertsEnabled: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-red-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
                      <Lock className="h-4 w-4 text-white" />
                    </div>
                    Authentication & Access
                  </CardTitle>
                  <CardDescription>Configure security and authentication settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Session Timeout (Minutes)</Label>
                      <Input
                        id="session-timeout"
                        type="number"
                        min="15"
                        max="480"
                        value={securitySettings.sessionTimeoutMinutes}
                        onChange={(e) =>
                          setSecuritySettings((prev) => ({
                            ...prev,
                            sessionTimeoutMinutes: Number.parseInt(e.target.value),
                          }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
                      <Input
                        id="max-login-attempts"
                        type="number"
                        min="3"
                        max="10"
                        value={securitySettings.maxLoginAttempts}
                        onChange={(e) =>
                          setSecuritySettings((prev) => ({
                            ...prev,
                            maxLoginAttempts: Number.parseInt(e.target.value),
                          }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>Two-Factor Authentication Required</Label>
                        <p className="text-sm text-gray-500">Require 2FA for all admin accounts</p>
                      </div>
                      <Switch
                        checked={securitySettings.twoFactorRequired}
                        onCheckedChange={(checked) =>
                          setSecuritySettings((prev) => ({ ...prev, twoFactorRequired: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                      <div className="space-y-0.5">
                        <Label>IP Whitelist</Label>
                        <p className="text-sm text-gray-500">Restrict admin access to specific IP addresses</p>
                      </div>
                      <Switch
                        checked={securitySettings.ipWhitelistEnabled}
                        onCheckedChange={(checked) =>
                          setSecuritySettings((prev) => ({ ...prev, ipWhitelistEnabled: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-pink-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Password Policy</CardTitle>
                  <CardDescription>Configure password requirements for users</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="password-min-length">Minimum Password Length</Label>
                    <Input
                      id="password-min-length"
                      type="number"
                      min="6"
                      max="20"
                      value={securitySettings.passwordMinLength}
                      onChange={(e) =>
                        setSecuritySettings((prev) => ({ ...prev, passwordMinLength: Number.parseInt(e.target.value) }))
                      }
                      className="bg-white/50 backdrop-blur-sm"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Require Strong Passwords</Label>
                      <p className="text-sm text-gray-500">Require uppercase, lowercase, numbers, and symbols</p>
                    </div>
                    <Switch
                      checked={securitySettings.requireStrongPasswords}
                      onCheckedChange={(checked) =>
                        setSecuritySettings((prev) => ({ ...prev, requireStrongPasswords: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Advertisement Settings */}
            <TabsContent value="ads" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-indigo-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <BarChart3 className="h-4 w-4 text-white" />
                    </div>
                    Advertisement Management
                  </CardTitle>
                  <CardDescription>Configure advertisement settings and pricing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Advertisements Enabled</Label>
                      <p className="text-sm text-gray-500">Allow users to submit advertisements</p>
                    </div>
                    <Switch
                      checked={adSettings.adsEnabled}
                      onCheckedChange={(checked) => setAdSettings((prev) => ({ ...prev, adsEnabled: checked }))}
                    />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="max-ads-per-user">Max Ads Per User</Label>
                      <Input
                        id="max-ads-per-user"
                        type="number"
                        min="1"
                        max="20"
                        value={adSettings.maxAdsPerUser}
                        onChange={(e) =>
                          setAdSettings((prev) => ({ ...prev, maxAdsPerUser: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ad-review-time">Ad Review Time (Hours)</Label>
                      <Input
                        id="ad-review-time"
                        type="number"
                        min="1"
                        max="168"
                        value={adSettings.adReviewTimeHours}
                        onChange={(e) =>
                          setAdSettings((prev) => ({ ...prev, adReviewTimeHours: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ad-expiration">Ad Expiration (Days)</Label>
                      <Input
                        id="ad-expiration"
                        type="number"
                        min="7"
                        max="365"
                        value={adSettings.adExpirationDays}
                        onChange={(e) =>
                          setAdSettings((prev) => ({ ...prev, adExpirationDays: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="featured-ad-price">Featured Ad Price ($)</Label>
                      <Input
                        id="featured-ad-price"
                        type="number"
                        min="10"
                        max="1000"
                        value={adSettings.featuredAdPricing}
                        onChange={(e) =>
                          setAdSettings((prev) => ({ ...prev, featuredAdPricing: Number.parseInt(e.target.value) }))
                        }
                        className="bg-white/50 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-lg backdrop-blur-sm">
                    <div className="space-y-0.5">
                      <Label>Auto-Approve Ads</Label>
                      <p className="text-sm text-gray-500">Automatically approve ads without manual review</p>
                    </div>
                    <Switch
                      checked={adSettings.autoApproveAds}
                      onCheckedChange={(checked) => setAdSettings((prev) => ({ ...prev, autoApproveAds: checked }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Advanced Settings */}
            <TabsContent value="advanced" className="space-y-6">
              <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-gray-50/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-500 to-slate-600 rounded-lg flex items-center justify-center">
                      <Database className="h-4 w-4 text-white" />
                    </div>
                    System Configuration
                  </CardTitle>
                  <CardDescription>Advanced system settings and maintenance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                    >
                      <Database className="h-5 w-5" />
                      <span>Database Backup</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                    >
                      <RefreshCw className="h-5 w-5" />
                      <span>Clear Cache</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                    >
                      <BarChart3 className="h-5 w-5" />
                      <span>Export Analytics</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                    >
                      <AlertTriangle className="h-5 w-5" />
                      <span>System Health</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-red-50/50 to-pink-50/50 backdrop-blur-sm border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-white" />
                    </div>
                    Danger Zone
                  </CardTitle>
                  <CardDescription>Irreversible actions that affect the entire platform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-red-200 rounded-lg bg-red-50/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-red-900">Reset All Settings</h4>
                        <p className="text-sm text-red-700">This will reset all platform settings to default values</p>
                      </div>
                      <Button variant="destructive" onClick={handleResetToDefaults}>
                        Reset All
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 border border-red-200 rounded-lg bg-red-50/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-red-900">Maintenance Mode</h4>
                        <p className="text-sm text-red-700">This will make the platform inaccessible to users</p>
                      </div>
                      <Switch
                        checked={platformSettings.maintenanceMode}
                        onCheckedChange={(checked) =>
                          setPlatformSettings((prev) => ({ ...prev, maintenanceMode: checked }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
