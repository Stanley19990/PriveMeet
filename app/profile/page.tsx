"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Crown,
  User,
  Mail,
  MapPin,
  Briefcase,
  Camera,
  Save,
  Shield,
  Diamond,
  Star,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react"

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    location: user?.location || "",
    profession: user?.profession || "",
    bio: user?.bio || "",
    interests: user?.interests || ([] as string[]),
  })

  useEffect(() => {
    if (!user) return

    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      location: user.location || "",
      profession: user.profession || "",
      bio: user.bio || "",
      interests: user.interests || [],
    })
  }, [user])

  const handleSave = async () => {
    setIsSaving(true)
    setMessage(null)

    const result = await updateProfile(formData)

    if (result.success) {
      setMessage({ type: "success", text: "Profile updated successfully!" })
      setIsEditing(false)
    } else {
      setMessage({ type: "error", text: result.error || "Failed to update profile" })
    }

    setIsSaving(false)
  }

  const getMembershipIcon = (type: string) => {
    switch (type) {
      case "diamond":
        return <Diamond className="h-5 w-5" />
      case "elite":
        return <Crown className="h-5 w-5" />
      case "premium":
        return <Star className="h-5 w-5" />
      default:
        return <User className="h-5 w-5" />
    }
  }

  const getMembershipColor = (type: string) => {
    switch (type) {
      case "diamond":
        return "from-blue-500 to-purple-600"
      case "elite":
        return "from-yellow-400 to-orange-500"
      case "premium":
        return "from-rose-500 to-pink-600"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  if (!user) return null

  const detailRows = [
    ["Education", user.education],
    ["Languages", user.languages?.join(", ")],
    ["Lifestyle", user.lifestyle?.join(", ")],
    ["Relationship Goals", user.relationshipGoals?.join(", ")],
    ["Favorite Experiences", user.favoriteExperiences?.join(", ")],
    ["Height", user.profileDetails?.height],
    ["Body Type", user.profileDetails?.bodyType],
    ["Smoking", user.profileDetails?.smoking],
    ["Drinking", user.profileDetails?.drinking],
    ["Children", user.profileDetails?.children],
    ["Travel", user.profileDetails?.travelFrequency],
    [
      "Seeking Age",
      user.profileDetails?.seekingAgeMin || user.profileDetails?.seekingAgeMax
        ? `${user.profileDetails?.seekingAgeMin || "?"} - ${user.profileDetails?.seekingAgeMax || "?"}`
        : "",
    ],
    ["Seeking Location", user.profileDetails?.seekingLocation],
    ["Ideal First Date", user.profileDetails?.idealFirstDate],
  ].filter(([, value]) => value)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
                My Profile
              </h1>
              <p className="text-gray-600">Manage your profile information and preferences</p>
            </div>

            {message && (
              <Alert
                className={`mb-6 ${message.type === "success" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
              >
                {message.type === "success" ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                )}
                <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                  {message.text}
                </AlertDescription>
              </Alert>
            )}

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile Overview */}
              <div className="lg:col-span-1">
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <Avatar className="h-32 w-32 mx-auto ring-4 ring-rose-200 ring-offset-4">
                        <AvatarImage
                          src={user.avatar || "/placeholder.svg"}
                          alt={`${user.firstName} ${user.lastName}`}
                        />
                        <AvatarFallback className="bg-gradient-to-r from-rose-400 to-purple-500 text-white font-bold text-3xl">
                          {user.firstName[0]}
                          {user.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-2">
                        <input
                          type="file"
                          id="avatar-upload"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            const files = Array.from(e.target.files || [])
                            if (files.length > 0) {
                              // In a real app, you'd upload these files
                              console.log("Selected files:", files)
                              // For now, just show an alert
                              alert(
                                `Selected ${files.length} photo(s). Upload functionality will be implemented with backend.`,
                              )
                            }
                          }}
                        />
                        <Button
                          size="sm"
                          className="bg-white text-gray-600 hover:bg-gray-50 border shadow-lg"
                          onClick={() => document.getElementById("avatar-upload")?.click()}
                        >
                          <Camera className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
                          {user.firstName} {user.lastName}
                          {user.isVerified && <Shield className="h-6 w-6 text-green-500" />}
                        </h2>
                        <p className="text-gray-600">{user.email}</p>
                      </div>

                      <Badge
                        className={`bg-gradient-to-r ${getMembershipColor(user.membershipType)} text-white px-4 py-2 text-lg`}
                      >
                        {getMembershipIcon(user.membershipType)}
                        <span className="ml-2 capitalize">{user.membershipType} Member</span>
                      </Badge>

                      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-rose-600">{user.stats.matches}</div>
                          <div className="text-xs text-gray-500">Matches</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">{user.stats.messages}</div>
                          <div className="text-xs text-gray-500">Messages</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-amber-600">{user.stats.profileViews}</div>
                          <div className="text-xs text-gray-500">Views</div>
                        </div>
                      </div>

                      <div className="pt-4 border-t text-left space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="h-4 w-4" />
                          {user.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Briefcase className="h-4 w-4" />
                          {user.profession}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <User className="h-4 w-4" />
                          Member since {new Date(user.joinDate).getFullYear()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Details */}
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-2xl font-bold text-gray-800">Profile Information</CardTitle>
                    <Button
                      onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                      disabled={isSaving}
                      className={isEditing ? "bg-green-600 hover:bg-green-700" : "bg-rose-600 hover:bg-rose-700"}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : isEditing ? (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      ) : (
                        "Edit Profile"
                      )}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          disabled={!isEditing}
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10 h-12"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="location"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10 h-12"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="profession">Profession</Label>
                        <div className="relative">
                          <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="profession"
                            value={formData.profession}
                            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10 h-12"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        disabled={!isEditing}
                        className="min-h-[120px]"
                      />
                    </div>

                    <div className="space-y-4 rounded-lg border border-rose-100 bg-rose-50/40 p-5">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Profile Details</h3>
                        <p className="text-sm text-gray-600">Information members and admins use to understand your profile.</p>
                      </div>
                      {detailRows.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-4">
                          {detailRows.map(([label, value]) => (
                            <div key={label} className="rounded-md bg-white p-3 border border-rose-100">
                              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p>
                              <p className="mt-1 text-sm text-gray-800">{String(value)}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600">Complete your profile details from the edit page.</p>
                      )}
                    </div>

                    {user.interests?.length ? (
                      <div className="space-y-3">
                        <Label>Interests</Label>
                        <div className="flex flex-wrap gap-2">
                          {user.interests.map((interest) => (
                            <Badge key={interest} variant="secondary" className="bg-white border border-rose-100">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {user.profileFaqs?.length ? (
                      <div className="space-y-3">
                        <Label>Profile Questions</Label>
                        <div className="space-y-3">
                          {user.profileFaqs.map((faq, index) => (
                            <div key={`${faq.question}-${index}`} className="rounded-md border border-purple-100 bg-white p-4">
                              <p className="font-semibold text-gray-900">{faq.question || `Question ${index + 1}`}</p>
                              <p className="mt-1 text-sm text-gray-700">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Photo Gallery */}
                    <div className="space-y-2">
                      <Label>Photo Gallery</Label>
                      <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3, 4, 5].map((index) => (
                          <div
                            key={index}
                            className="aspect-square bg-gradient-to-br from-rose-100 to-purple-100 rounded-lg border-2 border-dashed border-rose-300 flex items-center justify-center cursor-pointer hover:bg-rose-50 transition-colors"
                            onClick={() => document.getElementById("avatar-upload")?.click()}
                          >
                            {index === 1 ? (
                              <img
                                src={user?.avatar || "/placeholder.svg"}
                                alt="Profile"
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <div className="text-center">
                                <Camera className="h-8 w-8 text-rose-400 mx-auto mb-2" />
                                <p className="text-xs text-rose-600">Add Photo</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500">
                        Upload up to 5 photos. First photo will be your main profile picture.
                      </p>
                    </div>

                    {isEditing && (
                      <div className="flex gap-3 pt-4 border-t">
                        <Button
                          onClick={() => setIsEditing(false)}
                          variant="outline"
                          className="flex-1"
                          disabled={isSaving}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSave}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          disabled={isSaving}
                        >
                          {isSaving ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Membership Card */}
                <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mt-8">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">
                          {user.membershipType === "free" ? "Upgrade Your Experience" : "Premium Member Benefits"}
                        </h3>
                        <p className="text-purple-100 mb-4">
                          {user.membershipType === "free"
                            ? "Unlock exclusive features and connect with more elite members"
                            : "You have access to all premium features and exclusive content"}
                        </p>
                        {user.membershipType === "free" && (
                          <Button className="bg-white text-purple-600 hover:bg-gray-100">
                            <Crown className="h-4 w-4 mr-2" />
                            Upgrade Now
                          </Button>
                        )}
                      </div>
                      <div className="hidden md:block">
                        <Crown className="h-24 w-24 text-yellow-300 opacity-50" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
