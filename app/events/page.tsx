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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Crown,
  Star,
  Wine,
  Utensils,
  Music,
  Camera,
  Sparkles,
  Lock,
  CheckCircle,
  CreditCard,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AuthService } from "@/lib/auth-service"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  price: number
  maxAttendees: number
  currentAttendees: number
  category: string
  imageUrl: string
  isPremium: boolean
  isVip: boolean
  organizer: string
  features: string[]
  dressCode?: string
  ageRange?: string
  eventType?: string
  hostType?: string
  recurrenceRule?: string
  mediaUrls?: string[]
  safetyPlan?: string
}

export default function Events() {
  const { user } = useAuth()
  const router = useRouter()
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [events, setEvents] = useState<Event[]>([])
  const [isLoadingEvents, setIsLoadingEvents] = useState(true)
  const [isSubmitEventOpen, setIsSubmitEventOpen] = useState(false)
  const [eventImageFiles, setEventImageFiles] = useState<File[]>([])
  const [eventSubmission, setEventSubmission] = useState({
    title: "",
    description: "",
    city: "",
    venue: "",
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    eventType: "one_time",
    hostType: "member_hosted",
    recurrenceRule: "",
    price: "0",
    capacity: "20",
    submissionFee: "0",
    organizerPayoutType: "none",
    organizerPayoutRate: "0",
    category: "",
    features: "",
    dressCode: "",
    ageRange: "",
    imageUrl: "",
    mediaUrls: "",
    safetyPlan: "",
    guestRequirements: "",
    refundPolicy: "",
    contactEmail: "",
    contactPhone: "",
  })
  const [registrationData, setRegistrationData] = useState({
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  })

  useEffect(() => {
    let cancelled = false

    const loadEvents = async () => {
      setIsLoadingEvents(true)

      try {
        const controller = new AbortController()
        const timer = window.setTimeout(() => controller.abort(), 8000)
        const response = await fetch("/api/events/catalog", { signal: controller.signal }).finally(() =>
          window.clearTimeout(timer),
        )
        if (!response.ok) throw new Error("Event catalog unavailable")

        const payload = await response.json()
        const apiEvents: Event[] = (payload.events || []).map((event: any) => {
          const startsAt = event.starts_at ? new Date(event.starts_at) : new Date()
          const minimumMembership = event.minimum_membership || "free"

          return {
            id: event.id,
            title: event.title,
            description: event.description,
            date: startsAt.toISOString().slice(0, 10),
            time: startsAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            location: event.venue ? `${event.venue}, ${event.city}` : event.city,
            price: Number(event.price || 0),
            maxAttendees: Number(event.capacity || 20),
            currentAttendees: Number(event.current_attendees || 0),
            category: event.category || "Private Event",
            imageUrl: event.image_url || "/placeholder.jpg",
            isPremium: minimumMembership !== "free",
            isVip: minimumMembership === "vip" || minimumMembership === "concierge",
            organizer: event.organizer || "PrivMeet Events",
            features: event.features || ["Curated guest list", "Private introductions", "Premium atmosphere"],
            dressCode: event.dress_code || "Elegant attire",
            ageRange: event.age_range || "25+",
            eventType: event.event_type || "one_time",
            hostType: event.host_type || "member_hosted",
            recurrenceRule: event.recurrence_rule || undefined,
            mediaUrls: event.media_urls || [],
            safetyPlan: event.safety_plan || undefined,
          }
        })

        if (!cancelled) {
          setEvents(apiEvents)
        }
      } catch (error) {
        if (!cancelled) {
          setEvents([])
        }
      } finally {
        if (!cancelled) {
          setIsLoadingEvents(false)
        }
      }
    }

    loadEvents()

    return () => {
      cancelled = true
    }
  }, [])

  const handleRegister = async (event: Event) => {
    if (!user) {
      router.push("/login")
      return
    }

    // Check if premium/VIP membership is required
    if (event.isVip && user.membershipType !== "premium") {
      toast.error("VIP membership required for this event")
      router.push("/subscription")
      return
    }

    if (event.isPremium && user.membershipType !== "premium") {
      toast.error("Premium membership required for this event")
      router.push("/subscription")
      return
    }

    // If it's a free event, register directly
    if (event.price === 0) {
      const response = await fetch("/api/events/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          userId: user.id,
        }),
      }).catch(() => null)

      if (response && !response.ok) {
        toast.error("We could not submit your application yet. Please try again later.")
        return
      }

      toast.success(`Successfully registered for ${event.title}!`)
      return
    }

    await fetch("/api/events/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: event.id,
        userId: user.id,
      }),
    }).catch(() => null)

    // For paid events, redirect to payment
    router.push(`/payment/events?eventId=${event.id}`)
  }

  const handleSubmitEvent = async () => {
    if (!user) {
      router.push("/login")
      return
    }

    if (user.membershipType !== "premium") {
      toast.error("Premium membership is required to submit events")
      router.push("/subscription")
      return
    }

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) {
        toast.error("Please sign in again to submit your event")
        return
      }

      const uploadedImageUrls: string[] = []
      if (eventImageFiles.length > 0) {
        if (!supabase) throw new Error("Event image upload is unavailable. Please sign in again.")

        for (const [index, file] of eventImageFiles.slice(0, 8).entries()) {
          if (!file.type.startsWith("image/")) throw new Error("Only image files can be uploaded for events.")
          if (file.size > 8 * 1024 * 1024) throw new Error("Each event image must be 8MB or smaller.")

          const extension = file.name.split(".").pop()?.toLowerCase() || "jpg"
          const path = `${user.id}/event-${Date.now()}-${index}.${extension}`
          const { error: uploadError } = await supabase.storage.from("event-media").upload(path, file, {
            contentType: file.type,
            upsert: false,
          })
          if (uploadError) throw new Error(uploadError.message)

          const { data } = supabase.storage.from("event-media").getPublicUrl(path)
          uploadedImageUrls.push(data.publicUrl)
        }
      }

      const manualMediaUrls = eventSubmission.mediaUrls
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean)
      const mediaUrls = [...uploadedImageUrls, ...manualMediaUrls].slice(0, 8)
      const imageUrl = uploadedImageUrls[0] || eventSubmission.imageUrl || mediaUrls[0]

      const response = await fetch("/api/events/submissions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: eventSubmission.title,
          description: eventSubmission.description,
          city: eventSubmission.city,
          venue: eventSubmission.venue || undefined,
          startsAt: new Date(`${eventSubmission.startDate}T${eventSubmission.startTime}`).toISOString(),
          endsAt:
            eventSubmission.endDate && eventSubmission.endTime
              ? new Date(`${eventSubmission.endDate}T${eventSubmission.endTime}`).toISOString()
              : undefined,
          eventType: eventSubmission.eventType,
          hostType: eventSubmission.hostType,
          recurrenceRule: eventSubmission.recurrenceRule || undefined,
          price: Number(eventSubmission.price || 0),
          capacity: Number(eventSubmission.capacity || 20),
          submissionFee: Number(eventSubmission.submissionFee || 0),
          organizerPayoutType: eventSubmission.organizerPayoutType,
          organizerPayoutRate: Number(eventSubmission.organizerPayoutRate || 0),
          category: eventSubmission.category || undefined,
          features: eventSubmission.features
            .split(",")
            .map((feature) => feature.trim())
            .filter(Boolean),
          dressCode: eventSubmission.dressCode || undefined,
          ageRange: eventSubmission.ageRange || undefined,
          imageUrl: imageUrl || undefined,
          mediaUrls,
          safetyPlan: eventSubmission.safetyPlan,
          guestRequirements: eventSubmission.guestRequirements || undefined,
          refundPolicy: eventSubmission.refundPolicy || undefined,
          contactEmail: eventSubmission.contactEmail || undefined,
          contactPhone: eventSubmission.contactPhone || undefined,
          minimumMembership: "premium",
        }),
      })

      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(payload?.error || "Event submission failed")
      }

      toast.success("Event submitted for admin review")
      setIsSubmitEventOpen(false)
      setEventSubmission({
        title: "",
        description: "",
        city: "",
        venue: "",
        startDate: "",
        startTime: "",
        endDate: "",
        endTime: "",
        eventType: "one_time",
        hostType: "member_hosted",
        recurrenceRule: "",
        price: "0",
        capacity: "20",
        submissionFee: "0",
        organizerPayoutType: "none",
        organizerPayoutRate: "0",
        category: "",
        features: "",
        dressCode: "",
        ageRange: "",
        imageUrl: "",
        mediaUrls: "",
        safetyPlan: "",
        guestRequirements: "",
        refundPolicy: "",
        contactEmail: "",
        contactPhone: "",
      })
      setEventImageFiles([])
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Event submission failed")
    }
  }

  const canRegister = (event: Event) => {
    if (!user) return false
    if (event.currentAttendees >= event.maxAttendees) return false
    if (event.isVip && user.membershipType !== "premium") return false
    if (event.isPremium && user.membershipType !== "premium") return false
    return true
  }

  const getEventBadge = (event: Event) => {
    if (event.isVip) {
      return (
        <Badge className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <Crown className="h-3 w-3 mr-1" />
          VIP Only
        </Badge>
      )
    }
    if (event.isPremium) {
      return (
        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white">
          <Star className="h-3 w-3 mr-1" />
          Premium
        </Badge>
      )
    }
    return <Badge className="bg-green-500 text-white">Free Event</Badge>
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Wine & Dining":
        return <Wine className="h-5 w-5" />
      case "Fine Dining":
        return <Utensils className="h-5 w-5" />
      case "Music & Entertainment":
        return <Music className="h-5 w-5" />
      case "Arts & Culture":
        return <Camera className="h-5 w-5" />
      case "Luxury Experience":
        return <Sparkles className="h-5 w-5" />
      default:
        return <Calendar className="h-5 w-5" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-pink-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Exclusive Events
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with sophisticated singles at carefully curated events designed for meaningful connections
            </p>
            <Dialog open={isSubmitEventOpen} onOpenChange={setIsSubmitEventOpen}>
              <DialogTrigger asChild>
                <Button className="mt-6 bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Submit Premium Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Submit an Event for Review</DialogTitle>
                  <DialogDescription>
                    Premium members can propose curated events. Admins review details and may message you before publishing.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="event-title">Title</Label>
                    <Input
                      id="event-title"
                      value={eventSubmission.title}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-category">Category</Label>
                    <Input
                      id="event-category"
                      placeholder="Wine, networking, dining"
                      value={eventSubmission.category}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, category: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-description">Description</Label>
                    <Textarea
                      id="event-description"
                      value={eventSubmission.description}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, description: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-city">City</Label>
                    <Input
                      id="event-city"
                      value={eventSubmission.city}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-venue">Venue</Label>
                    <Input
                      id="event-venue"
                      value={eventSubmission.venue}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, venue: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-type">Event Type</Label>
                    <Select
                      value={eventSubmission.eventType}
                      onValueChange={(value) => setEventSubmission({ ...eventSubmission, eventType: value })}
                    >
                      <SelectTrigger id="event-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one_time">One-time event</SelectItem>
                        <SelectItem value="recurring">Recurring/stable event</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="host-type">Host Type</Label>
                    <Select
                      value={eventSubmission.hostType}
                      onValueChange={(value) => setEventSubmission({ ...eventSubmission, hostType: value })}
                    >
                      <SelectTrigger id="host-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="member_hosted">Member-hosted</SelectItem>
                        <SelectItem value="venue_partner">Venue/restaurant partner</SelectItem>
                        <SelectItem value="privmeet_official">PrivMeet official</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {eventSubmission.eventType === "recurring" && (
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="event-recurrence">Recurring Schedule</Label>
                      <Input
                        id="event-recurrence"
                        placeholder="Every Sunday from 6 PM to 10 PM, first 12 weeks"
                        value={eventSubmission.recurrenceRule}
                        onChange={(e) => setEventSubmission({ ...eventSubmission, recurrenceRule: e.target.value })}
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="event-start-date">Start Date</Label>
                    <Input
                      id="event-start-date"
                      type="date"
                      value={eventSubmission.startDate}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-start-time">Start Time</Label>
                    <Input
                      id="event-start-time"
                      type="time"
                      value={eventSubmission.startTime}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, startTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-end-date">End Date</Label>
                    <Input
                      id="event-end-date"
                      type="date"
                      value={eventSubmission.endDate}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, endDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-end-time">End Time</Label>
                    <Input
                      id="event-end-time"
                      type="time"
                      value={eventSubmission.endTime}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, endTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-price">Ticket Price</Label>
                    <Input
                      id="event-price"
                      type="number"
                      min="0"
                      value={eventSubmission.price}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, price: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-submission-fee">Host Submission Fee</Label>
                    <Input
                      id="event-submission-fee"
                      type="number"
                      min="0"
                      value={eventSubmission.submissionFee}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, submissionFee: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-capacity">Capacity</Label>
                    <Input
                      id="event-capacity"
                      type="number"
                      min="2"
                      value={eventSubmission.capacity}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, capacity: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-payout-type">Organizer Payout</Label>
                    <Select
                      value={eventSubmission.organizerPayoutType}
                      onValueChange={(value) => setEventSubmission({ ...eventSubmission, organizerPayoutType: value })}
                    >
                      <SelectTrigger id="event-payout-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No payout</SelectItem>
                        <SelectItem value="fixed">Fixed payout</SelectItem>
                        <SelectItem value="percentage">Ticket percentage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-payout-rate">Payout Amount/Percent</Label>
                    <Input
                      id="event-payout-rate"
                      type="number"
                      min="0"
                      value={eventSubmission.organizerPayoutRate}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, organizerPayoutRate: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-features">Features</Label>
                    <Input
                      id="event-features"
                      placeholder="Private introductions, welcome drink, photographer"
                      value={eventSubmission.features}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, features: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-dress">Dress Code</Label>
                    <Input
                      id="event-dress"
                      value={eventSubmission.dressCode}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, dressCode: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-age">Age Range</Label>
                    <Input
                      id="event-age"
                      placeholder="28-45"
                      value={eventSubmission.ageRange}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, ageRange: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-image-upload">Upload Event Images</Label>
                    <Input
                      id="event-image-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(event) => setEventImageFiles(Array.from(event.target.files || []).slice(0, 8))}
                    />
                    <p className="text-xs text-gray-500">
                      Upload up to 8 images. The first uploaded image becomes the event cover image.
                    </p>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-image">Main Image URL</Label>
                    <Input
                      id="event-image"
                      placeholder="https://..."
                      value={eventSubmission.imageUrl}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, imageUrl: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-media">Gallery Image URLs</Label>
                    <Textarea
                      id="event-media"
                      placeholder={"https://...\nhttps://..."}
                      value={eventSubmission.mediaUrls}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, mediaUrls: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-safety">Safety Plan</Label>
                    <Textarea
                      id="event-safety"
                      placeholder="Security, check-in process, age/ID verification, emergency contact, venue safety notes"
                      value={eventSubmission.safetyPlan}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, safetyPlan: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-guest-requirements">Guest Requirements</Label>
                    <Textarea
                      id="event-guest-requirements"
                      placeholder="Verification level, dress standard, invitation rules, prohibited items"
                      value={eventSubmission.guestRequirements}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, guestRequirements: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="event-refund">Refund Policy</Label>
                    <Textarea
                      id="event-refund"
                      placeholder="Refund window, cancellation policy, no-show policy"
                      value={eventSubmission.refundPolicy}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, refundPolicy: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-contact-email">Host Contact Email</Label>
                    <Input
                      id="event-contact-email"
                      type="email"
                      value={eventSubmission.contactEmail}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, contactEmail: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-contact-phone">Host Contact Phone</Label>
                    <Input
                      id="event-contact-phone"
                      value={eventSubmission.contactPhone}
                      onChange={(e) => setEventSubmission({ ...eventSubmission, contactPhone: e.target.value })}
                    />
                  </div>
                </div>
                <Button
                  onClick={handleSubmitEvent}
                  disabled={
                    !eventSubmission.title ||
                    !eventSubmission.description ||
                    !eventSubmission.city ||
                    !eventSubmission.startDate ||
                    !eventSubmission.startTime ||
                    !eventSubmission.safetyPlan
                  }
                >
                  Submit for Review
                </Button>
              </DialogContent>
            </Dialog>
          </div>

          {/* Events Grid */}
          {isLoadingEvents && (
            <div className="mb-8 text-center text-gray-600">Loading exclusive events...</div>
          )}
          {!isLoadingEvents && events.length === 0 && (
            <Card className="mb-8 border-0 bg-white/90 shadow-lg">
              <CardContent className="p-10 text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-rose-600" />
                <h2 className="text-xl font-bold text-gray-900 mb-2">No published events yet</h2>
                <p className="text-gray-600">Approved member and PrivMeet events will appear here from Supabase.</p>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card
                key={event.id}
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 bg-white/90 backdrop-blur-lg overflow-hidden"
              >
                {/* Event Image */}
                <div className="aspect-video bg-gradient-to-br from-rose-100 to-purple-100 relative overflow-hidden">
                  <img
                    src={event.imageUrl || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                  {/* Event Badge */}
                  <div className="absolute top-4 left-4">{getEventBadge(event)}</div>

                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge className={`${event.price === 0 ? "bg-green-500" : "bg-rose-600"} text-white font-bold`}>
                      {event.price === 0 ? "FREE" : `$${event.price}`}
                    </Badge>
                  </div>

                  {/* Availability */}
                  <div className="absolute bottom-4 right-4">
                    <Badge
                      className={`${event.currentAttendees >= event.maxAttendees ? "bg-red-500" : "bg-green-500"} text-white`}
                    >
                      {event.currentAttendees >= event.maxAttendees
                        ? "Sold Out"
                        : `${event.maxAttendees - event.currentAttendees} spots left`}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 group-hover:text-rose-600 transition-colors">
                        {event.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                        {getCategoryIcon(event.category)}
                        <span>{event.category}</span>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600 leading-relaxed">{event.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  {/* Event Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="h-4 w-4 text-rose-600" />
                      <span className="font-medium">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="h-4 w-4 text-rose-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="h-4 w-4 text-rose-600" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="h-4 w-4 text-rose-600" />
                      <span>
                        {event.currentAttendees}/{event.maxAttendees} attending
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">What's Included:</h4>
                    <div className="space-y-1">
                      {event.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className={`w-full h-12 font-semibold transition-all duration-300 ${
                          !canRegister(event)
                            ? "bg-gray-400 cursor-not-allowed"
                            : event.price === 0
                              ? "bg-green-500 hover:bg-green-600"
                              : "bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 shadow-lg hover:shadow-xl"
                        }`}
                        disabled={!canRegister(event)}
                        onClick={() => setSelectedEvent(event)}
                      >
                        {!user ? (
                          <>
                            <Lock className="h-4 w-4 mr-2" />
                            Login to Register
                          </>
                        ) : event.currentAttendees >= event.maxAttendees ? (
                          "Event Full"
                        ) : !canRegister(event) ? (
                          <>
                            <Crown className="h-4 w-4 mr-2" />
                            Upgrade Required
                          </>
                        ) : event.price === 0 ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Register Free
                          </>
                        ) : (
                          <>
                            <CreditCard className="h-4 w-4 mr-2" />
                            Register ${event.price}
                          </>
                        )}
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{selectedEvent?.title}</DialogTitle>
                        <DialogDescription>Complete your registration for this exclusive event</DialogDescription>
                      </DialogHeader>

                      {selectedEvent && (
                        <div className="space-y-6">
                          {/* Event Summary */}
                          <div className="bg-gradient-to-r from-rose-50 to-purple-50 p-6 rounded-lg">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold text-gray-800 mb-2">Event Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-rose-600" />
                                    <span>{new Date(selectedEvent.date).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-rose-600" />
                                    <span>{selectedEvent.time}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-rose-600" />
                                    <span>{selectedEvent.location}</span>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-800 mb-2">Event Info</h4>
                                <div className="space-y-2 text-sm">
                                  <div>
                                    Price: <span className="font-bold">${selectedEvent.price}</span>
                                  </div>
                                  <div>
                                    Dress Code: <span className="font-medium">{selectedEvent.dressCode}</span>
                                  </div>
                                  <div>
                                    Age Range: <span className="font-medium">{selectedEvent.ageRange}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Registration Form */}
                          <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                  id="name"
                                  value={registrationData.name}
                                  onChange={(e) => setRegistrationData({ ...registrationData, name: e.target.value })}
                                  placeholder="Enter your full name"
                                />
                              </div>
                              <div>
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                  id="email"
                                  type="email"
                                  value={registrationData.email}
                                  onChange={(e) => setRegistrationData({ ...registrationData, email: e.target.value })}
                                  placeholder="Enter your email"
                                />
                              </div>
                            </div>
                            <div>
                              <Label htmlFor="phone">Phone Number</Label>
                              <Input
                                id="phone"
                                value={registrationData.phone}
                                onChange={(e) => setRegistrationData({ ...registrationData, phone: e.target.value })}
                                placeholder="Enter your phone number"
                              />
                            </div>
                            <div>
                              <Label htmlFor="requests">Special Requests (Optional)</Label>
                              <Textarea
                                id="requests"
                                value={registrationData.specialRequests}
                                onChange={(e) =>
                                  setRegistrationData({ ...registrationData, specialRequests: e.target.value })
                                }
                                placeholder="Any dietary restrictions or special requests?"
                                rows={3}
                              />
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-4">
                            <Button
                              variant="outline"
                              className="flex-1 bg-transparent"
                              onClick={() => setSelectedEvent(null)}
                            >
                              Cancel
                            </Button>
                            <Button
                              className="flex-1 bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700"
                              onClick={() => handleRegister(selectedEvent)}
                            >
                              {selectedEvent.price === 0 ? "Register Now" : `Pay $${selectedEvent.price} & Register`}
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
  )
}
