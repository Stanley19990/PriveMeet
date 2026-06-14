"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, DollarSign, Users, Clock, Lightbulb, ArrowRight, Star } from "lucide-react"

interface GeoRecommendation {
  id: string
  type: "expand" | "optimize" | "schedule" | "budget"
  priority: "high" | "medium" | "low"
  title: string
  description: string
  location: {
    country: string
    flag: string
    city?: string
  }
  metrics: {
    potentialReach: number
    estimatedCTR: number
    suggestedBudget: number
    confidence: number
  }
  reasoning: string[]
}

export default function SmartGeoRecommendations() {
  const [selectedRec, setSelectedRec] = useState<string | null>(null)

  const recommendations: GeoRecommendation[] = [
    {
      id: "1",
      type: "expand",
      priority: "high",
      title: "Expand to Japan Market",
      description:
        "High-income professionals in Tokyo show strong engagement patterns similar to your top-performing locations.",
      location: {
        country: "Japan",
        flag: "🇯🇵",
        city: "Tokyo",
      },
      metrics: {
        potentialReach: 15600,
        estimatedCTR: 3.2,
        suggestedBudget: 2400,
        confidence: 87,
      },
      reasoning: [
        "Similar income demographics to Switzerland ($450K+ avg)",
        "High luxury brand affinity in target age group",
        "Low competition in premium dating market",
        "Peak hours align with current campaign schedule",
      ],
    },
    {
      id: "2",
      type: "optimize",
      priority: "high",
      title: "Optimize Germany Creative",
      description:
        "Munich shows lower CTR (2.66%) compared to similar markets. Localized creative could improve performance.",
      location: {
        country: "Germany",
        flag: "🇩🇪",
        city: "Munich",
      },
      metrics: {
        potentialReach: 12800,
        estimatedCTR: 3.1,
        suggestedBudget: 1800,
        confidence: 92,
      },
      reasoning: [
        "Current CTR 15% below market average",
        "German users prefer localized content",
        "High-quality user base with strong purchasing power",
        "Competitor analysis shows opportunity gaps",
      ],
    },
    {
      id: "3",
      type: "schedule",
      priority: "medium",
      title: "Adjust Singapore Timing",
      description: "Peak user activity in Singapore occurs 2 hours later than current ad scheduling.",
      location: {
        country: "Singapore",
        flag: "🇸🇬",
      },
      metrics: {
        potentialReach: 7200,
        estimatedCTR: 3.4,
        suggestedBudget: 1200,
        confidence: 78,
      },
      reasoning: [
        "Peak hours: 9-11 PM SGT vs current 7-9 PM",
        "Weekend engagement 40% higher than weekdays",
        "Business district users most active after work",
        "Time zone optimization could increase CTR by 25%",
      ],
    },
    {
      id: "4",
      type: "budget",
      priority: "medium",
      title: "Increase Switzerland Budget",
      description: "Highest CPM market ($18.90) with premium audience. Underutilized potential for luxury positioning.",
      location: {
        country: "Switzerland",
        flag: "🇨🇭",
        city: "Zurich",
      },
      metrics: {
        potentialReach: 8900,
        estimatedCTR: 3.8,
        suggestedBudget: 3200,
        confidence: 95,
      },
      reasoning: [
        "Highest income demographic globally",
        "Premium brand receptivity 3x market average",
        "Low ad saturation in luxury dating segment",
        "Strong conversion rates to paid subscriptions",
      ],
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "expand":
        return <Target className="h-4 w-4" />
      case "optimize":
        return <TrendingUp className="h-4 w-4" />
      case "schedule":
        return <Clock className="h-4 w-4" />
      case "budget":
        return <DollarSign className="h-4 w-4" />
      default:
        return <Lightbulb className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "expand":
        return "text-blue-600 bg-blue-100"
      case "optimize":
        return "text-green-600 bg-green-100"
      case "schedule":
        return "text-purple-600 bg-purple-100"
      case "budget":
        return "text-orange-600 bg-orange-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-600" />
          Smart Geographic Recommendations
        </CardTitle>
        <p className="text-gray-600">AI-powered insights to optimize your location targeting</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <Card
              key={rec.id}
              className={`border-2 cursor-pointer transition-all duration-300 ${
                selectedRec === rec.id
                  ? "border-blue-500 shadow-lg"
                  : "border-gray-200 hover:border-blue-300 hover:shadow-md"
              }`}
              onClick={() => setSelectedRec(selectedRec === rec.id ? null : rec.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getTypeColor(rec.type)}`}>{getTypeIcon(rec.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                        <span className="text-xl">{rec.location.flag}</span>
                        <Badge className={`${getPriorityColor(rec.priority)} text-white text-xs`}>
                          {rec.priority} priority
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {rec.metrics.potentialReach.toLocaleString()} reach
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {rec.metrics.estimatedCTR}% CTR
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />${rec.metrics.suggestedBudget.toLocaleString()} budget
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium">{rec.metrics.confidence}%</span>
                    </div>
                    <p className="text-xs text-gray-500">Confidence</p>
                  </div>
                </div>

                {selectedRec === rec.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-800 mb-2">Why this recommendation?</h5>
                      <ul className="space-y-1">
                        {rec.reasoning.map((reason, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Confidence Score</span>
                        <span className="text-sm text-gray-600">{rec.metrics.confidence}%</span>
                      </div>
                      <Progress value={rec.metrics.confidence} className="h-2" />
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <p className="font-semibold text-blue-600">{rec.metrics.potentialReach.toLocaleString()}</p>
                        <p className="text-blue-500">Potential Reach</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <p className="font-semibold text-green-600">{rec.metrics.estimatedCTR}%</p>
                        <p className="text-green-500">Est. CTR</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <p className="font-semibold text-purple-600">${rec.metrics.suggestedBudget.toLocaleString()}</p>
                        <p className="text-purple-500">Suggested Budget</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          // Handle implementing recommendation
                        }}
                      >
                        Implement Recommendation
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          // Handle getting more details
                        }}
                      >
                        More Details
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-800 mb-1">Pro Tip</h4>
              <p className="text-sm text-yellow-700">
                Implementing high-priority recommendations first can increase overall campaign performance by up to 35%.
                Start with market expansion opportunities for maximum impact.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
