"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Crown,
  Search,
  MessageCircle,
  Shield,
  CreditCard,
  Users,
  ChevronDown,
  ChevronRight,
  Heart,
  Star,
  Zap,
} from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const categories = [
    {
      title: "Getting Started",
      icon: Users,
      color: "from-rose-500 to-pink-600",
      articles: 12,
      description: "Learn the basics of PrivMeet",
    },
    {
      title: "Premium Features",
      icon: Crown,
      color: "from-purple-500 to-indigo-600",
      articles: 8,
      description: "Unlock exclusive benefits",
    },
    {
      title: "Privacy & Safety",
      icon: Shield,
      color: "from-emerald-500 to-teal-600",
      articles: 15,
      description: "Stay secure and protected",
    },
    {
      title: "Matching & Dating",
      icon: Heart,
      color: "from-rose-500 to-red-600",
      articles: 10,
      description: "Find your perfect match",
    },
    {
      title: "Account & Billing",
      icon: CreditCard,
      color: "from-blue-500 to-cyan-600",
      articles: 6,
      description: "Manage your subscription",
    },
    {
      title: "Advanced Features",
      icon: Zap,
      color: "from-orange-500 to-yellow-600",
      articles: 9,
      description: "Master PrivMeet's tools",
    },
  ]

  const faqs = [
    {
      question: "How do I get verified on PrivMeet?",
      answer:
        "Profile verification is our signature 3-step process designed for elite members: 1) Upload a government-issued ID for identity confirmation, 2) Complete our live selfie verification using advanced facial recognition technology, 3) Provide income verification documents (tax returns, pay stubs, or bank statements). Our dedicated verification team reviews all submissions within 24 hours. Verified members receive a prestigious blue checkmark and access to exclusive features.",
    },
    {
      question: "What makes PrivMeet different from other dating platforms?",
      answer:
        "PrivMeet is the world's most exclusive dating platform, designed specifically for high-net-worth individuals, successful entrepreneurs, and accomplished professionals. We require income verification starting at $100K annually, maintain strict quality standards through manual profile reviews, and offer concierge-level customer service. Our AI-powered matching algorithm considers lifestyle compatibility, shared values, and long-term relationship goals - not just superficial attraction.",
    },
    {
      question: "How does your advanced matching algorithm work?",
      answer:
        "Our proprietary AI algorithm analyzes over 200 compatibility factors including: Lifestyle compatibility (35%) - travel preferences, dining habits, social activities; Shared interests and values (25%) - career ambitions, family goals, cultural interests; Geographic proximity and flexibility (20%) - location preferences, willingness to relocate; Relationship intentions and timeline (20%) - marriage goals, family planning, commitment level. The system learns from your interactions to continuously improve match quality.",
    },
    {
      question: "What privacy controls are available to protect my identity?",
      answer:
        "PrivMeet offers military-grade privacy protection: 'Incognito Mode' allows completely anonymous browsing; Industry blocking prevents colleagues and competitors from seeing your profile; Custom visibility settings let you control who can view your photos and information; Secure messaging with end-to-end encryption; Anonymous phone calling through our platform; Photo access controls requiring mutual interest before full gallery viewing.",
    },
    {
      question: "What payment methods do you accept and how does billing work?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, Google Pay, and wire transfers for annual memberships. All transactions are processed through bank-level security and appear discreetly as 'PM Services' on statements. Subscriptions auto-renew but can be cancelled anytime. We offer flexible payment plans for annual memberships and accept cryptocurrency for ultimate privacy.",
    },
    {
      question: "How do I cancel my membership and what happens to my data?",
      answer:
        "You can cancel anytime through Account Settings > Subscription Management. Your premium features remain active until the end of your billing period. Upon cancellation, your profile becomes hidden but data is retained for 90 days in case you wish to reactivate. After 90 days, all personal data is permanently deleted from our servers, except for basic transaction records required for legal compliance.",
    },
    {
      question: "What exclusive features do Premium members receive?",
      answer:
        "Premium members enjoy: Unlimited messaging and super likes; Priority placement in search results; Advanced filtering options (income, education, lifestyle); Access to exclusive events and networking opportunities; Personal dating concierge service; Professional photo review and optimization; Travel mode for international matching; Read receipts and message priority; Monthly compatibility reports and dating insights.",
    },
    {
      question: "How do you ensure the quality and authenticity of profiles?",
      answer:
        "Every profile undergoes our rigorous 5-point verification process: Identity verification through government ID; Income verification with financial documents; Professional background checks; Photo authenticity verification using AI detection; Manual review by our quality assurance team. We also continuously monitor for fake profiles using advanced algorithms and maintain a zero-tolerance policy for fraudulent accounts.",
    },
  ]

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
                Join Elite Community
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-rose-600 to-purple-600 rounded-full flex items-center justify-center">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">How can we assist you today?</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Welcome to PrivMeet's comprehensive help center. Our dedicated support team is here to ensure your elite
            dating experience is seamless and successful.
          </p>

          {/* Enhanced Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
            <Input
              placeholder="Search our knowledge base..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-16 h-16 text-lg border-2 border-gray-200 focus:border-rose-400 focus:ring-rose-400 rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Help Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {categories.map((category, idx) => {
            const Icon = category.icon
            return (
              <Card
                key={idx}
                className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex items-center justify-center gap-2 text-sm text-rose-600 font-medium">
                    <span>{category.articles} articles</span>
                    <Star className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* FAQ Section */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Everything you need to know about PrivMeet's exclusive features</p>
          </div>

          <div className="space-y-6">
            {filteredFaqs.map((faq, idx) => (
              <Card
                key={idx}
                className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader
                  className="cursor-pointer hover:bg-gradient-to-r hover:from-rose-50 hover:to-purple-50 transition-all duration-300 rounded-t-lg"
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-gray-900 pr-4">{faq.question}</CardTitle>
                    <div className="flex-shrink-0">
                      {expandedFaq === idx ? (
                        <ChevronDown className="h-6 w-6 text-rose-600" />
                      ) : (
                        <ChevronRight className="h-6 w-6 text-gray-500" />
                      )}
                    </div>
                  </div>
                </CardHeader>
                {expandedFaq === idx && (
                  <CardContent className="pt-0 pb-6">
                    <div className="border-t border-gray-100 pt-6">
                      <p className="text-gray-700 leading-relaxed text-base">{faq.answer}</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {filteredFaqs.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No results found</h3>
              <p className="text-gray-500">Try adjusting your search terms or browse our categories above</p>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white max-w-5xl mx-auto">
          <CardContent className="p-12 text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <MessageCircle className="h-20 w-20 text-rose-200" />
              <Crown className="h-16 w-16 text-purple-200" />
            </div>
            <h2 className="text-4xl font-bold mb-6">Still need personalized assistance?</h2>
            <p className="text-xl text-rose-100 mb-8 max-w-3xl mx-auto">
              Our elite concierge support team is available 24/7 to provide white-glove service for all your dating and
              platform needs. Experience the PrivMeet difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-white text-rose-600 hover:bg-gray-100 shadow-lg px-8 py-4 text-lg font-semibold"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Contact Elite Support
                </Button>
              </Link>
              <Link href="/messages">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold bg-transparent"
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Live Concierge Chat
                </Button>
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-rose-100 text-sm">
                <strong>Elite Support:</strong> privmeetteam@gmail.com | <strong>Response Time:</strong> Within 30
                minutes
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
