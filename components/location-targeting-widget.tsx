"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, TrendingUp, Clock } from "lucide-react"

interface UserLocation {
  country: string
  countryCode: string
  flag: string
  city: string
  userCount: number
  onlineNow: number
  avgIncome: string
  peakHours: string
}

export default function LocationTargetingWidget() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const userLocations: UserLocation[] = [
    {
      country: "United States",
      countryCode: "US",
      flag: "🇺🇸",
      city: "New York",
      userCount: 2840,
      onlineNow: 420,
      avgIncome: "$380K",
      peakHours: "7-9 PM EST",
    },
    {
      country: "United Kingdom",
      countryCode: "GB",
      flag: "🇬🇧",
      city: "London",
      userCount: 1920,
      onlineNow: 280,
      avgIncome: "£290K",
      peakHours: "8-10 PM GMT",
    },
    {
      country: "Canada",
      countryCode: "CA",
      flag: "🇨🇦",
      city: "Toronto",
      userCount: 1150,
      onlineNow: 170,
      avgIncome: "C$420K",
      peakHours: "7-9 PM EST",
    },
    {
      country: "Australia",
      countryCode: "AU",
      flag: "🇦🇺",
      city: "Sydney",
      userCount: 890,
      onlineNow: 95,
      avgIncome: "A$450K",
      peakHours: "7-9 PM AEST",
    },
    {
      country: "Switzerland",
      countryCode: "CH",
      flag: "🇨🇭",
      city: "Zurich",
      userCount: 450,
      onlineNow: 85,
      avgIncome: "CHF 520K",
      peakHours: "8-10 PM CET",
    },
  ]

  const getTimeZoneTime = (location: UserLocation) => {
    const timeZones: { [key: string]: string } = {
      US: "America/New_York",
      GB: "Europe/London",
      CA: "America/Toronto",
      AU: "Australia/Sydney",
      CH: "Europe/Zurich",
    }

    try {
      return new Date().toLocaleTimeString("en-US", {
        timeZone: timeZones[location.countryCode],
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    } catch {
      return "N/A"
    }
  }

  const isLocationActive = (location: UserLocation) => {
    // Simple logic to determine if it's peak hours
    const hour = new Date().getHours()
    return hour >= 19 && hour <= 22 // 7-10 PM general peak
  }

  return (
    <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-600" />
          Live Location Insights
        </CardTitle>
        <p className="text-sm text-gray-600">Real-time user activity by location</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {userLocations.map((location) => (
            <div
              key={location.countryCode}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedLocation === location.countryCode
                  ? "border-blue-500 bg-blue-50 shadow-md"
                  : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
              }`}
              onClick={() =>
                setSelectedLocation(selectedLocation === location.countryCode ? null : location.countryCode)
              }
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{location.flag}</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">{location.city}</h4>
                    <p className="text-sm text-gray-600">{location.country}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{getTimeZoneTime(location)}</p>
                  <Badge
                    className={`${
                      isLocationActive(location) ? "bg-green-500 text-white" : "bg-gray-500 text-white"
                    } text-xs`}
                  >
                    {isLocationActive(location) ? "Peak Hours" : "Off Peak"}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">{location.userCount.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Total Users</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <div>
                    <p className="font-medium text-green-600">{location.onlineNow}</p>
                    <p className="text-xs text-gray-600">Online Now</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-600" />
                  <div>
                    <p className="font-medium text-purple-600">{location.avgIncome}</p>
                    <p className="text-xs text-gray-600">Avg Income</p>
                  </div>
                </div>
              </div>

              {selectedLocation === location.countryCode && (
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 mb-1">Peak Activity Hours</p>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-orange-600" />
                        <span className="font-medium text-orange-600">{location.peakHours}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Engagement Rate</p>
                      <span className="font-medium text-green-600">
                        {((location.onlineNow / location.userCount) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Button
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Handle targeting this location
                      }}
                    >
                      Target {location.city} Users
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">💡 Targeting Recommendations</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Target Switzerland for highest-value users (CHF 520K avg income)</li>
            <li>• Schedule campaigns during peak hours for better engagement</li>
            <li>• Focus on English-speaking markets for broader reach</li>
            <li>• Consider time zone differences for global campaigns</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
