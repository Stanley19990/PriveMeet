"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { AuthService } from "@/lib/auth-service"
import { Heart, MapPin, Briefcase, Filter, Search, Loader2, Crown, Shield, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { SubscriptionPrompt } from "@/components/subscription-prompt"

interface Profile {
  id: string
  name: string
  age: number
  location: string
  profession: string
  income: string
  photos: string[]
  isVerified: boolean
  isPremium: boolean
  bio: string
  interests: string[]
  lookingFor: string[]
  lastActive: string
}

export default function BrowsePage() {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [displayedProfiles, setDisplayedProfiles] = useState<Profile[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMoreProfiles, setHasMoreProfiles] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [professionFilter, setProfessionFilter] = useState("all")
  const [ageRange, setAgeRange] = useState([25, 40])
  const [showSubscriptionPrompt, setShowSubscriptionPrompt] = useState(false)

  const profilesPerPage = 6

  useEffect(() => {
    let cancelled = false

    const loadProfiles = async () => {
      setIsLoading(true)

      try {
        const { session } = await AuthService.getSession()
        if (!session) throw new Error("No active session")

        const response = await fetch("/api/profiles/discover?limit=50", {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        })

        if (!response.ok) throw new Error("Discovery unavailable")

        const payload = await response.json()
        const discoveredProfiles: Profile[] = (payload.profiles || []).map((profile: any) => ({
          id: profile.id,
          name: `${profile.firstName} ${profile.lastName}`.trim(),
          age: 30,
          location: profile.location || "Private",
          profession: profile.profession || "Member",
          income: profile.income || "Verified privately",
          photos: profile.photos?.length ? profile.photos : ["/placeholder.svg?height=400&width=300"],
          isVerified: Boolean(profile.isVerified),
          isPremium: profile.membershipType === "premium",
          bio: profile.bio || "This member is building their profile.",
          interests: profile.interests || [],
          lookingFor: profile.preferences?.lookingFor || [],
          lastActive: "Recently active",
        }))

        const sourceProfiles = discoveredProfiles
        if (!cancelled) {
          setProfiles(sourceProfiles)
          setDisplayedProfiles(sourceProfiles.slice(0, profilesPerPage))
          setHasMoreProfiles(sourceProfiles.length > profilesPerPage)
        }
      } catch (error) {
        if (!cancelled) {
          setProfiles([])
          setDisplayedProfiles([])
          setHasMoreProfiles(false)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadProfiles()

    return () => {
      cancelled = true
    }
  }, [])

  // Filter profiles based on search and filters
  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch =
      profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesLocation =
      locationFilter === "all" || profile.location.toLowerCase().includes(locationFilter.toLowerCase())

    const matchesProfession =
      professionFilter === "all" || profile.profession.toLowerCase().includes(professionFilter.toLowerCase())

    const matchesAge = profile.age >= ageRange[0] && profile.age <= ageRange[1]

    return matchesSearch && matchesLocation && matchesProfession && matchesAge
  })

  const loadMoreProfiles = async () => {
    if (isLoading || !hasMoreProfiles) return

    setIsLoading(true)

    // Simulate loading delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const nextPage = currentPage + 1
    const startIndex = (nextPage - 1) * profilesPerPage
    const endIndex = startIndex + profilesPerPage

    const newProfiles = filteredProfiles.slice(startIndex, endIndex)

    if (newProfiles.length > 0) {
      setDisplayedProfiles((prev) => [...prev, ...newProfiles])
      setCurrentPage(nextPage)

      // Check if there are more profiles to load
      if (endIndex >= filteredProfiles.length) {
        setHasMoreProfiles(false)
      }
    } else {
      setHasMoreProfiles(false)
    }

    setIsLoading(false)
  }

  // Reset pagination when filters change
  useEffect(() => {
    const initialProfiles = filteredProfiles.slice(0, profilesPerPage)
    setDisplayedProfiles(initialProfiles)
    setCurrentPage(1)
    setHasMoreProfiles(filteredProfiles.length > profilesPerPage)
  }, [searchTerm, locationFilter, professionFilter, ageRange])

  const handleProfileClick = (profileId: string) => {
    if (user?.membershipType === "free") {
      setShowSubscriptionPrompt(true)
    } else {
      // Navigate to profile
      window.location.href = `/profile/${profileId}`
    }
  }

  const remainingProfiles = Math.max(0, filteredProfiles.length - displayedProfiles.length)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Discover Elite Connections
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse through our exclusive community of verified professionals and luxury lifestyle enthusiasts
            </p>
          </div>

          {/* Filters */}
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm mb-8">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search profiles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="new york">New York</SelectItem>
                    <SelectItem value="california">California</SelectItem>
                    <SelectItem value="florida">Florida</SelectItem>
                    <SelectItem value="texas">Texas</SelectItem>
                    <SelectItem value="illinois">Illinois</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={professionFilter} onValueChange={setProfessionFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Profession" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Professions</SelectItem>
                    <SelectItem value="banker">Banking & Finance</SelectItem>
                    <SelectItem value="tech">Technology</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                    <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                    <SelectItem value="designer">Design & Creative</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Filter className="h-4 w-4" />
                  More Filters
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Age Range: {ageRange[0]} - {ageRange[1]}
                  </label>
                  <Slider value={ageRange} onValueChange={setAgeRange} max={50} min={18} step={1} className="w-full" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-600">
              Showing {displayedProfiles.length} of {filteredProfiles.length} profiles
            </p>
            {remainingProfiles > 0 && (
              <p className="text-sm text-gray-500">{remainingProfiles} more profiles available</p>
            )}
          </div>

          {/* Profile Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {displayedProfiles.map((profile) => (
              <Card
                key={profile.id}
                className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => handleProfileClick(profile.id)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={profile.photos[0] || "/placeholder.svg"}
                      alt={profile.name}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                      {profile.isVerified && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          <Shield className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {profile.isPremium && (
                        <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                          <Crown className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                        {profile.lastActive}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-800">
                        {profile.name}, {profile.age}
                      </h3>
                      <Button size="sm" variant="ghost" className="text-rose-600 hover:text-rose-700 hover:bg-rose-50">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{profile.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase className="h-4 w-4" />
                        <span className="text-sm">{profile.profession}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-sm">{profile.income}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{profile.bio}</p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {profile.interests.slice(0, 3).map((interest, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {interest}
                        </Badge>
                      ))}
                      {profile.interests.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{profile.interests.length - 3}
                        </Badge>
                      )}
                    </div>

                    {user?.membershipType === "free" && (
                      <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-3 rounded-lg border border-rose-200">
                        <p className="text-xs text-rose-700 font-medium">
                          🔒 Upgrade to Premium to view full profile and connect
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          {hasMoreProfiles && (
            <div className="text-center">
              <Button
                onClick={loadMoreProfiles}
                disabled={isLoading}
                size="lg"
                className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white px-8"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Loading More Profiles...
                  </>
                ) : (
                  <>
                    Load More Profiles
                    {remainingProfiles > 0 && (
                      <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-xs">
                        {remainingProfiles} remaining
                      </span>
                    )}
                  </>
                )}
              </Button>
            </div>
          )}

          {/* No More Profiles Message */}
          {!hasMoreProfiles && displayedProfiles.length > 0 && (
            <div className="text-center py-8">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">You've seen all profiles!</h3>
                <p className="text-gray-600 text-sm mb-4">Try adjusting your filters to discover more connections</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setLocationFilter("all")
                    setProfessionFilter("all")
                    setAgeRange([25, 40])
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          )}

          {/* No Results */}
          {filteredProfiles.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-8 max-w-md mx-auto">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">No profiles found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters to find more matches</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setLocationFilter("all")
                    setProfessionFilter("all")
                    setAgeRange([25, 40])
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        <Footer />

        {/* Subscription Prompt Modal */}
        <SubscriptionPrompt
          isOpen={showSubscriptionPrompt}
          onClose={() => setShowSubscriptionPrompt(false)}
          trigger="profile_view"
          message="Upgrade to Premium to view detailed profiles and connect with elite members"
        />
      </div>
    </ProtectedRoute>
  )
}
