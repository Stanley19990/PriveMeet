"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, ExternalLink, Crown, Star } from "lucide-react"

interface Ad {
  id: string
  title: string
  description: string
  imageUrl: string
  targetUrl: string
  advertiser: string
  category: string
  plan: string
  isActive: boolean
}

export default function AdSidebar() {
  const [currentAd, setCurrentAd] = useState<Ad | null>(null)
  const [isVisible, setIsVisible] = useState(true)

  // Sample ads data - in real app this would come from API
  const ads: Ad[] = [
    {
      id: "1",
      title: "Luxury Swiss Watches",
      description: "Discover timeless elegance with our exclusive collection of Swiss timepieces.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      targetUrl: "https://luxury-watches.com",
      advertiser: "Luxury Watches Co.",
      category: "Luxury Services",
      plan: "Elite Showcase",
      isActive: true,
    },
    {
      id: "2",
      title: "Premium Fashion Collection",
      description: "Elevate your style with our curated selection of designer fashion.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      targetUrl: "https://premium-fashion.com",
      advertiser: "Premium Fashion Brand",
      category: "Fashion & Beauty",
      plan: "Premium Banner",
      isActive: true,
    },
    {
      id: "3",
      title: "Elite Travel Experiences",
      description: "Exclusive destinations and luxury travel packages for discerning travelers.",
      imageUrl: "/placeholder.svg?height=200&width=300",
      targetUrl: "https://elite-travel.com",
      advertiser: "Elite Travel Agency",
      category: "Travel & Hospitality",
      plan: "Basic Spotlight",
      isActive: true,
    },
  ]

  useEffect(() => {
    // Rotate ads every 30 seconds
    const activeAds = ads.filter((ad) => ad.isActive)
    if (activeAds.length > 0) {
      let currentIndex = 0
      setCurrentAd(activeAds[0])

      const interval = setInterval(() => {
        currentIndex = (currentIndex + 1) % activeAds.length
        setCurrentAd(activeAds[currentIndex])
      }, 30000)

      return () => clearInterval(interval)
    }
  }, [])

  if (!currentAd || !isVisible) {
    return null
  }

  const handleAdClick = () => {
    // Track ad click analytics here
    window.open(currentAd.targetUrl, "_blank", "noopener,noreferrer")
  }

  const handleClose = () => {
    setIsVisible(false)
    // Set a timeout to show ads again after 5 minutes
    setTimeout(() => setIsVisible(true), 300000)
  }

  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 w-80">
      <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-lg overflow-hidden">
        {/* Ad Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-semibold">Sponsored</span>
              <Badge className="bg-white/20 text-white text-xs">{currentAd.plan}</Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-white hover:bg-white/20 h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Ad Content */}
        <CardContent className="p-0">
          <div className="cursor-pointer" onClick={handleAdClick}>
            {/* Ad Image */}
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
              <img
                src={currentAd.imageUrl || "/placeholder.svg"}
                alt={currentAd.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

              {/* Premium Badge */}
              <div className="absolute top-3 left-3">
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                  <Crown className="h-3 w-3 mr-1" />
                  Premium
                </Badge>
              </div>
            </div>

            {/* Ad Details */}
            <div className="p-4">
              <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{currentAd.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{currentAd.description}</p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">by {currentAd.advertiser}</p>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {currentAd.category}
                  </Badge>
                </div>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Visit
                </Button>
              </div>
            </div>
          </div>
        </CardContent>

        {/* Ad Footer */}
        <div className="bg-gray-50 px-4 py-2 border-t">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Ad • PrivMeet</span>
            <button className="hover:text-gray-700 underline">Why this ad?</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
