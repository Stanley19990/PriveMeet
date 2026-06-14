"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Crown,
  Shield,
  AlertTriangle,
  Eye,
  Lock,
  UserCheck,
  Phone,
  Heart,
  Star,
  CheckCircle,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"

export default function SafetyPage() {
  const [activeTab, setActiveTab] = useState("features")

  const safetyFeatures = [
    {
      title: "Elite Verification System",
      icon: UserCheck,
      description: "Multi-layered verification ensuring authentic, high-quality members",
      features: [
        "Government-issued ID verification with advanced fraud detection",
        "Income verification through secure financial document review",
        "Professional background checks and LinkedIn verification",
        "Live photo verification using AI facial recognition technology",
        "Continuous monitoring for suspicious activity and fake profiles",
      ],
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Advanced Privacy Controls",
      icon: Eye,
      description: "Military-grade privacy protection for your personal information",
      features: [
        "Incognito Mode for completely anonymous browsing",
        "Industry-specific blocking to avoid colleagues and competitors",
        "Custom visibility settings for photos and personal details",
        "Location masking and approximate distance display",
        "Private photo albums with controlled access permissions",
      ],
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "Secure Communication Hub",
      icon: Lock,
      description: "End-to-end encrypted messaging and calling platform",
      features: [
        "Military-grade end-to-end encryption for all messages",
        "Secure video calls with privacy-first technology",
        "Anonymous phone numbers through our secure relay system",
        "Self-destructing messages with customizable timers",
        "Screenshot detection and prevention technology",
      ],
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "24/7 Elite Monitoring",
      icon: Shield,
      description: "Round-the-clock protection by our dedicated security team",
      features: [
        "AI-powered content moderation scanning all interactions",
        "Real-time threat detection and immediate response protocols",
        "Dedicated security team with law enforcement background",
        "Regular third-party security audits and penetration testing",
        "Instant escalation system for emergency situations",
      ],
      color: "from-rose-500 to-pink-600",
    },
  ]

  const safetyTips = [
    {
      title: "First Date Excellence",
      icon: Heart,
      tips: [
        "Choose upscale, public venues for initial meetings (fine dining, luxury hotels, cultural events)",
        "Inform a trusted friend or family member about your plans, location, and expected return time",
        "Arrange independent transportation - avoid sharing rides initially",
        "Trust your instincts completely - if something feels off, politely excuse yourself",
        "Keep your phone charged and easily accessible throughout the date",
        "Meet during daylight hours or early evening for added security",
      ],
    },
    {
      title: "Digital Safety Mastery",
      icon: Lock,
      tips: [
        "Never share financial information, social security numbers, or banking details",
        "Avoid sending compromising photos or videos that could be misused",
        "Be cautious of requests to move conversations to external platforms",
        "Use PrivMeet's secure messaging system for all initial communications",
        "Verify identity through video calls before meeting in person",
        "Report any suspicious behavior or requests immediately to our security team",
      ],
    },
    {
      title: "Red Flag Recognition",
      icon: AlertTriangle,
      tips: [
        "Immediate requests for money, loans, or financial assistance of any kind",
        "Pressure to move conversations off PrivMeet to less secure platforms",
        "Inconsistent stories about background, profession, or personal details",
        "Aggressive, controlling, or inappropriate behavior in messages",
        "Refusal to video chat or meet in public places",
        "Photos that seem too professional or model-like (potential catfishing)",
      ],
    },
  ]

  const emergencyContacts = [
    {
      title: "Immediate Danger",
      number: "911",
      description: "Call immediately if you're in physical danger",
      color: "from-red-600 to-red-700",
      icon: Phone,
    },
    {
      title: "PrivMeet Security",
      number: "1-800-PRIVMEET",
      description: "24/7 security hotline for platform emergencies",
      color: "from-rose-600 to-purple-600",
      icon: Shield,
    },
    {
      title: "Crisis Support",
      number: "988",
      description: "National crisis and suicide prevention lifeline",
      color: "from-blue-600 to-indigo-600",
      icon: Heart,
    },
  ]

  const handleEmergencyCall = (number: string) => {
    if (number === "911") {
      window.open("tel:911", "_self")
    } else if (number === "988") {
      window.open("tel:988", "_self")
    } else {
      // For PrivMeet security, redirect to contact page
      window.location.href = "/contact"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-rose-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Crown className="h-8 w-8 text-rose-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              PrivMeet
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-700 hover:text-rose-600">
                Sign In
              </Button>
            </Link>
            <Link href="/join">
              <Button className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white shadow-lg">
                Join Safely
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center">
              <Shield className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Your Safety is Our Priority</h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            At PrivMeet, we've built the world's most secure dating platform for elite individuals. Our comprehensive
            safety measures, advanced technology, and dedicated security team ensure your privacy and protection at
            every step of your journey.
          </p>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg">
              <div className="flex gap-2">
                <Button
                  onClick={() => setActiveTab("features")}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                    activeTab === "features"
                      ? "bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-lg"
                      : "bg-transparent text-gray-600 hover:text-rose-600"
                  }`}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Security Features
                </Button>
                <Button
                  onClick={() => setActiveTab("tips")}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                    activeTab === "tips"
                      ? "bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-lg"
                      : "bg-transparent text-gray-600 hover:text-rose-600"
                  }`}
                >
                  <Star className="h-4 w-4 mr-2" />
                  Safety Tips
                </Button>
                <Button
                  onClick={() => setActiveTab("emergency")}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 ${
                    activeTab === "emergency"
                      ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg"
                      : "bg-transparent text-gray-600 hover:text-red-600"
                  }`}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Emergency
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Security Features Tab */}
        {activeTab === "features" && (
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {safetyFeatures.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Card
                  key={idx}
                  className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group"
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{feature.description}</p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {feature.features.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Safety Tips Tab */}
        {activeTab === "tips" && (
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {safetyTips.map((section, idx) => {
              const Icon = section.icon
              return (
                <Card
                  key={idx}
                  className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {section.tips.map((tip, tipIdx) => (
                        <li key={tipIdx} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700 text-sm leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Emergency Tab */}
        {activeTab === "emergency" && (
          <div className="max-w-4xl mx-auto mb-16">
            <div className="text-center mb-12">
              <AlertTriangle className="h-20 w-20 text-red-600 mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Emergency Contacts & Resources</h2>
              <p className="text-lg text-gray-600">
                Your safety is paramount. If you're in immediate danger or need urgent assistance, use these resources.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {emergencyContacts.map((contact, idx) => {
                const Icon = contact.icon
                return (
                  <Card
                    key={idx}
                    className={`border-0 shadow-xl bg-gradient-to-r ${contact.color} text-white hover:shadow-2xl transition-all duration-300 hover:scale-105`}
                  >
                    <CardContent className="p-8 text-center">
                      <Icon className="h-16 w-16 mx-auto mb-4 text-white/80" />
                      <h3 className="text-2xl font-bold mb-2">{contact.title}</h3>
                      <div className="text-3xl font-bold mb-4 tracking-wider">{contact.number}</div>
                      <p className="text-white/90 text-sm">{contact.description}</p>
                      <Button
                        className="mt-4 bg-white/20 hover:bg-white/30 text-white border-white/30"
                        onClick={() => handleEmergencyCall(contact.number)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Emergency Guidelines */}
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                  Emergency Response Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-3">🚨 Immediate Danger</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Call 911 immediately</li>
                      <li>• Move to a safe, public location</li>
                      <li>• Stay on the line with emergency services</li>
                      <li>• Contact trusted friends or family</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-3">⚠️ Suspicious Activity</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Document evidence (screenshots, messages)</li>
                      <li>• Report to PrivMeet security immediately</li>
                      <li>• Block the user on all platforms</li>
                      <li>• Consider involving local authorities</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Reporting Section */}
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white max-w-5xl mx-auto">
          <CardContent className="p-12 text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Shield className="h-20 w-20 text-rose-200" />
              <MessageCircle className="h-16 w-16 text-purple-200" />
            </div>
            <h2 className="text-4xl font-bold mb-6">Report & Get Help Immediately</h2>
            <p className="text-xl text-rose-100 mb-8 max-w-3xl mx-auto">
              Our elite security team responds to all reports within minutes. Help us maintain the safest dating
              environment for our exclusive community.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-white text-rose-600 hover:bg-gray-100 shadow-lg px-8 py-4 text-lg font-semibold"
                >
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Report Safety Issue
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold bg-transparent"
                onClick={() => handleEmergencyCall("911")}
              >
                <Phone className="h-5 w-5 mr-2" />
                Emergency Hotline
              </Button>
            </div>
            <div className="border-t border-white/20 pt-8">
              <p className="text-rose-100 text-lg">
                <strong>24/7 Security Team:</strong> privmeetteam@gmail.com | <strong>Emergency Response:</strong> Under
                5 minutes
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
