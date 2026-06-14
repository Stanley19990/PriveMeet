"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Trophy,
  Crown,
  Star,
  Target,
  Flame,
  Heart,
  MessageCircle,
  Users,
  Award,
  Zap,
  Diamond,
  Medal,
  TrendingUp,
  Gift,
  Sparkles,
} from "lucide-react"

export default function GamificationSystem() {
  const [selectedCategory, setSelectedCategory] = useState("overall")

  const userStats = {
    currentRank: 3,
    totalPoints: 12450,
    nextRankPoints: 15000,
    level: 28,
    nextLevelXP: 2850,
    currentLevelXP: 2340,
    streak: 15,
    achievements: 24,
  }

  const categories = [
    { id: "overall", name: "Overall", icon: Trophy },
    { id: "compatibility", name: "Compatibility", icon: Target },
    { id: "engagement", name: "Engagement", icon: Heart },
    { id: "social", name: "Social", icon: Users },
  ]

  const leaderboard = [
    {
      rank: 1,
      name: "Alexander M.",
      avatar: "/placeholder.svg?height=40&width=40",
      points: 18750,
      level: 35,
      badge: "Diamond Elite",
      streak: 42,
      achievements: 38,
      trend: "up",
      location: "NYC",
    },
    {
      rank: 2,
      name: "Victoria S.",
      avatar: "/placeholder.svg?height=40&width=40",
      points: 16200,
      level: 32,
      badge: "Platinum Pro",
      streak: 28,
      achievements: 31,
      trend: "up",
      location: "LA",
    },
    {
      rank: 3,
      name: "You",
      avatar: "/placeholder.svg?height=40&width=40",
      points: 12450,
      level: 28,
      badge: "Gold Master",
      streak: 15,
      achievements: 24,
      trend: "up",
      location: "Miami",
      isCurrentUser: true,
    },
    {
      rank: 4,
      name: "Isabella R.",
      avatar: "/placeholder.svg?height=40&width=40",
      points: 11800,
      level: 26,
      badge: "Gold Elite",
      streak: 22,
      achievements: 19,
      trend: "down",
      location: "Chicago",
    },
    {
      rank: 5,
      name: "Marcus K.",
      avatar: "/placeholder.svg?height=40&width=40",
      points: 10950,
      level: 25,
      badge: "Silver Pro",
      streak: 8,
      achievements: 17,
      trend: "up",
      location: "Boston",
    },
  ]

  const achievements = [
    {
      id: 1,
      name: "First Connection",
      description: "Made your first match",
      icon: Heart,
      rarity: "Common",
      points: 100,
      unlocked: true,
      unlockedDate: "Dec 1, 2024",
      progress: 100,
    },
    {
      id: 2,
      name: "Conversation Starter",
      description: "Started 10 conversations",
      icon: MessageCircle,
      rarity: "Common",
      points: 250,
      unlocked: true,
      unlockedDate: "Dec 5, 2024",
      progress: 100,
    },
    {
      id: 3,
      name: "Compatibility Master",
      description: "Achieved 90%+ compatibility with 5 matches",
      icon: Target,
      rarity: "Rare",
      points: 500,
      unlocked: true,
      unlockedDate: "Dec 12, 2024",
      progress: 100,
    },
    {
      id: 4,
      name: "Social Butterfly",
      description: "Liked 100 profiles",
      icon: Users,
      rarity: "Uncommon",
      points: 300,
      unlocked: true,
      unlockedDate: "Dec 8, 2024",
      progress: 100,
    },
    {
      id: 5,
      name: "Hot Streak",
      description: "Maintain a 30-day login streak",
      icon: Flame,
      rarity: "Epic",
      points: 1000,
      unlocked: false,
      progress: 50,
      requirement: "15/30 days",
    },
    {
      id: 6,
      name: "Elite Connector",
      description: "Match with 3 Diamond-tier members",
      icon: Diamond,
      rarity: "Legendary",
      points: 2000,
      unlocked: false,
      progress: 33,
      requirement: "1/3 matches",
    },
    {
      id: 7,
      name: "Platinum Charmer",
      description: "Receive 50 likes in one week",
      icon: Star,
      rarity: "Epic",
      points: 750,
      unlocked: false,
      progress: 72,
      requirement: "36/50 likes",
    },
    {
      id: 8,
      name: "VIP Exclusive",
      description: "Attend 5 exclusive events",
      icon: Crown,
      rarity: "Legendary",
      points: 1500,
      unlocked: false,
      progress: 20,
      requirement: "1/5 events",
    },
  ]

  const weeklyChallenge = {
    name: "Compatibility Champion",
    description: "Achieve 85%+ compatibility with 10 new matches",
    progress: 7,
    target: 10,
    reward: 500,
    timeLeft: "3 days",
    difficulty: "Medium",
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "from-gray-400 to-gray-600"
      case "Uncommon":
        return "from-green-400 to-green-600"
      case "Rare":
        return "from-blue-400 to-blue-600"
      case "Epic":
        return "from-purple-400 to-purple-600"
      case "Legendary":
        return "from-yellow-400 to-orange-600"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { icon: Crown, color: "from-yellow-400 to-orange-500", text: "Champion" }
    if (rank <= 3) return { icon: Medal, color: "from-amber-400 to-yellow-500", text: "Elite" }
    if (rank <= 10) return { icon: Award, color: "from-purple-400 to-pink-500", text: "Pro" }
    return { icon: Star, color: "from-blue-400 to-indigo-500", text: "Rising" }
  }

  return (
    <div className="space-y-6">
      {/* User Stats Overview */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 to-pink-600/90"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <CardHeader className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Trophy className="h-6 w-6 text-yellow-300 animate-pulse" />
                Your Elite Status
              </CardTitle>
              <p className="text-purple-100 mt-1">
                Level {userStats.level} • Rank #{userStats.currentRank}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{userStats.totalPoints.toLocaleString()}</div>
              <div className="text-purple-100 text-sm">Total Points</div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Flame className="h-4 w-4 text-orange-300" />
                <span className="text-2xl font-bold">{userStats.streak}</span>
              </div>
              <p className="text-purple-100 text-sm">Day Streak</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Award className="h-4 w-4 text-yellow-300" />
                <span className="text-2xl font-bold">{userStats.achievements}</span>
              </div>
              <p className="text-purple-100 text-sm">Achievements</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Zap className="h-4 w-4 text-blue-300" />
                <span className="text-2xl font-bold">{userStats.currentLevelXP}</span>
              </div>
              <p className="text-purple-100 text-sm">Level XP</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="h-4 w-4 text-green-300" />
                <span className="text-2xl font-bold">+12%</span>
              </div>
              <p className="text-purple-100 text-sm">This Week</p>
            </div>
          </div>

          {/* Progress to Next Level */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Level {userStats.level}</span>
              <span>Level {userStats.level + 1}</span>
            </div>
            <Progress value={(userStats.currentLevelXP / userStats.nextLevelXP) * 100} className="h-3 bg-white/20" />
            <p className="text-center text-purple-100 text-sm mt-2">
              {userStats.nextLevelXP - userStats.currentLevelXP} XP to next level
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Challenge */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-emerald-50 to-green-100">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-emerald-800">
                <Target className="h-5 w-5 animate-pulse" />
                Weekly Challenge
              </CardTitle>
              <p className="text-emerald-600">{weeklyChallenge.name}</p>
            </div>
            <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white">
              {weeklyChallenge.difficulty}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-emerald-700 mb-4">{weeklyChallenge.description}</p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-emerald-600">Progress</span>
              <span className="font-semibold text-emerald-800">
                {weeklyChallenge.progress}/{weeklyChallenge.target}
              </span>
            </div>
            <Progress value={(weeklyChallenge.progress / weeklyChallenge.target) * 100} className="h-3" />
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Gift className="h-4 w-4 text-emerald-600" />
                <span className="text-sm text-emerald-700">Reward: {weeklyChallenge.reward} points</span>
              </div>
              <span className="text-sm text-emerald-600">{weeklyChallenge.timeLeft} left</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-600" />
              Elite Leaderboard
            </CardTitle>
            <div className="flex gap-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Button
                    key={category.id}
                    size="sm"
                    variant={selectedCategory === category.id ? "default" : "ghost"}
                    onClick={() => setSelectedCategory(category.id)}
                    className={selectedCategory === category.id ? "bg-purple-600 hover:bg-purple-700" : ""}
                  >
                    <Icon className="h-4 w-4 mr-1" />
                    {category.name}
                  </Button>
                )
              })}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {leaderboard.map((user, idx) => {
              const rankBadge = getRankBadge(user.rank)
              const RankIcon = rankBadge.icon
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 ${
                    user.isCurrentUser
                      ? "bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 shadow-lg"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-r ${rankBadge.color} flex items-center justify-center text-white font-bold text-lg`}
                      >
                        {user.rank}
                      </div>
                      <div className="absolute -top-1 -right-1">
                        <RankIcon className="h-5 w-5 text-yellow-500" />
                      </div>
                    </div>

                    <Avatar className="h-12 w-12 ring-2 ring-purple-200">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-r from-purple-400 to-pink-500 text-white">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className={`font-semibold ${user.isCurrentUser ? "text-purple-800" : "text-gray-800"}`}>
                          {user.name}
                        </h4>
                        {user.isCurrentUser && (
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xs">You</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span>{user.location}</span>
                        <span>•</span>
                        <span>Level {user.level}</span>
                        <span>•</span>
                        <Badge variant="secondary" className="text-xs">
                          {user.badge}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="font-bold text-gray-800">{user.points.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">points</div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="font-semibold">{user.streak}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4 text-yellow-500" />
                        <span className="font-semibold">{user.achievements}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {user.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Gallery */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-600" />
            Achievement Gallery
          </CardTitle>
          <p className="text-gray-600">Unlock exclusive badges and earn points</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon
              const rarityGradient = getRarityColor(achievement.rarity)
              return (
                <Card
                  key={achievement.id}
                  className={`border-2 transition-all duration-300 hover:scale-105 ${
                    achievement.unlocked
                      ? "border-purple-200 bg-gradient-to-br from-white to-purple-50"
                      : "border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 opacity-75"
                  }`}
                >
                  <CardContent className="p-4 text-center">
                    <div className="relative mb-3">
                      <div
                        className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${rarityGradient} flex items-center justify-center ${
                          achievement.unlocked ? "" : "grayscale"
                        }`}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      {achievement.unlocked && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <Star className="h-3 w-3 text-white fill-current" />
                        </div>
                      )}
                    </div>

                    <h4 className={`font-semibold mb-1 ${achievement.unlocked ? "text-gray-800" : "text-gray-500"}`}>
                      {achievement.name}
                    </h4>
                    <p className={`text-xs mb-2 ${achievement.unlocked ? "text-gray-600" : "text-gray-400"}`}>
                      {achievement.description}
                    </p>

                    <Badge className={`bg-gradient-to-r ${rarityGradient} text-white text-xs mb-2`}>
                      {achievement.rarity}
                    </Badge>

                    {achievement.unlocked ? (
                      <div>
                        <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                          <Sparkles className="h-3 w-3" />
                          <span className="text-xs font-semibold">+{achievement.points} pts</span>
                        </div>
                        <p className="text-xs text-gray-500">{achievement.unlockedDate}</p>
                      </div>
                    ) : (
                      <div>
                        <Progress value={achievement.progress} className="h-2 mb-2" />
                        <p className="text-xs text-gray-500">{achievement.requirement}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
