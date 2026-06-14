"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import {
  CreditCard,
  Target,
  DollarSign,
  TrendingUp,
  Users,
  MessageSquare,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Settings,
  Shield,
  Sparkles,
  Crown,
  Star,
  Gift,
  Calendar,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AdminDashboard() {
  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Enhanced Header with Branding */}
          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Crown className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    PrivMeet Elite Admin
                  </h1>
                  <p className="text-gray-600 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    Premium Platform Management Dashboard
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 rounded-full">
                  <Star className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-700 font-medium">Elite Status</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-purple-100 rounded-full">
                  <Shield className="h-4 w-4 text-purple-600" />
                  <span className="text-purple-700 font-medium">Administrator</span>
                </div>
              </div>
            </div>
          </div>

          {/* Income Summary Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-green-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Subscription Revenue</p>
                    <p className="text-3xl font-bold text-green-600">$24,750</p>
                    <p className="text-sm text-gray-500">This month</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-green-600 font-semibold">+12.5%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Ad Revenue</p>
                    <p className="text-3xl font-bold text-blue-600">$8,420</p>
                    <p className="text-sm text-gray-500">This month</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-blue-600 mr-1" />
                  <span className="text-blue-600 font-semibold">+8.3%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-purple-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-3xl font-bold text-purple-600">$33,170</p>
                    <p className="text-sm text-gray-500">This month</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-purple-600 mr-1" />
                  <span className="text-purple-600 font-semibold">+11.2%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-rose-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Avg. Revenue/User</p>
                    <p className="text-3xl font-bold text-rose-600">$127</p>
                    <p className="text-sm text-gray-500">Per month</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="h-4 w-4 text-rose-600 mr-1" />
                  <span className="text-rose-600 font-semibold">+5.7%</span>
                  <span className="text-gray-500 ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-blue-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  Admin Inbox
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Manage contact messages, reports, and support requests</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Unread messages</span>
                  <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    12
                  </span>
                </div>
                <Link href="/admin/inbox">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
                    Open Inbox
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-teal-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-5 w-5 text-white" />
                  </div>
                  In-App Messages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Chat directly with users from official admin support</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Use for support</span>
                  <span className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    Live
                  </span>
                </div>
                <Link href="/admin/messages">
                  <Button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg">
                    Open Messages
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-green-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  Ad Approvals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Review and approve submitted advertisements</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Pending approval</span>
                  <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    5
                  </span>
                </div>
                <Link href="/admin/ads/approval">
                  <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg">
                    Review Ads
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-purple-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  Manage Ads
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">View all advertisements and their performance</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Active ads</span>
                  <span className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    23
                  </span>
                </div>
                <Link href="/admin/ads">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 shadow-lg">
                    Manage Ads
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-indigo-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                  Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">View platform analytics and user statistics</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Active users</span>
                  <span className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    1,247
                  </span>
                </div>
                <Link href="/admin/analytics">
                  <Button className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 shadow-lg">
                    View Analytics
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-gray-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-500 to-slate-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Settings className="h-5 w-5 text-white" />
                  </div>
                  Platform Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Configure platform settings and preferences</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">System status</span>
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    Online
                  </span>
                </div>
                <Link href="/admin/settings">
                  <Button className="w-full bg-gradient-to-r from-gray-600 to-slate-600 hover:from-gray-700 hover:to-slate-700 shadow-lg">
                    Open Settings
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-orange-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  Content Moderation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Review reported content and moderate platform</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Reports pending</span>
                  <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    8
                  </span>
                </div>
                <Link href="/admin/moderation">
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 shadow-lg">
                    Review Content
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-rose-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Gift className="h-5 w-5 text-white" />
                  </div>
                  Gift Operations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Manage gift catalog, orders, privacy, and fulfillment</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Catalog status</span>
                  <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    Live
                  </span>
                </div>
                <Link href="/admin/gifts">
                  <Button className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 shadow-lg">
                    Open Gifts
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-cyan-50/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  Event Review
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Approve submitted events and send organizer notes</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Review flow</span>
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md">
                    Active
                  </span>
                </div>
                <Link href="/admin/events">
                  <Button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 shadow-lg">
                    Review Events
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-white/90 to-slate-50/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-4 w-4 text-white" />
                </div>
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-sm"></div>
                  <div className="flex-1">
                    <p className="font-medium">New ad submission</p>
                    <p className="text-sm text-gray-600">Luxury Fashion Brand - Premium Banner</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">2 min ago</span>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                  <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-sm"></div>
                  <div className="flex-1">
                    <p className="font-medium">User verification completed</p>
                    <p className="text-sm text-gray-600">Sarah Johnson - Income verified</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">15 min ago</span>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl border border-purple-100">
                  <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full shadow-sm"></div>
                  <div className="flex-1">
                    <p className="font-medium">New premium subscription</p>
                    <p className="text-sm text-gray-600">Michael Chen - 6 months plan</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">1 hour ago</span>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-100">
                  <div className="w-3 h-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-sm"></div>
                  <div className="flex-1">
                    <p className="font-medium">Contact message received</p>
                    <p className="text-sm text-gray-600">User reported inappropriate behavior</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">2 hours ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
