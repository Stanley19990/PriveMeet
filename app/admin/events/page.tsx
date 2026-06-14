"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, CheckCircle, XCircle } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"

export default function AdminEventsPage() {
  const [events, setEvents] = useState<any[]>([])
  const [notesByEvent, setNotesByEvent] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const loadEvents = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/events", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to load events")
      }

      const payload = await response.json()
      setEvents(Array.isArray(payload.events) ? payload.events : [])
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load events")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadEvents()
  }, [])

  const updateEvent = async (eventId: string, status: "published" | "rejected" | "pending" | "draft") => {
    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/events", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ eventId, status, adminNotes: notesByEvent[eventId] || undefined }),
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to update event")
      }

      setEvents((prev) => prev.map((event) => (event.id === eventId ? { ...event, status } : event)))
      setNotesByEvent((prev) => ({ ...prev, [eventId]: "" }))
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update event")
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Event Review</h1>
              <p className="text-gray-600">Approve, reject, or comment on submitted member events.</p>
            </div>
          </div>

          {error && <div className="mb-6 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{error}</div>}
          {isLoading && <div className="text-gray-600">Loading submitted events...</div>}
          {!isLoading && events.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center text-gray-600">No events have been submitted yet.</CardContent>
            </Card>
          )}

          <div className="grid lg:grid-cols-2 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="border-0 shadow-lg bg-white/90">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-rose-600" />
                      {event.title}
                    </CardTitle>
                    <Badge>{event.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {event.image_url && (
                    <img src={event.image_url} alt={event.title} className="h-48 w-full rounded-md object-cover" />
                  )}
                  <p className="text-sm text-gray-700">{event.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><strong>City:</strong> {event.city}</div>
                    <div><strong>Venue:</strong> {event.venue || "Not set"}</div>
                    <div><strong>Starts:</strong> {event.starts_at ? new Date(event.starts_at).toLocaleString() : "Not set"}</div>
                    <div><strong>Price:</strong> ${Number(event.price || 0)}</div>
                    <div><strong>Type:</strong> {event.event_type || "one_time"}</div>
                    <div><strong>Host:</strong> {event.host_type || "member_hosted"}</div>
                  </div>
                  <div className="rounded-md bg-rose-50 p-3 text-sm">
                    <strong>Safety:</strong>
                    <p className="mt-1 whitespace-pre-wrap">{event.safety_plan || "No safety plan submitted."}</p>
                  </div>
                  <Textarea
                    placeholder="Comment for organizer or internal review notes..."
                    value={notesByEvent[event.id] || ""}
                    onChange={(change) => setNotesByEvent((prev) => ({ ...prev, [event.id]: change.target.value }))}
                  />
                  <div className="flex flex-wrap gap-2">
                    <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => updateEvent(event.id, "published")}>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Publish
                    </Button>
                    <Button variant="outline" onClick={() => updateEvent(event.id, "pending")}>Keep Pending</Button>
                    <Button className="bg-red-600 hover:bg-red-700" onClick={() => updateEvent(event.id, "rejected")}>
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}
