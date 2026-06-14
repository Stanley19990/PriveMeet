"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Crown,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  MessageCircle,
  Shield,
  Star,
  CheckCircle,
  Gift,
  Calendar,
  Eye,
  Lock,
  ArrowLeft,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { AuthService } from "@/lib/auth-service"

type DisplayProfile = {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar?: string
  membershipType: string
  isVerified: boolean
  isAdmin: boolean
  joinDate: string
  location: string
  profession: string
  income?: string
  bio: string
  interests: string[]
  education: string
  age: number
  photos: string[]
  stats: { profileViews: number; matches: number; messages: number }
  preferences: { ageRange: [number, number]; location: string; lookingFor: string[] }
  lastActive: string
  compatibility: number
}

export default function ProfileViewPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [profile, setProfile] = useState<DisplayProfile | null>(null)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const profileId = params.id as string

  useEffect(() => {
    let cancelled = false

    const loadProfile = async () => {
      try {
        const { session } = await AuthService.getSession()
        if (!session) throw new Error("No active session")

        const response = await fetch(`/api/profiles/${profileId}`, {
          headers: { Authorization: `Bearer ${session.access_token}` },
        })

        if (!response.ok) throw new Error("Profile unavailable")
        const payload = await response.json()
        const apiProfile = payload.profile
        const dateOfBirth = apiProfile.dateOfBirth ? new Date(apiProfile.dateOfBirth) : null
        const age = dateOfBirth
          ? Math.max(18, new Date().getFullYear() - dateOfBirth.getFullYear())
          : Number(apiProfile.profileDetails?.age || 30)

        if (!cancelled) {
          setProfile({
            id: apiProfile.id,
            firstName: apiProfile.firstName,
            lastName: apiProfile.lastName,
            email: apiProfile.email,
            avatar: apiProfile.avatar,
            membershipType: apiProfile.membershipType,
            isVerified: apiProfile.isVerified,
            isAdmin: apiProfile.isAdmin,
            joinDate: apiProfile.joinDate,
            location: apiProfile.location,
            profession: apiProfile.profession,
            income: apiProfile.income,
            bio: apiProfile.bio || "This member is still completing their profile.",
            interests: apiProfile.interests || [],
            education: apiProfile.education || apiProfile.profileDetails?.education || "Private",
            age,
            photos: apiProfile.photos?.length ? apiProfile.photos : [apiProfile.avatar || "/placeholder.svg?height=400&width=300"],
            stats: apiProfile.stats || { profileViews: 0, matches: 0, messages: 0 },
            preferences: {
              ageRange: apiProfile.preferences?.ageRange || [
                apiProfile.profileDetails?.seekingAgeMin || 25,
                apiProfile.profileDetails?.seekingAgeMax || 40,
              ],
              location: apiProfile.preferences?.location || apiProfile.profileDetails?.seekingLocation || "Private",
              lookingFor: apiProfile.relationshipGoals?.length
                ? apiProfile.relationshipGoals
                : apiProfile.preferences?.lookingFor || [],
            },
            lastActive: "Recently active",
            compatibility: 90,
          })
        }
      } catch {
        if (!cancelled) router.push("/browse")
      }
    }

    loadProfile()
    return () => {
      cancelled = true
    }
  }, [profileId, router])

  const handleMessageClick = () => {
    if (user?.membershipType !== "premium") {
      setShowSubscriptionPrompt(true)
      return
    }
    // Navigate to messages
    router.push("/messages")
  }

  const handleLikeClick = () => {
    if (user?.membershipType !== "premium") {
      setShowSubscriptionPrompt(true)
      return
    }
    setIsLiked(!isLiked)
  }

  const handleGiftClick = () => {
    if (user?.membershipType !== "premium") {
      setShowSubscriptionPrompt(true)
      return
    }
    router.push("/gifts")
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Profile Not Found</h1>
            <p className="text-gray-600 mb-6">The profile you're looking for doesn't exist.</p>
            <Link href="/browse">
              <Button className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                Back to Browse
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Photos */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg overflow-hidden">
              <div className="relative">
                {/* Main Photo */}
                <div className="aspect-[4/5] bg-gradient-to-br from-rose-100 to-purple-100 relative overflow-hidden">
                  <img
                    src={profile.photos[currentPhotoIndex] || profile.avatar}
                    alt={`${profile.firstName} ${profile.lastName}`}
                    className="w-full h-full object-cover"
                  />

                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {profile.isVerified && (
                      <Badge className="bg-green-500 text-white shadow-lg">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {profile.membershipType === "premium" && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg">
                        <Crown className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>

                  {/* Compatibility Score */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-600 text-white shadow-lg">
                      <Star className="h-3 w-3 mr-1" />
                      {profile.compatibility}% Match
                    </Badge>
                  </div>

                  {/* Online Status */}
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-green-600 text-white shadow-lg">{profile.lastActive}</Badge>
                  </div>

                  {/* Photo Navigation */}
                  {profile.photos.length > 1 && (
                    <div className="absolute bottom-4 right-4 flex gap-1">
                      {profile.photos.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentPhotoIndex(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentPhotoIndex ? "bg-white" : "bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Photo Thumbnails */}
                {profile.photos.length > 1 && (
                  <div className="p-4 grid grid-cols-4 gap-2">
                    {profile.photos.map((photo, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPhotoIndex(index)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentPhotoIndex ? "border-rose-500" : "border-gray-200"
                        }`}
                      >
                        <img
                          src={photo || "/placeholder.svg"}
                          alt={`Photo ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <Button
                onClick={handleLikeClick}
                className={`w-full h-12 font-semibold transition-all duration-300 ${
                  isLiked
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700"
                } shadow-lg hover:shadow-xl`}
              >
                <Heart className={`h-5 w-5 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {isLiked ? "Liked!" : "Like Profile"}
              </Button>

              <Button
                onClick={handleMessageClick}
                variant="outline"
                className="w-full h-12 font-semibold border-purple-200 hover:border-purple-300 hover:bg-purple-50 bg-white/90"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Send Message
              </Button>

              <Button
                onClick={handleGiftClick}
                variant="outline"
                className="w-full h-12 font-semibold border-amber-200 hover:border-amber-300 hover:bg-amber-50 bg-white/90"
              >
                <Gift className="h-5 w-5 mr-2" />
                Send Gift
              </Button>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                      {profile.firstName} {profile.lastName}, {profile.age}
                      {profile.isVerified && <Shield className="h-6 w-6 text-green-500" />}
                    </CardTitle>
                    <p className="text-gray-600 text-lg mt-1">{profile.profession}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={`${
                        profile.membershipType === "premium"
                          ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                          : "bg-gray-400"
                      } text-white px-4 py-2 text-lg`}
                    >
                      {profile.membershipType === "premium" ? (
                        <>
                          <Crown className="h-4 w-4 mr-1" />
                          Premium
                        </>
                      ) : (
                        "Free Member"
                      )}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Location & Education */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="h-5 w-5 text-rose-600" />
                    <span className="font-medium">{profile.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <GraduationCap className="h-5 w-5 text-purple-600" />
                    <span className="font-medium">{profile.education}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">{profile.profession}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Member since {new Date(profile.joinDate).getFullYear()}</span>
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">About</h3>
                  <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                </div>

                {/* Interests */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-gradient-to-r from-rose-100 to-purple-100 text-rose-700 border border-rose-200 hover:bg-rose-200 transition-colors"
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-800">Profile Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-rose-600 mb-1">
                      <Eye className="h-6 w-6 inline mr-2" />
                      {profile.stats.profileViews}
                    </div>
                    <div className="text-sm text-gray-500">Profile Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      <Heart className="h-6 w-6 inline mr-2" />
                      {profile.stats.matches}
                    </div>
                    <div className="text-sm text-gray-500">Matches</div>
                  </div>
                  <div className="text-3xl font-bold text-amber-600 mb-1">
                    <MessageCircle className="h-6 w-6 inline mr-2" />
                    {profile.stats.messages}
                  </div>
                  <div className="text-sm text-gray-500">Messages</div>
                </div>
              </CardContent>
            </Card>

            {/* Looking For */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-800">Looking For</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Age Range:</span>
                    <span className="ml-2 text-gray-800">
                      {profile.preferences.ageRange[0]} - {profile.preferences.ageRange[1]} years
                    </span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Location:</span>
                    <span className="ml-2 text-gray-800">{profile.preferences.location}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Interests:</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {profile.preferences.lookingFor.map((item, idx) => (
                        <Badge key={idx} variant="outline" className="bg-white">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Subscription Prompt Modal */}
      {showSubscriptionPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="mr-2 h-5 w-5 text-rose-600" />
                Premium Feature
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Crown className="h-4 w-4" />
                <AlertDescription>
                  This feature requires a premium subscription. Upgrade now to unlock unlimited messaging, likes, and
                  gifts.
                </AlertDescription>
              </Alert>

              <div className="flex gap-3">
                <Button onClick={() => setShowSubscriptionPrompt(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
                <Link href="/subscription" className="flex-1">
                  <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                    <Crown className="h-4 w-4 mr-2" />
                    Upgrade Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  )
}
