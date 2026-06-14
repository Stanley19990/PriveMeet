"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Target, TrendingUp, Users } from "lucide-react"

export default function MatchingAlgorithm() {
  const algorithmFactors = [
    {
      name: "Lifestyle Compatibility",
      weight: 35,
      description: "Income level, living standards, social preferences",
      icon: Target,
      color: "from-purple-500 to-indigo-600",
    },
    {
      name: "Interest Alignment",
      weight: 25,
      description: "Hobbies, activities, cultural preferences",
      icon: Brain,
      color: "from-rose-500 to-pink-600",
    },
    {
      name: "Geographic Proximity",
      weight: 20,
      description: "Location distance and travel preferences",
      icon: TrendingUp,
      color: "from-emerald-500 to-green-600",
    },
    {
      name: "Relationship Goals",
      weight: 20,
      description: "Long-term compatibility and expectations",
      icon: Users,
      color: "from-amber-500 to-orange-600",
    },
  ]

  return (
    <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Brain className="h-6 w-6 text-indigo-600 animate-pulse" />
          AI Matching Algorithm
        </CardTitle>
        <p className="text-sm text-gray-600">How we calculate your compatibility scores</p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {algorithmFactors.map((factor, idx) => {
            const Icon = factor.icon
            return (
              <div key={idx} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${factor.color}`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{factor.name}</h4>
                      <p className="text-xs text-gray-600">{factor.description}</p>
                    </div>
                  </div>
                  <Badge className={`bg-gradient-to-r ${factor.color} text-white border-0`}>{factor.weight}%</Badge>
                </div>
                <Progress value={factor.weight} className="h-2" />
              </div>
            )
          })}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-pulse"></div>
            <span className="font-semibold text-indigo-800">Your Matching Preferences</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Age Range:</span>
              <span className="ml-2 font-semibold">25-35</span>
            </div>
            <div>
              <span className="text-gray-600">Distance:</span>
              <span className="ml-2 font-semibold">50 miles</span>
            </div>
            <div>
              <span className="text-gray-600">Income:</span>
              <span className="ml-2 font-semibold">$200K+</span>
            </div>
            <div>
              <span className="text-gray-600">Education:</span>
              <span className="ml-2 font-semibold">Graduate+</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
