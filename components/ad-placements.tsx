"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Crown, Star, ExternalLink } from "lucide-react"

interface AdPlacement {
  position: "header" | "sidebar" | "feed" | "footer"
  ad: {
    id: string
    title: string
    description: string
    imageUrl: string
    targetUrl: string
    advertiser: string
    plan: string
  } | null
}

export default function AdPlacements() {
  const placements: AdPlacement[] = [
    {
      position: "header",
      ad: {
        id: "1",
        title: "Luxury Swiss Watches",
        description: "Timeless elegance for the sophisticated individual",
        imageUrl: "/placeholder.svg?height=100&width=728",
        targetUrl: "https://luxury-watches.com",
        advertiser: "Swiss Time Co.",
        plan: "Elite Showcase",
      },
    },
    {
      position: "sidebar",
      ad: {
        id: "2",
        title: "Premium Fashion",
        description: "Elevate your style",
        imageUrl: "/placeholder.svg?height=250&width=300",
        targetUrl: "https://premium-fashion.com",
        advertiser: "Elite Fashion",
        plan: "Premium Banner",
      },
    },
    {
      position: "feed",
      ad: null,
    },
    {
      position: "footer",
      ad: null,
    },
  ]

  const HeaderAd = ({ ad }: { ad: any }) => {
    if (!ad) return null

    return (
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 text-white">
                <Star className="h-3 w-3 mr-1" />
                Sponsored
              </Badge>
              <span className="text-sm font-medium">{ad.title}</span>
              <span className="text-sm opacity-90">{ad.description}</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-purple-600"
              onClick={() => window.open(ad.targetUrl, "_blank")}
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              Learn More
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const SidebarAd = ({ ad }: { ad: any }) => {
    if (!ad) return null

    return (
      <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm mb-6">
        <CardContent className="p-0">
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-white/20 text-white text-xs">
                <Crown className="h-3 w-3 mr-1" />
                {ad.plan}
              </Badge>
              <span className="text-xs">Sponsored</span>
            </div>
          </div>
          <div className="cursor-pointer" onClick={() => window.open(ad.targetUrl, "_blank")}>
            <img
              src={ad.imageUrl || "/placeholder.svg"}
              alt={ad.title}
              className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-1">{ad.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{ad.description}</p>
              <p className="text-xs text-gray-500">by {ad.advertiser}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const FeedAd = ({ ad }: { ad: any }) => {
    if (!ad) return null

    return (
      <Card className="border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Badge className="bg-purple-600 text-white">
              <Star className="h-3 w-3 mr-1" />
              Sponsored Content
            </Badge>
            <span className="text-xs text-gray-500">Advertisement</span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <img
              src={ad.imageUrl || "/placeholder.svg"}
              alt={ad.title}
              className="w-full h-32 object-cover rounded-lg"
            />
            <div className="md:col-span-2">
              <h3 className="font-bold text-gray-900 mb-2">{ad.title}</h3>
              <p className="text-gray-600 mb-3">{ad.description}</p>
              <Button
                size="sm"
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => window.open(ad.targetUrl, "_blank")}
              >
                Learn More
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {placements.map((placement) => {
        if (placement.position === "header") {
          return <HeaderAd key={placement.position} ad={placement.ad} />
        }

        if (placement.position === "sidebar") {
          return <SidebarAd key={placement.position} ad={placement.ad} />
        }

        if (placement.position === "feed") {
          return <FeedAd key={placement.position} ad={placement.ad} />
        }

        return null
      })}
    </div>
  )
}
