"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Calendar, Target, Brain, Users, Award, ChevronRight } from "lucide-react"

export default function CompatibilityTrends() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("30d")

  const timeframes = [
    { value: "7d", label: "7 Days" },
    { value: "30d", label: "30 Days" },
    { value: "90d", label: "3 Months" },
    { value: "1y", label: "1 Year" },
  ]

  const compatibilityHistory = [
    {
      date: "Dec 2024",
      avgCompatibility: 89,
      totalMatches: 156,
      qualityScore: 94,
      trend: "up",
      improvement: 12,
    },
    {
      date: "Nov 2024",
      avgCompatibility: 85,
      totalMatches: 142,
      qualityScore: 88,
      trend: "up",
      improvement: 8,
    },
    {
      date: "Oct 2024",
      avgCompatibility: 82,
      totalMatches: 128,
      qualityScore: 85,
      trend: "up",
      improvement: 15,
    },
    {
      date: "Sep 2024",
      avgCompatibility: 78,
      totalMatches: 98,
      qualityScore: 79,
      trend: "up",
      improvement: 6,
    },
  ]

  const improvementFactors = [
    {
      factor: "Profile Completeness",
      current: 96,
      previous: 78,
      impact: "High",
      description: "Added professional photos and detailed bio",
      icon: Target,
      color: "from-emerald-500 to-green-600",
    },
    {
      factor: "Preference Refinement",
      current: 92,
      previous: 85,
      impact: "Medium",
      description: "Updated age range and location preferences",
      icon: Brain,
      color: "from-blue-500 to-indigo-600",
    },
    {
      factor: "Activity Level",
      current: 88,
      previous: 65,
      impact: "High",
      description: "Increased daily engagement and responses",
      icon: Users,
      color: "from-purple-500 to-pink-600",
    },
    {
      factor: "Premium Features",
      current: 94,
      previous: 72,
      impact: "Very High",
      description: "Unlocked advanced matching algorithms",
      icon: Award,
      color: "from-amber-500 to-orange-600",
    },
  ]

  const weeklyTrends = [
    { week: "Week 1", compatibility: 76, matches: 12, conversations: 8 },
    { week: "Week 2", compatibility: 81, matches: 18, conversations: 14 },
    { week: "Week 3", compatibility: 85, matches: 24, conversations: 19 },
    { week: "Week 4", compatibility: 89, matches: 28, conversations: 23 },
  ]

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Very High":
        return "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
      case "High":
        return "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
      case "Medium":
        return "bg-gradient-to-r from-yellow-500 to-orange-600 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header with Time Selection */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <TrendingUp className="h-6 w-6 animate-pulse" />
                Compatibility Trends
              </CardTitle>
              <p className="text-indigo-100 mt-1">Track your matching success over time</p>
            </div>
            <div className="flex gap-2">
              {timeframes.map((timeframe) => (
                <Button
                  key={timeframe.value}
                  size="sm"
                  variant={selectedTimeframe === timeframe.value ? "secondary" : "ghost"}
                  onClick={() => setSelectedTimeframe(timeframe.value)}
                  className={
                    selectedTimeframe === timeframe.value
                      ? "bg-white text-indigo-600 hover:bg-gray-100"
                      : "text-white hover:bg-white/20"
                  }
                >
                  {timeframe.label}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Overall Progress Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-emerald-700 font-medium">Average Compatibility</p>
                <p className="text-3xl font-bold text-emerald-800">89%</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-600">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">+12%</span>
              </div>
            </div>
            <Progress value={89} className="h-3 bg-emerald-200" />
            <p className="text-sm text-emerald-600 mt-2">↗ 12% improvement this month</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-blue-700 font-medium">Quality Matches</p>
                <p className="text-3xl font-bold text-blue-800">156</p>
              </div>
              <div className="flex items-center gap-1 text-blue-600">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">+28</span>
              </div>
            </div>
            <Progress value={78} className="h-3 bg-blue-200" />
            <p className="text-sm text-blue-600 mt-2">↗ 28 new matches this month</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-purple-700 font-medium">Success Rate</p>
                <p className="text-3xl font-bold text-purple-800">94%</p>
              </div>
              <div className="flex items-center gap-1 text-purple-600">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">+6%</span>
              </div>
            </div>
            <Progress value={94} className="h-3 bg-purple-200" />
            <p className="text-sm text-purple-600 mt-2">↗ 6% improvement this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Compatibility History */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-indigo-600" />
            Monthly Progress History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {compatibilityHistory.map((month, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-gray-50 to-indigo-50 hover:from-indigo-50 hover:to-purple-50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="font-semibold text-gray-800">{month.date}</p>
                    <p className="text-xs text-gray-600">Month</p>
                  </div>
                  <div className="h-12 w-px bg-gray-300"></div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">Avg Compatibility:</span>
                      <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white">
                        {month.avgCompatibility}%
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">Quality Score:</span>
                      <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                        {month.qualityScore}%
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{month.totalMatches}</p>
                    <p className="text-xs text-gray-600">Total Matches</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {month.trend === "up" ? (
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600" />
                    )}
                    <span className={`font-semibold ${month.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      +{month.improvement}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Improvement Factors Analysis */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-rose-600" />
            What's Driving Your Success
          </CardTitle>
          <p className="text-gray-600">Key factors improving your compatibility scores</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {improvementFactors.map((factor, idx) => {
              const Icon = factor.icon
              const improvement = factor.current - factor.previous
              return (
                <Card key={idx} className="border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${factor.color}`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{factor.factor}</h4>
                          <p className="text-sm text-gray-600">{factor.description}</p>
                        </div>
                      </div>
                      <Badge className={getImpactColor(factor.impact)}>{factor.impact}</Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Current Score</span>
                        <span className="font-bold text-gray-800">{factor.current}%</span>
                      </div>
                      <Progress value={factor.current} className="h-3" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Previous: {factor.previous}%</span>
                        <div className="flex items-center gap-1 text-green-600">
                          <TrendingUp className="h-4 w-4" />
                          <span className="text-sm font-semibold">+{improvement}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Breakdown */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            Weekly Performance Breakdown
          </CardTitle>
          <p className="text-gray-600">Your compatibility journey week by week</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {weeklyTrends.map((week, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{week.week}</h4>
                    <p className="text-sm text-gray-600">Compatibility: {week.compatibility}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="font-bold text-purple-600">{week.matches}</p>
                    <p className="text-xs text-gray-600">Matches</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-pink-600">{week.conversations}</p>
                    <p className="text-xs text-gray-600">Conversations</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-amber-50 to-orange-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-800">
            <Award className="h-5 w-5" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white/60 rounded-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <p className="font-medium text-amber-800">Update your interests</p>
                <p className="text-sm text-amber-700">Adding 2-3 more interests could improve matches by 8-12%</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/60 rounded-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <p className="font-medium text-amber-800">Expand location radius</p>
                <p className="text-sm text-amber-700">Increasing to 75 miles could unlock 23% more quality matches</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/60 rounded-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 animate-pulse"></div>
              <div>
                <p className="font-medium text-amber-800">Be more active</p>
                <p className="text-sm text-amber-700">Daily logins could boost your visibility and matches by 15%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
