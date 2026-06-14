"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  MapPin,
  Upload,
  Target,
  DollarSign,
  Calendar,
  Users,
  NavigationIcon,
  Loader2,
  Sparkles,
  TrendingUp,
  Eye,
} from "lucide-react"

// Same worldwide locations data as in join page
const worldwideLocations = {
  "United States": [
    "New York",
    "Los Angeles",
    "Chicago",
    "Houston",
    "Phoenix",
    "Philadelphia",
    "San Antonio",
    "San Diego",
    "Dallas",
    "San Jose",
    "Austin",
    "Jacksonville",
    "Fort Worth",
    "Columbus",
    "Charlotte",
    "San Francisco",
    "Indianapolis",
    "Seattle",
    "Denver",
    "Washington DC",
    "Boston",
    "El Paso",
    "Nashville",
    "Detroit",
    "Oklahoma City",
    "Portland",
    "Las Vegas",
    "Memphis",
    "Louisville",
    "Baltimore",
    "Milwaukee",
    "Albuquerque",
    "Tucson",
    "Fresno",
    "Sacramento",
    "Kansas City",
    "Mesa",
    "Atlanta",
    "Omaha",
    "Colorado Springs",
    "Raleigh",
    "Miami",
    "Oakland",
    "Minneapolis",
    "Tulsa",
    "Cleveland",
    "Wichita",
    "Arlington",
  ],
  Canada: [
    "Toronto",
    "Montreal",
    "Vancouver",
    "Calgary",
    "Edmonton",
    "Ottawa",
    "Winnipeg",
    "Quebec City",
    "Hamilton",
    "Kitchener",
    "London",
    "Victoria",
    "Halifax",
    "Oshawa",
    "Windsor",
    "Saskatoon",
    "Regina",
    "Sherbrooke",
    "St. John's",
    "Barrie",
    "Kelowna",
    "Abbotsford",
    "Kingston",
    "Sudbury",
    "Saguenay",
    "Trois-Rivières",
    "Guelph",
    "Cambridge",
    "Whitby",
    "Coquitlam",
    "Saanich",
    "Chatham-Kent",
    "Red Deer",
    "Kamloops",
    "Brantford",
    "Cape Breton",
    "Lethbridge",
    "Saint-Jean-sur-Richelieu",
    "Clarington",
    "Pickering",
    "Nanaimo",
    "Thunder Bay",
    "Waterloo",
    "Delta",
    "Chilliwack",
    "North Vancouver",
    "Maple Ridge",
  ],
  "United Kingdom": [
    "London",
    "Birmingham",
    "Manchester",
    "Glasgow",
    "Liverpool",
    "Leeds",
    "Sheffield",
    "Edinburgh",
    "Bristol",
    "Cardiff",
    "Leicester",
    "Coventry",
    "Bradford",
    "Belfast",
    "Nottingham",
    "Kingston upon Hull",
    "Newcastle upon Tyne",
    "Stoke-on-Trent",
    "Southampton",
    "Derby",
    "Portsmouth",
    "Brighton",
    "Plymouth",
    "Northampton",
    "Reading",
    "Luton",
    "Wolverhampton",
    "Bolton",
    "Bournemouth",
    "Norwich",
    "Swindon",
    "Swansea",
    "Southend-on-Sea",
    "Middlesbrough",
    "Peterborough",
    "Cambridge",
    "Doncaster",
    "York",
    "Poole",
    "Gloucester",
    "Burnley",
    "Huddersfield",
    "Telford",
    "Dundee",
    "Blackpool",
    "Aberdeen",
    "Exeter",
  ],
}

export default function AdsPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    targetAudience: "",
    ageRange: "",
    location: "",
    budget: "",
    duration: "",
    adType: "",
    imageUrl: "",
  })
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle location input with auto-suggestions
  const handleLocationChange = (value: string) => {
    setFormData({ ...formData, location: value })

    if (value.length > 2) {
      const suggestions: string[] = []

      // Search through all countries and cities
      Object.entries(worldwideLocations).forEach(([country, cities]) => {
        // Check if country matches
        if (country.toLowerCase().includes(value.toLowerCase())) {
          suggestions.push(country)
        }

        // Check if any city matches
        cities.forEach((city) => {
          if (city.toLowerCase().includes(value.toLowerCase())) {
            suggestions.push(`${city}, ${country}`)
          }
        })
      })

      // Remove duplicates and limit to 10 suggestions
      const uniqueSuggestions = [...new Set(suggestions)].slice(0, 10)
      setLocationSuggestions(uniqueSuggestions)
    } else {
      setLocationSuggestions([])
    }
  }

  // Get user's current location using GPS
  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          try {
            // Use reverse geocoding to get location name
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
            )
            const data = await response.json()
            const locationString = `${data.city || data.locality}, ${data.countryName}`
            setFormData({ ...formData, location: locationString })
            setLocationSuggestions([])
          } catch (error) {
            console.error("Error getting location:", error)
            alert("Unable to detect location. Please enter manually.")
          }
        },
        (error) => {
          console.error("Error getting location:", error)
          alert("Unable to detect location. Please enter manually.")
        },
      )
    } else {
      alert("Geolocation is not supported by this browser.")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate form data
      if (!formData.title || !formData.description || !formData.budget || !formData.duration) {
        alert("Please fill in all required fields")
        return
      }

      // Store ad data in sessionStorage for payment page
      sessionStorage.setItem("adData", JSON.stringify(formData))

      // Redirect to payment page
      window.location.href = "/payment/ads"
    } catch (error) {
      console.error("Error submitting ad:", error)
      alert("Failed to submit advertisement. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">PrivMeet Elite Advertising</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Reach Elite Singles
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Connect with verified high-income professionals through targeted advertising on our premium platform
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">50K+</h3>
                <p className="text-gray-600">Verified Members</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">85%</h3>
                <p className="text-gray-600">Engagement Rate</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">2M+</h3>
                <p className="text-gray-600">Monthly Views</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader className="pb-6">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Target className="h-4 w-4 text-white" />
                  </div>
                  Create Your Advertisement
                </CardTitle>
                <p className="text-gray-600">Design your campaign to reach the right audience</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="title" className="text-base font-medium">
                      Ad Title *
                    </Label>
                    <Input
                      id="title"
                      placeholder="Enter your compelling ad title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      className="mt-2 h-12"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-base font-medium">
                      Description *
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your advertisement and what makes it special"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="adType" className="text-base font-medium">
                        Ad Type *
                      </Label>
                      <Select
                        value={formData.adType}
                        onValueChange={(value) => setFormData({ ...formData, adType: value })}
                      >
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Select ad type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="banner">Banner Ad</SelectItem>
                          <SelectItem value="sponsored">Sponsored Post</SelectItem>
                          <SelectItem value="profile-boost">Profile Boost</SelectItem>
                          <SelectItem value="event-promotion">Event Promotion</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="targetAudience" className="text-base font-medium">
                        Target Audience
                      </Label>
                      <Select
                        value={formData.targetAudience}
                        onValueChange={(value) => setFormData({ ...formData, targetAudience: value })}
                      >
                        <SelectTrigger className="mt-2 h-12">
                          <SelectValue placeholder="Select target audience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          <SelectItem value="premium">Premium Members</SelectItem>
                          <SelectItem value="new-users">New Users</SelectItem>
                          <SelectItem value="active-users">Active Users</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="ageRange" className="text-base font-medium">
                      Age Range
                    </Label>
                    <Select
                      value={formData.ageRange}
                      onValueChange={(value) => setFormData({ ...formData, ageRange: value })}
                    >
                      <SelectTrigger className="mt-2 h-12">
                        <SelectValue placeholder="Select age range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="18-25">18-25</SelectItem>
                        <SelectItem value="26-35">26-35</SelectItem>
                        <SelectItem value="36-45">36-45</SelectItem>
                        <SelectItem value="46-55">46-55</SelectItem>
                        <SelectItem value="55+">55+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location" className="text-base font-medium">
                      Target Location
                    </Label>
                    <div className="relative mt-2">
                      <MapPin className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                      <Input
                        id="location"
                        type="text"
                        placeholder="Start typing city or country..."
                        className="pl-10 pr-12 h-12"
                        value={formData.location}
                        onChange={(e) => handleLocationChange(e.target.value)}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1 h-10 w-10 p-0"
                        onClick={detectLocation}
                        title="Detect my location"
                      >
                        <NavigationIcon className="h-4 w-4" />
                      </Button>
                    </div>

                    {locationSuggestions.length > 0 && (
                      <div className="mt-2 border rounded-md bg-white shadow-sm max-h-40 overflow-y-auto">
                        {locationSuggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            type="button"
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                            onClick={() => {
                              setFormData({ ...formData, location: suggestion })
                              setLocationSuggestions([])
                            }}
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="budget" className="text-base font-medium">
                        Budget ($) *
                      </Label>
                      <div className="relative mt-2">
                        <DollarSign className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                        <Input
                          id="budget"
                          type="number"
                          placeholder="100"
                          className="pl-10 h-12"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="duration" className="text-base font-medium">
                        Duration (days) *
                      </Label>
                      <div className="relative mt-2">
                        <Calendar className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                        <Input
                          id="duration"
                          type="number"
                          placeholder="7"
                          className="pl-10 h-12"
                          value={formData.duration}
                          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="image" className="text-base font-medium">
                      Ad Image
                    </Label>
                    <div className="relative mt-2">
                      <Upload className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
                      <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        className="pl-10 h-12"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            setFormData({ ...formData, imageUrl: file.name })
                          }
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Upload an image for your advertisement (JPG, PNG, GIF)</p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Target className="mr-2 h-4 w-4" />
                        Continue to Payment
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Preview Section */}
            <div className="space-y-6">
              <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                      <Eye className="h-4 w-4 text-white" />
                    </div>
                    Live Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-lg border-2 border-dashed border-gray-200">
                    <h4 className="font-bold text-lg text-gray-900 mb-2">
                      {formData.title || "Your Ad Title Will Appear Here"}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      {formData.description ||
                        "Your ad description will be displayed here. Make it compelling to attract your target audience."}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {formData.targetAudience && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                          <Users className="w-3 h-3 mr-1" />
                          {formData.targetAudience}
                        </Badge>
                      )}
                      {formData.location && (
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          <MapPin className="w-3 h-3 mr-1" />
                          {formData.location}
                        </Badge>
                      )}
                      {formData.ageRange && (
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                          {formData.ageRange} years
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Info */}
              <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Why Advertise with PrivMeet Elite?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>Reach verified high-income professionals</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>Advanced targeting options</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>Real-time analytics and reporting</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span>24/7 campaign optimization</span>
                    </li>
                  </ul>
                  {formData.budget && (
                    <div className="mt-6 p-4 bg-white/20 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Campaign Budget:</span>
                        <span className="text-2xl font-bold">${formData.budget}</span>
                      </div>
                      {formData.duration && (
                        <p className="text-sm opacity-90 mt-2">Running for {formData.duration} days</p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
