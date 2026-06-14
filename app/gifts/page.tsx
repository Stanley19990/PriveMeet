"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Gift, Heart, Crown, Star, Sparkles, Lock, Send, CreditCard, Diamond, Flower } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { AuthService } from "@/lib/auth-service"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface GiftItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  isPremium: boolean
  isVip: boolean
  popularity: number
  icon: string
  requiresDelivery?: boolean
}

interface Match {
  id: string
  name: string
  avatar: string
}

export default function Gifts() {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null)
  const [selectedRecipient, setSelectedRecipient] = useState("")
  const [personalMessage, setPersonalMessage] = useState("")
  const [sendAnonymously, setSendAnonymously] = useState(false)
  const [gifts, setGifts] = useState<GiftItem[]>([])
  const [matches, setMatches] = useState<Match[]>([])
  const [isLoadingGifts, setIsLoadingGifts] = useState(true)

  useEffect(() => {
    let cancelled = false

    const loadGifts = async () => {
      setIsLoadingGifts(true)

      try {
        const controller = new AbortController()
        const timer = window.setTimeout(() => controller.abort(), 8000)
        const response = await fetch("/api/gifts/catalog", { signal: controller.signal }).finally(() =>
          window.clearTimeout(timer),
        )
        if (!response.ok) throw new Error("Gift catalog unavailable")

        const payload = await response.json()
        const apiGifts: GiftItem[] = (payload.gifts || []).map((gift: any, index: number) => ({
          id: gift.id,
          name: gift.name,
          description: gift.description,
          price: Number(gift.price || 0),
          category: gift.category || "Concierge",
          imageUrl: gift.image_url || "/placeholder.jpg",
          isPremium: Boolean(gift.is_premium),
          isVip: gift.category === "luxury" || gift.category === "concierge",
          popularity: 90 - Math.min(index, 20),
          icon: gift.category === "experience" ? "🍽️" : gift.category === "luxury" ? "💎" : "🎁",
          requiresDelivery: Boolean(gift.requires_delivery),
        }))

        if (!cancelled) {
          setGifts(apiGifts)
        }
      } catch (error) {
        if (!cancelled) {
          setGifts([])
        }
      } finally {
        if (!cancelled) {
          setIsLoadingGifts(false)
        }
      }
    }

    loadGifts()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    const loadRecipients = async () => {
      try {
        const { session } = await AuthService.getSession()
        if (!session?.access_token) return

        const response = await fetch("/api/profiles/discover?limit=50", {
          headers: { Authorization: `Bearer ${session.access_token}` },
        })
        if (!response.ok) return

        const payload = await response.json()
        const recipients: Match[] = (payload.profiles || []).map((profile: any) => ({
          id: profile.id,
          name: `${profile.firstName || ""} ${profile.lastName || ""}`.trim() || "PrivMeet member",
          avatar: `${profile.firstName?.[0] || ""}${profile.lastName?.[0] || ""}` || "PM",
        }))

        if (!cancelled) setMatches(recipients)
      } catch {
        if (!cancelled) setMatches([])
      }
    }

    loadRecipients()

    return () => {
      cancelled = true
    }
  }, [])

  const handleSendGift = async (gift: GiftItem) => {
    if (!user) {
      router.push("/login")
      return
    }

    if (!selectedRecipient) {
      toast.error("Please select a recipient")
      return
    }

    // Check if premium/VIP membership is required
    if (gift.isVip && user.membershipType !== "premium") {
      toast.error("VIP membership required for this gift")
      router.push("/subscription")
      return
    }

    if (gift.isPremium && user.membershipType !== "premium") {
      toast.error("Premium membership required for this gift")
      router.push("/subscription")
      return
    }

    // If it's a free gift, send directly
    if (gift.price === 0) {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) {
        toast.error("Please sign in again to send this gift")
        return
      }

      await fetch("/api/gifts/orders", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          giftId: gift.id,
          recipientId: selectedRecipient,
          message: personalMessage || undefined,
          anonymous: sendAnonymously,
        }),
      }).catch(() => null)

      toast.success(`${gift.name} sent successfully!`)
      setSelectedGift(null)
      setSelectedRecipient("")
      setPersonalMessage("")
      setSendAnonymously(false)
      return
    }

    // For paid gifts, redirect to payment
    const recipientName = matches.find((m) => m.id === selectedRecipient)?.name
    router.push(
      `/payment/gifts?giftId=${gift.id}&recipientId=${selectedRecipient}&recipientName=${recipientName}&anonymous=${sendAnonymously ? "1" : "0"}`,
    )
  }

  const canSendGift = (gift: GiftItem) => {
    if (!user) return false
    if (gift.isVip && user.membershipType !== "premium") return false
    if (gift.isPremium && user.membershipType !== "premium") return false
    return true
  }

  const getGiftBadge = (gift: GiftItem) => {
    if (gift.isVip) {
      return (
        <Badge className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <Crown className="h-3 w-3 mr-1" />
          VIP Only
        </Badge>
      )
    }
    if (gift.isPremium) {
      return (
        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white">
          <Star className="h-3 w-3 mr-1" />
          Premium
        </Badge>
      )
    }
    return <Badge className="bg-green-500 text-white">Free Gift</Badge>
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Romantic":
        return <Heart className="h-5 w-5" />
      case "Luxury":
        return <Diamond className="h-5 w-5" />
      case "Experience":
        return <Sparkles className="h-5 w-5" />
      case "Beauty":
        return <Flower className="h-5 w-5" />
      case "Sweet Treats":
        return <Gift className="h-5 w-5" />
      case "Jewelry":
        return <Crown className="h-5 w-5" />
      default:
        return <Gift className="h-5 w-5" />
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Send Thoughtful Gifts
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Express your interest and make meaningful connections with carefully curated gifts
            </p>
          </div>

          {/* Gifts Grid */}
          {isLoadingGifts && (
            <div className="mb-8 text-center text-gray-600">Loading curated gifts...</div>
          )}
          {!isLoadingGifts && gifts.length === 0 && (
            <Card className="mb-8 border-0 bg-white/90 shadow-lg">
              <CardContent className="p-10 text-center">
                <Gift className="h-12 w-12 mx-auto mb-4 text-rose-600" />
                <h2 className="text-xl font-bold text-gray-900 mb-2">No active gifts yet</h2>
                <p className="text-gray-600">Add gift catalog rows in Supabase to publish real gifts here.</p>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gifts.map((gift) => (
              <Card
                key={gift.id}
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 bg-white/90 backdrop-blur-lg overflow-hidden"
              >
                {/* Gift Image */}
                <div className="aspect-square bg-gradient-to-br from-rose-100 to-purple-100 relative overflow-hidden">
                  <img
                    src={gift.imageUrl || "/placeholder.jpg"}
                    alt={gift.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-2xl shadow">
                    {gift.icon}
                  </div>

                  {/* Gift Badge */}
                  <div className="absolute top-4 left-4">{getGiftBadge(gift)}</div>

                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className={`${gift.price === 0 ? "bg-green-500" : "bg-rose-600"} text-white font-bold`}>
                      {gift.price === 0 ? "FREE" : `$${gift.price}`}
                    </Badge>
                  </div>

                  {/* Popularity */}
                  <div className="absolute bottom-4 right-4">
                    <Badge className="bg-yellow-500 text-white">
                      <Star className="h-3 w-3 mr-1" />
                      {gift.popularity}%
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 group-hover:text-rose-600 transition-colors">
                        {gift.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        {getCategoryIcon(gift.category)}
                        <span>{gift.category}</span>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 leading-relaxed">{gift.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  {/* Action Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className={`w-full h-12 font-semibold transition-all duration-300 ${
                          !canSendGift(gift)
                            ? "bg-gray-400 cursor-not-allowed"
                            : gift.price === 0
                              ? "bg-green-500 hover:bg-green-600"
                              : "bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 shadow-lg hover:shadow-xl"
                        }`}
                        disabled={!canSendGift(gift)}
                        onClick={() => setSelectedGift(gift)}
                      >
                        {!user ? (
                          <>
                            <Lock className="h-4 w-4 mr-2" />
                            Login to Send
                          </>
                        ) : !canSendGift(gift) ? (
                          <>
                            <Crown className="h-4 w-4 mr-2" />
                            Upgrade Required
                          </>
                        ) : gift.price === 0 ? (
                          <>
                            <Heart className="h-4 w-4 mr-2" />
                            Send Free Gift
                          </>
                        ) : (
                          <>
                            <CreditCard className="h-4 w-4 mr-2" />
                            Send Gift ${gift.price}
                          </>
                        )}
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">Send {selectedGift?.name}</DialogTitle>
                        <DialogDescription>Choose a recipient and add a personal message</DialogDescription>
                      </DialogHeader>

                      {selectedGift && (
                        <div className="space-y-6">
                          {/* Gift Summary */}
                          <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-6 rounded-lg">
                            <div className="flex items-center gap-4">
                              <div className="text-4xl">{selectedGift.icon}</div>
                              <div>
                                <h4 className="font-semibold text-gray-800 text-lg">{selectedGift.name}</h4>
                                <p className="text-gray-600">{selectedGift.description}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  {getGiftBadge(selectedGift)}
                                  <Badge
                                    className={`${selectedGift.price === 0 ? "bg-green-500" : "bg-rose-600"} text-white`}
                                  >
                                    {selectedGift.price === 0 ? "FREE" : `$${selectedGift.price}`}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Recipient Selection */}
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="recipient">Select Recipient</Label>
                              <Select value={selectedRecipient} onValueChange={setSelectedRecipient}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose who to send this gift to" />
                                </SelectTrigger>
                                <SelectContent>
                                  {matches.map((match) => (
                                    <SelectItem key={match.id} value={match.id}>
                                      <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                          {match.avatar}
                                        </div>
                                        {match.name}
                                      </div>
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label htmlFor="message">Personal Message (Optional)</Label>
                              <Textarea
                                id="message"
                                value={personalMessage}
                                onChange={(e) => setPersonalMessage(e.target.value)}
                                placeholder="Add a personal touch to your gift..."
                                rows={4}
                              />
                            </div>

                            <div className="flex items-center justify-between rounded-md border p-3">
                              <div>
                                <Label htmlFor="anonymous-gift">Send privately</Label>
                                <p className="text-sm text-gray-600">The recipient will not see your name until you choose to reveal it.</p>
                              </div>
                              <Switch id="anonymous-gift" checked={sendAnonymously} onCheckedChange={setSendAnonymously} />
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-4">
                            <Button
                              variant="outline"
                              className="flex-1 bg-transparent"
                              onClick={() => {
                                setSelectedGift(null)
                                setSelectedRecipient("")
                                setPersonalMessage("")
                                setSendAnonymously(false)
                              }}
                            >
                              Cancel
                            </Button>
                            <Button
                              className="flex-1 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                              onClick={() => handleSendGift(selectedGift)}
                            >
                              <Send className="h-4 w-4 mr-2" />
                              {selectedGift.price === 0 ? "Send Gift" : `Pay $${selectedGift.price} & Send`}
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
