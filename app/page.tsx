"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Crown,
  Heart,
  Shield,
  Star,
  Users,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Globe,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [featuredProfiles, setFeaturedProfiles] = useState<any[]>([])
  const [isLoadingProfiles, setIsLoadingProfiles] = useState(true)

  useEffect(() => {
    let mounted = true

    const loadFeaturedProfiles = async () => {
      try {
        const controller = new AbortController()
        const timer = window.setTimeout(() => controller.abort(), 8000)
        const response = await fetch("/api/profiles/featured", { signal: controller.signal }).finally(() =>
          window.clearTimeout(timer),
        )
        if (!response.ok) throw new Error("Failed to load profiles")
        const payload = await response.json()
        if (mounted) setFeaturedProfiles(Array.isArray(payload.profiles) ? payload.profiles : [])
      } catch {
        if (mounted) setFeaturedProfiles([])
      } finally {
        if (mounted) setIsLoadingProfiles(false)
      }
    }

    loadFeaturedProfiles()

    return () => {
      mounted = false
    }
  }, [])

  const previewProfiles: {
    id: string
    name: string
    profession: string
    location: string
    image: string
    verified: boolean
    premium: boolean
    interests: string[]
  }[] = featuredProfiles.map((profile) => ({
    id: profile.id,
    name: profile.firstName || "PrivMeet member",
    age: null,
    profession: profile.profession || "Elite member",
    location: profile.location || "Private location",
    image: profile.photos?.[0] || profile.avatar || "/placeholder-user.jpg",
    verified: profile.isVerified,
    premium: profile.membershipType === "premium",
    interests: profile.interests || [],
  }))

  const testimonials = [
    {
      name: "Victoria Chen",
      profession: "Venture Capitalist",
      content:
        "PrivMeet connected me with my fiancé within 3 months. The quality of members and verification process is unmatched.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "James Morrison",
      profession: "Investment Banker",
      content:
        "Finally, a dating platform that understands the needs of successful professionals. The privacy features are exceptional.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Sophia Rodriguez",
      profession: "Tech Executive",
      content:
        "The concierge service and exclusive events made all the difference. I met incredible people who share my values.",
      rating: 5,
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  const premiumFeatures = [
    {
      icon: Crown,
      title: "Elite Verification",
      description: "Income and identity verification ensures authentic, high-quality connections",
      color: "from-rose-500 to-pink-600",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Military-grade security with incognito mode and industry blocking",
      color: "from-purple-500 to-indigo-600",
    },
    {
      icon: Heart,
      title: "AI Matching",
      description: "Advanced algorithm considering lifestyle, values, and long-term compatibility",
      color: "from-rose-500 to-red-600",
    },
    {
      icon: Sparkles,
      title: "Concierge Service",
      description: "Personal dating assistant and exclusive event invitations",
      color: "from-amber-500 to-orange-600",
    },
  ]

  const stats = [
    { number: "Real", label: "Member Profiles", icon: Users },
    { number: "Private", label: "Discovery Controls", icon: Heart },
    { number: "Official", label: "Support Channel", icon: MessageCircle },
    { number: "Global", label: "Community Vision", icon: Globe },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
                <Crown className="h-8 w-8 text-rose-600" />
                <Badge className="bg-gradient-to-r from-rose-600 to-purple-600 text-white px-4 py-2">
                  Elite Dating Platform
                </Badge>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Where Elite
                <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Hearts{" "}
                </span>
                Connect
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Join the world's most exclusive dating platform for successful professionals, entrepreneurs, and
                high-net-worth individuals seeking meaningful relationships.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/join">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <Crown className="h-5 w-5 mr-2" />
                    Join Elite Community
                  </Button>
                </Link>
                <Link href="/subscription">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 bg-transparent"
                  >
                    <Sparkles className="h-5 w-5 mr-2" />
                    Upgrade to Premium
                  </Button>
                </Link>
              </div>
            </div>

            {/* Featured Profile Preview */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {isLoadingProfiles &&
                  [0, 1, 2, 3].map((idx) => (
                    <Card
                      key={idx}
                      className={`border-0 shadow-xl bg-white/90 backdrop-blur-sm ${
                        idx % 2 === 0 ? "transform rotate-2" : "transform -rotate-2"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="h-32 rounded-lg bg-gray-100 animate-pulse mb-3" />
                        <div className="h-4 rounded bg-gray-100 animate-pulse mb-2" />
                        <div className="h-3 rounded bg-gray-100 animate-pulse" />
                      </CardContent>
                    </Card>
                  ))}
                {!isLoadingProfiles && previewProfiles.slice(0, 4).map((profile, idx) => (
                  <Card
                    key={profile.id}
                    className={`border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 ${
                      idx % 2 === 0 ? "transform rotate-2" : "transform -rotate-2"
                    } hover:rotate-0 hover:scale-105`}
                  >
                    <CardContent className="p-4">
                      <div className="relative mb-3">
                        <img
                          src={profile.image || "/placeholder.svg"}
                          alt={profile.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        {profile.verified && (
                          <Badge className="absolute top-2 right-2 bg-blue-600 text-white text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        {profile.premium && (
                          <Badge className="absolute top-2 left-2 bg-gradient-to-r from-rose-600 to-purple-600 text-white text-xs">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm">{profile.name}</h3>
                      <p className="text-xs text-gray-600 mb-1">{profile.profession}</p>
                      <p className="text-xs text-gray-500">{profile.location}</p>
                    </CardContent>
                  </Card>
                ))}
                {!isLoadingProfiles && previewProfiles.length === 0 && (
                  <Card className="col-span-2 border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                    <CardContent className="p-8 text-center">
                      <Shield className="h-10 w-10 mx-auto mb-4 text-rose-600" />
                      <h3 className="font-bold text-gray-900 mb-2">Real member previews coming online</h3>
                      <p className="text-sm text-gray-600">
                        Public cards appear here only after members create discoverable, authentic profiles.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-rose-100/20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-rose-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Experience Elite Dating
              <span className="bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                {" "}
                Redefined
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our premium features are designed for discerning individuals who value quality, privacy, and meaningful
              connections.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {premiumFeatures.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Card
                  key={idx}
                  className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
                >
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Profiles */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Meet Elite Singles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Connect with verified professionals, entrepreneurs, and successful individuals from around the world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {isLoadingProfiles &&
              [0, 1, 2, 3].map((idx) => (
                <Card key={idx} className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="h-64 rounded-xl bg-gray-100 animate-pulse mb-4" />
                    <div className="h-5 rounded bg-gray-100 animate-pulse mb-3" />
                    <div className="h-4 rounded bg-gray-100 animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            {!isLoadingProfiles && previewProfiles.map((profile) => (
              <Card
                key={profile.id}
                className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
              >
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <img
                      src={profile.image || "/placeholder.svg"}
                      alt={profile.name}
                      className="w-full h-64 object-cover rounded-xl"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      {profile.verified && (
                        <Badge className="bg-blue-600 text-white">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {profile.premium && (
                        <Badge className="bg-gradient-to-r from-rose-600 to-purple-600 text-white">
                          <Crown className="h-3 w-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{profile.name}</h3>
                  <p className="text-gray-600 mb-2">{profile.profession}</p>
                  <p className="text-gray-500 text-sm mb-4">{profile.location}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {profile.interests.slice(0, 2).map((interest, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white">
                    <Heart className="h-4 w-4 mr-2" />
                    Connect
                  </Button>
                </CardContent>
              </Card>
            ))}
            {!isLoadingProfiles && previewProfiles.length === 0 && (
              <Card className="md:col-span-2 lg:col-span-4 border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                <CardContent className="p-10 text-center">
                  <Shield className="h-12 w-12 mx-auto mb-4 text-rose-600" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No public member previews yet</h3>
                  <p className="text-gray-600">
                    Once real members complete public profiles, this section will show authentic previews only.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="text-center">
            <Link href="/browse">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white px-8 py-4 text-lg font-semibold bg-transparent"
              >
                View More Profiles
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our elite members who found their perfect match through PrivMeet.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-2xl text-gray-700 mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-600">{testimonials[currentTestimonial].profession}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentTestimonial
                      ? "bg-gradient-to-r from-rose-600 to-purple-600"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white">
            <CardContent className="p-16 text-center">
              <Crown className="h-20 w-20 mx-auto mb-8 text-rose-200" />
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Find Your Perfect Match?</h2>
              <p className="text-xl text-rose-100 mb-10 max-w-3xl mx-auto">
                Join thousands of elite singles who've found meaningful relationships through our exclusive platform.
                Your perfect match is waiting.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/join">
                  <Button
                    size="lg"
                    className="bg-white text-rose-600 hover:bg-gray-100 shadow-lg px-10 py-4 text-lg font-semibold"
                  >
                    <Crown className="h-5 w-5 mr-2" />
                    Start Your Journey
                  </Button>
                </Link>
                <Link href="/subscription">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold bg-transparent"
                  >
                    <Sparkles className="h-5 w-5 mr-2" />
                    Explore Premium
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
