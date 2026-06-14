"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, TrendingUp, Users, Eye, MousePointer, DollarSign, Globe } from "lucide-react"

interface LocationPerformance {
  country: string
  countryCode: string
  flag: string
  city?: string
  impressions: number
  clicks: number
  ctr: number
  conversions: number
  revenue: number
  cpm: number
  userCount: number
}

export default function GeoTargetingAnalytics() {
  const [timeRange, setTimeRange] = useState("7d")
  const [selectedMetric, setSelectedMetric] = useState("impressions")

  const locationData: LocationPerformance[] = [
    {
      country: "United States",
      countryCode: "US",
      flag: "🇺🇸",
      city: "New York",
      impressions: 45200,
      clicks: 1240,
      ctr: 2.74,
      conversions: 89,
      revenue: 2680,
      cpm: 12.5,
      userCount: 2840,
    },
    {
      country: "United Kingdom",
      countryCode: "GB",
      flag: "🇬🇧",
      city: "London",
      impressions: 32100,
      clicks: 890,
      ctr: 2.77,
      conversions: 67,
      revenue: 2010,
      cpm: 15.2,
      userCount: 1920,
    },
    {
      country: "Canada",
      countryCode: "CA",
      flag: "🇨🇦",
      city: "Toronto",
      impressions: 18900,
      clicks: 520,
      ctr: 2.75,
      conversions: 41,
      revenue: 1230,
      cpm: 11.8,
      userCount: 1150,
    },
    {
      country: "Australia",
      countryCode: "AU",
      flag: "🇦🇺",
      city: "Sydney",
      impressions: 15600,
      clicks: 430,
      ctr: 2.76,
      conversions: 32,
      revenue: 960,
      cpm: 13.4,
      userCount: 890,
    },
    {
      country: "Germany",
      countryCode: "DE",
      flag: "🇩🇪",
      city: "Munich",
      impressions: 12800,
      clicks: 340,
      ctr: 2.66,
      conversions: 28,
      revenue: 840,
      cpm: 14.1,
      userCount: 720,
    },
    {
      country: "Switzerland",
      countryCode: "CH",
      flag: "🇨🇭",
      city: "Zurich",
      impressions: 8900,
      clicks: 280,
      ctr: 3.15,
      conversions: 25,
      revenue: 750,
      cpm: 18.9,
      userCount: 450,
    },
    {
      country: "Singapore",
      countryCode: "SG",
      flag: "🇸🇬",
      impressions: 7200,
      clicks: 210,
      ctr: 2.92,
      conversions: 19,
      revenue: 570,
      cpm: 16.7,
      userCount: 380,
    },
    {
      country: "UAE",
      countryCode: "AE",
      flag: "🇦🇪",
      city: "Dubai",
      impressions: 6800,
      clicks: 190,
      ctr: 2.79,
      conversions: 16,
      revenue: 480,
      cpm: 17.2,
      userCount: 320,
    },
  ]

  const getMetricValue = (location: LocationPerformance, metric: string) => {
    switch (metric) {
      case "impressions":
        return location.impressions.toLocaleString()
      case "clicks":
        return location.clicks.toLocaleString()
      case "ctr":
        return `${location.ctr}%`
      case "conversions":
        return location.conversions.toLocaleString()
      case "revenue":
        return `$${location.revenue.toLocaleString()}`
      case "cpm":
        return `$${location.cpm}`
      case "users":
        return location.userCount.toLocaleString()
      default:
        return "0"
    }
  }

  const getMetricIcon = (metric: string) => {
    switch (metric) {
      case "impressions":
        return <Eye className="h-4 w-4" />
      case "clicks":
        return <MousePointer className="h-4 w-4" />
      case "ctr":
        return <TrendingUp className="h-4 w-4" />
      case "conversions":
        return <TrendingUp className="h-4 w-4" />
      case "revenue":
        return <DollarSign className="h-4 w-4" />
      case "cpm":
        return <DollarSign className="h-4 w-4" />
      case "users":
        return <Users className="h-4 w-4" />
      default:
        return <Globe className="h-4 w-4" />
    }
  }

  const totalStats = locationData.reduce(
    (acc, location) => ({
      impressions: acc.impressions + location.impressions,
      clicks: acc.clicks + location.clicks,
      conversions: acc.conversions + location.conversions,
      revenue: acc.revenue + location.revenue,
      users: acc.users + location.userCount,
    }),
    { impressions: 0, clicks: 0, conversions: 0, revenue: 0, users: 0 },
  )

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin className="h-6 w-6 text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Geographic Performance</h2>
            <p className="text-gray-600">Location-based advertising analytics</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedMetric} onValueChange={setSelectedMetric}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="impressions">Impressions</SelectItem>
              <SelectItem value="clicks">Clicks</SelectItem>
              <SelectItem value="ctr">CTR</SelectItem>
              <SelectItem value="conversions">Conversions</SelectItem>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="cpm">CPM</SelectItem>
              <SelectItem value="users">Users</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24 Hours</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-5 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Impressions</p>
                <p className="text-2xl font-bold">{totalStats.impressions.toLocaleString()}</p>
              </div>
              <Eye className="h-8 w-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Clicks</p>
                <p className="text-2xl font-bold">{totalStats.clicks.toLocaleString()}</p>
              </div>
              <MousePointer className="h-8 w-8 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-pink-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Conversions</p>
                <p className="text-2xl font-bold">{totalStats.conversions.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Revenue</p>
                <p className="text-2xl font-bold">${totalStats.revenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-amber-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-rose-500 to-red-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-rose-100 text-sm">Active Users</p>
                <p className="text-2xl font-bold">{totalStats.users.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-rose-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location Performance Table */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-600" />
            Performance by Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {locationData.map((location, index) => (
              <div
                key={`${location.countryCode}-${location.city || "country"}`}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{location.flag}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {location.city ? `${location.city}, ${location.country}` : location.country}
                      </h4>
                      <p className="text-sm text-gray-600">{location.userCount.toLocaleString()} active users</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      {getMetricIcon(selectedMetric)}
                      <span className="text-lg font-bold text-gray-900">
                        {getMetricValue(location, selectedMetric)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 capitalize">{selectedMetric}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge
                      className={`${
                        location.ctr > 2.8 ? "bg-green-500" : location.ctr > 2.5 ? "bg-yellow-500" : "bg-red-500"
                      } text-white`}
                    >
                      {location.ctr}% CTR
                    </Badge>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      ${location.cpm} CPM
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Geographic Insights */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-blue-50">
          <CardHeader>
            <CardTitle className="text-lg text-indigo-800">Top Performing Regions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {locationData.slice(0, 3).map((location, index) => (
                <div key={location.countryCode} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{location.flag}</span>
                    <span className="font-medium text-indigo-800">{location.city || location.country}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-indigo-600">${location.revenue.toLocaleString()}</p>
                    <p className="text-xs text-indigo-500">{location.ctr}% CTR</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-green-50">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-800">Optimization Opportunities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <h4 className="font-semibold text-emerald-800 mb-1">🇨🇭 Switzerland</h4>
                <p className="text-sm text-emerald-700">Highest CPM ($18.90) - Premium audience</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-1">🇩🇪 Germany</h4>
                <p className="text-sm text-yellow-700">Lower CTR (2.66%) - Optimize creative</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-1">🇸🇬 Singapore</h4>
                <p className="text-sm text-blue-700">Growing market - Increase budget</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
