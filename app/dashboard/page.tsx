"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Crown,
  Heart,
  Lock,
  MessageCircle,
  Star,
  MapPin,
  Gift,
  Sparkles,
  Users,
  TrendingUp,
  Trophy,
  Diamond,
  Zap,
  Megaphone,
  CreditCard,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { AuthService } from "@/lib/auth-service"
import Link from "next/link"
import { useNotificationTriggers } from "@/hooks/use-notification-triggers"
import AdSidebar from "@/components/ad-sidebar"

export default function Dashboard() {
  const { user } = useAuth()
  useNotificationTriggers()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [likedProfiles, setLikedProfiles] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("matches")
  const [featuredProfiles, setFeaturedProfiles] = useState<any[]>([])
  const [isLoadingProfiles, setIsLoadingProfiles] = useState(true)

  const tabs = [
    { id: "matches", name: "Discover", icon: Heart },
    { id: "rankings", name: "Elite Rankings", icon: Trophy },
    { id: "trends", name: "Analytics", icon: TrendingUp },
  ]

  const heroMessages = [
    {
      title: `Welcome back, ${user?.firstName || "Elite Member"}!`,
      subtitle: "Your luxury dating experience awaits",
      gradient: "from-blue-600 via-purple-600 to-indigo-700",
    },
    {
      title: "New Premium Matches Available",
      subtitle: "Discover sophisticated companions seeking arrangements",
      gradient: "from-rose-600 via-pink-600 to-purple-700",
    },
    {
      title: "Exclusive Events This Week",
      subtitle: "Join elite gatherings in your area",
      gradient: "from-amber-600 via-orange-600 to-red-700",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let cancelled = false

    const loadProfiles = async () => {
      setIsLoadingProfiles(true)
      try {
        const { session } = await AuthService.getSession()
        if (!session) throw new Error("No active session")

        const response = await fetch("/api/profiles/discover?limit=4", {
          headers: { Authorization: `Bearer ${session.access_token}` },
        })
        if (!response.ok) throw new Error("Unable to load profiles")

        const payload = await response.json()
        const profiles = (payload.profiles || []).map((profile: any) => ({
          id: profile.id,
          name: `${profile.firstName || ""} ${profile.lastName || ""}`.trim() || "PrivMeet member",
          age: profile.profileDetails?.age || "",
          location: profile.location || "Private location",
          profession: profile.profession || "Elite member",
          memberSince: profile.joinDate ? `Member since ${new Date(profile.joinDate).getFullYear()}` : "PrivMeet member",
          image: profile.photos?.[0] || profile.avatar || "/placeholder.svg",
          verified: Boolean(profile.isVerified),
          premium: profile.membershipType === "premium",
          compatibility: 0,
          income: profile.income || "Verified privately",
          education: profile.education || profile.profileDetails?.education || "Private",
          description: profile.bio || "This member is building their profile.",
          interests: profile.interests || [],
          lookingFor: profile.relationshipGoals?.length
            ? profile.relationshipGoals.join(", ")
            : profile.preferences?.lookingFor?.join(", ") || "Meaningful connection",
          matchingCriteria: {
            lifestyle: 0,
            interests: 0,
            location: 0,
          },
          lastActive: "Recently active",
        }))

        if (!cancelled) setFeaturedProfiles(profiles)
      } catch {
        if (!cancelled) setFeaturedProfiles([])
      } finally {
        if (!cancelled) setIsLoadingProfiles(false)
      }
    }

    loadProfiles()

    return () => {
      cancelled = true
    }
  }, [])

  const handleLike = (profileId: string) => {
    setLikedProfiles((prev) => [...prev, profileId])
  }

  const currentMessage = heroMessages[currentSlide]
  const isPremium = user?.membershipType === "premium"
  const userStats = {
    matches: user?.stats?.matches ?? 0,
    messages: user?.stats?.messages ?? 0,
    profileViews: user?.stats?.profileViews ?? 0,
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            <Link href="/subscription">
              <Button className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 shadow-lg">
                <Crown className="h-5 w-5 mr-2" />
                {isPremium ? "Manage Subscription" : "Subscribe to Premium"}
              </Button>
            </Link>
            <Link href="/ads">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
                <Megaphone className="h-5 w-5 mr-2" />
                Advertise Here
              </Button>
            </Link>
            <Link href="/payment/subscription">
              <Button
                variant="outline"
                className="border-rose-300 text-rose-600 hover:bg-rose-50 shadow-lg bg-transparent"
              >
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Options
              </Button>
            </Link>
          </div>

          {/* Enhanced Hero Banner with personalized greeting */}
          <div className="mb-8 relative overflow-hidden rounded-3xl shadow-2xl">
            <div className={`bg-gradient-to-r ${heroMessages[currentSlide].gradient} text-white p-12 relative`}>
              {/* Animated Background Elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white/5 rounded-full blur-xl animate-pulse delay-500"></div>

                {/* Floating Hearts */}
                <div className="absolute top-20 right-20">
                  <Heart className="h-8 w-8 text-pink-300/50 animate-bounce" />
                </div>
                <div className="absolute bottom-20 left-20">
                  <Sparkles className="h-6 w-6 text-yellow-300/50 animate-pulse" />
                </div>
                <div className="absolute top-32 left-1/2">
                  <Diamond className="h-7 w-7 text-purple-300/50 animate-spin" style={{ animationDuration: "3s" }} />
                </div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <Heart className="h-8 w-8 animate-bounce text-pink-300" />
                      <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        {heroMessages[currentSlide].title}
                      </h1>
                    </div>
                    <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
                      {heroMessages[currentSlide].subtitle}
                    </p>
                    <div className="flex items-center gap-6 mt-6">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        <span className="font-semibold">Verified members</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        <span className="font-semibold">Privacy-first matching</span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden lg:flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-4xl font-bold">{userStats.matches}</div>
                      <div className="text-lg opacity-80">Your Matches</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold">{userStats.messages}</div>
                      <div className="text-lg opacity-80">Messages</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold">{userStats.profileViews}</div>
                      <div className="text-lg opacity-80">Profile Views</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
                {heroMessages.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "bg-white" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Navigation Tabs */}
          <div className="mb-8">
            <div className="flex gap-2 bg-white/90 backdrop-blur-lg p-2 rounded-2xl border border-rose-100 shadow-lg">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 h-12 text-lg font-semibold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg scale-105"
                        : "text-gray-600 hover:text-rose-600 hover:bg-rose-50"
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.name}
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "matches" && (
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3 space-y-8">
                {/* Enhanced Stats with user data */}
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-rose-500 to-pink-600 text-white border-0 hover:scale-105 transition-all duration-300 shadow-xl">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-rose-100 text-lg">New Matches</p>
                          <p className="text-4xl font-bold">{userStats.matches}</p>
                          <p className="text-rose-200 text-sm">Live account total</p>
                        </div>
                        <Heart className="h-12 w-12 text-pink-200 animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white border-0 hover:scale-105 transition-all duration-300 shadow-xl">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100 text-lg">Messages</p>
                          <p className="text-4xl font-bold">{userStats.messages}</p>
                          <p className="text-purple-200 text-sm">Live account total</p>
                        </div>
                        <Link href="/messages">
                          <MessageCircle className="h-12 w-12 text-purple-200 animate-bounce cursor-pointer hover:scale-110 transition-transform" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white border-0 hover:scale-105 transition-all duration-300 shadow-xl">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-amber-100 text-lg">Profile Views</p>
                          <p className="text-4xl font-bold">{userStats.profileViews}</p>
                          <p className="text-amber-200 text-sm">Live account total</p>
                        </div>
                        <TrendingUp className="h-12 w-12 text-amber-200 animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Enhanced Featured Profiles */}
                <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-lg">
                  <CardHeader className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-t-lg p-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3 text-3xl">
                          <Sparkles className="h-8 w-8 text-rose-600 animate-spin" />
                          Discover Members
                        </CardTitle>
                        <CardDescription className="text-lg mt-2">
                          Real discoverable profiles from the PrivMeet community
                        </CardDescription>
                      </div>
                      <Badge className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-6 py-3 text-lg">
                        <Crown className="h-5 w-5 mr-2" />
                        VIP Access
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      {isLoadingProfiles && (
                        <div className="md:col-span-2 rounded-xl border border-rose-100 bg-white p-8 text-center text-gray-600">
                          Loading real member previews...
                        </div>
                      )}
                      {!isLoadingProfiles && featuredProfiles.length === 0 && (
                        <div className="md:col-span-2 rounded-xl border border-dashed border-rose-200 bg-white p-8 text-center text-gray-600">
                          Real member previews will appear here after approved, discoverable profiles are created.
                        </div>
                      )}
                      {!isLoadingProfiles && featuredProfiles.map((profile) => (
                        <Card
                          key={profile.id}
                          className="group hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 border-0 bg-gradient-to-b from-white to-rose-50/50 overflow-hidden rounded-2xl"
                        >
                          <div className="relative">
                            {/* Enhanced Profile Image */}
                            <div className="aspect-[4/5] bg-gradient-to-br from-rose-100 to-purple-100 relative overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-br from-rose-200/30 to-purple-200/30"></div>
                              <img
                                src={profile.image || "/placeholder.svg"}
                                alt={profile.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                              {/* Enhanced Status Badges */}
                              <div className="absolute top-4 left-4 flex flex-col gap-2">
                                {profile.verified && (
                                  <Badge className="bg-green-500 text-white border-0 shadow-lg">
                                    <Star className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                {profile.premium && (
                                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-lg">
                                    <Crown className="h-3 w-3 mr-1" />
                                    VIP
                                  </Badge>
                                )}
                                <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0 shadow-lg">
                                  <Diamond className="h-3 w-3 mr-1" />
                                  Elite
                                </Badge>
                              </div>

                              {/* Enhanced Compatibility Badge */}
                              <div className="absolute top-4 right-4">
                                <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full font-bold shadow-lg animate-pulse">
                                  Live Profile
                                </div>
                              </div>

                              {/* Enhanced Online Indicator */}
                              <div className="absolute bottom-4 right-4">
                                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg">
                                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                  <span className="text-white text-sm font-medium">{profile.lastActive}</span>
                                </div>
                              </div>

                              {/* Enhanced Profile Info Overlay */}
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                <h3 className="text-2xl font-bold mb-1">
                                  {profile.name}, {profile.age}
                                </h3>
                                <div className="flex items-center gap-2 text-sm opacity-90 mb-1">
                                  <MapPin className="h-4 w-4" />
                                  {profile.location}
                                </div>
                                <p className="text-sm font-medium text-rose-200 mb-2">{profile.profession}</p>
                                <p className="text-xs text-purple-200">{profile.memberSince}</p>
                              </div>
                            </div>

                            {/* Enhanced Profile Details */}
                            <div className="p-6">
                              {/* Looking For Section */}
                              <div className="mb-4 p-3 bg-gradient-to-r from-rose-50 to-purple-50 rounded-lg">
                                <p className="text-sm font-semibold text-gray-700 mb-1">Looking for:</p>
                                <p className="text-sm text-gray-600 italic">"{profile.lookingFor}"</p>
                              </div>

                              {/* Enhanced Compatibility Breakdown */}
                              <div className="space-y-4 mb-6">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-bold text-gray-800 text-lg">Compatibility Analysis</h4>
                                  <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white text-lg px-3 py-1">
                                    Real
                                  </Badge>
                                </div>

                                {/* Enhanced Matching Criteria Bars */}
                                <div className="space-y-3">
                                  {Object.entries(profile.matchingCriteria as Record<string, number>).map(([criteria, percentage]) => (
                                    <div key={criteria} className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="capitalize font-semibold text-gray-700">{criteria}</span>
                                        <span className="text-gray-800 font-bold">{percentage}%</span>
                                      </div>
                                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                                        <div
                                          className={`h-full rounded-full transition-all duration-1500 shadow-sm ${
                                            percentage >= 90
                                              ? "bg-gradient-to-r from-green-400 to-emerald-500"
                                              : percentage >= 80
                                                ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                                                : "bg-gradient-to-r from-orange-400 to-red-500"
                                          }`}
                                          style={{ width: `${percentage}%` }}
                                        ></div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Enhanced Profile Stats */}
                              <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-green-50 p-3 rounded-lg">
                                  <p className="text-xs text-gray-600 mb-1">Annual Income</p>
                                  <p className="font-bold text-green-600 text-lg">{profile.income}</p>
                                </div>
                                <div className="bg-purple-50 p-3 rounded-lg">
                                  <p className="text-xs text-gray-600 mb-1">Education</p>
                                  <p className="font-bold text-purple-600 text-sm">{profile.education}</p>
                                </div>
                              </div>

                              {/* Enhanced Description */}
                              <p className="text-gray-600 mb-4 leading-relaxed">{profile.description}</p>

                              {/* Enhanced Interests */}
                              <div className="flex flex-wrap gap-2 mb-6">
                                {profile.interests.map((interest: string, idx: number) => (
                                  <Badge
                                    key={idx}
                                    variant="secondary"
                                    className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700 border border-rose-200 hover:bg-rose-200 transition-colors"
                                  >
                                    {interest}
                                  </Badge>
                                ))}
                              </div>

                              {/* Enhanced Action Buttons */}
                              <div className="flex gap-3">
                                <Button
                                  className={`flex-1 h-12 font-semibold transition-all duration-300 ${
                                    likedProfiles.includes(profile.id)
                                      ? "bg-green-500 hover:bg-green-600 shadow-lg"
                                      : "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 shadow-lg hover:shadow-xl"
                                  }`}
                                  onClick={() => handleLike(profile.id)}
                                >
                                  <Heart
                                    className={`h-5 w-5 mr-2 ${likedProfiles.includes(profile.id) ? "fill-current" : ""}`}
                                  />
                                  {likedProfiles.includes(profile.id) ? "Liked!" : "Like"}
                                </Button>
                                <Link href="/messages" className="flex-1">
                                  <Button
                                    variant="outline"
                                    className="w-full h-12 font-semibold hover:bg-purple-50 border-purple-200 hover:border-purple-300 transition-all duration-300 bg-transparent"
                                  >
                                    <MessageCircle className="h-5 w-5 mr-2" />
                                    Message
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Enhanced Sidebar */}
              <div className="space-y-6">
                {/* Enhanced Elite Status */}
                <Card className="border-0 bg-gradient-to-br from-purple-600 to-pink-600 text-white overflow-hidden relative shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 to-pink-600/90"></div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
                  <CardHeader className="relative z-10">
                    <CardTitle className="flex items-center gap-3">
                      <Crown className="h-8 w-8 text-yellow-300 animate-pulse" />
                      <div>
                        <div className="text-xl font-bold">Elite Status</div>
                        <div className="text-purple-200 text-sm">{isPremium ? "Premium Member" : "Free Member"}</div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-purple-100">Current Plan</span>
                        <Badge
                          className={`${isPremium ? "bg-yellow-400 text-purple-900" : "bg-gray-400 text-gray-900"} font-bold px-3 py-1`}
                        >
                          {isPremium ? "PREMIUM" : "FREE"}
                        </Badge>
                      </div>
                      {isPremium && (
                        <div className="flex justify-between items-center">
                          <span className="text-purple-100">Next billing</span>
                          <span className="font-semibold">Jan 15, 2024</span>
                        </div>
                      )}
                      <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                        <div
                          className={`${isPremium ? "bg-yellow-400" : "bg-gray-400"} h-full ${isPremium ? "w-3/4" : "w-1/4"} animate-pulse`}
                        ></div>
                      </div>
                      <Link href={isPremium ? "/subscription" : "/subscription"}>
                        <Button className="w-full bg-white text-purple-600 hover:bg-gray-100 font-semibold h-12">
                          {isPremium ? (
                            <>
                              <Gift className="h-5 w-5 mr-2" />
                              Exclusive Perks
                            </>
                          ) : (
                            <>
                              <Crown className="h-5 w-5 mr-2" />
                              Upgrade Now
                            </>
                          )}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Live Activity */}
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-6 w-6 text-rose-600 animate-pulse" />
                      Live Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-xl border border-dashed border-rose-200 bg-rose-50/50 p-5 text-sm text-gray-600">
                      Real activity will appear here after likes, messages, and profile views are recorded.
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Premium Features */}
                {!isPremium && (
                  <Card className="border-0 bg-gradient-to-br from-amber-50 to-orange-100 border-amber-200 shadow-xl">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-amber-800">
                        <Lock className="h-6 w-6 animate-bounce" />
                        Unlock VIP Features
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { feature: "Private photo galleries", icon: "🔒" },
                          { feature: "Video chat & calls", icon: "📹" },
                          { feature: "Priority matching", icon: "⚡" },
                          { feature: "Exclusive events access", icon: "🎉" },
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-sm">
                            <span className="text-lg">{item.icon}</span>
                            <span className="text-amber-800 font-medium">{item.feature}</span>
                          </div>
                        ))}
                        <Link href="/subscription">
                          <Button className="w-full mt-6 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold h-12 shadow-lg">
                            <Sparkles className="h-5 w-5 mr-2 animate-spin" />
                            Upgrade Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Ad Sidebar */}
        <AdSidebar />
        <Footer />
      </div>
    </ProtectedRoute>
  )
}
