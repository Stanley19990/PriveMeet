"use client"

import type { RefObject } from "react"
import { useEffect, useRef, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Mic, PhoneOff, Video } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type CallRecord = {
  id: string
  conversation_id: string
  requester_id: string
  recipient_id: string
  type: "audio" | "video"
  status: "requested" | "accepted" | "declined" | "ended" | "missed"
  provider_room_id?: string | null
}

export default function CallRoomPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const { user } = useAuth()
  const mediaRef = useRef<HTMLMediaElement>(null)
  const [call, setCall] = useState<CallRecord | null>(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [hasMedia, setHasMedia] = useState(false)

  const loadCall = async () => {
    setIsLoading(true)
    setError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Sign in again to open this call")

      const response = await fetch(`/api/calls/request?callId=${params.id}`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) throw new Error(payload?.error || "Call could not be loaded")

      setCall(payload.call)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Call could not be loaded")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCall()
  }, [params.id])

  useEffect(() => {
    return () => {
      const stream = mediaRef.current?.srcObject as MediaStream | null
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  const startMedia = async () => {
    if (!call) return

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: call.type === "video",
      })
      if (mediaRef.current) mediaRef.current.srcObject = stream
      setHasMedia(true)
    } catch {
      setError("Microphone or camera permission was not granted.")
    }
  }

  const updateCall = async (status: "accepted" | "declined" | "ended" | "missed") => {
    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Sign in again to update this call")

      const response = await fetch("/api/calls/request", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ callId: params.id, status }),
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) throw new Error(payload?.error || "Call could not be updated")

      setCall(payload.call)
      if (status === "accepted") await startMedia()
      if (status === "ended" || status === "declined" || status === "missed") {
        const stream = mediaRef.current?.srcObject as MediaStream | null
        stream?.getTracks().forEach((track) => track.stop())
        router.push("/messages")
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Call could not be updated")
    }
  }

  const isRecipient = call?.recipient_id === user?.id
  const canJoinMedia = call?.status === "accepted" || call?.requester_id === user?.id

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950 text-white">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <Button variant="outline" className="mb-6 bg-transparent text-white" onClick={() => router.push("/messages")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Messages
          </Button>

          <Card className="mx-auto max-w-4xl border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="flex items-center gap-2">
                  {call?.type === "video" ? <Video className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  Private {call?.type || "call"} room
                </CardTitle>
                {call && <Badge className="bg-white text-slate-900">{call.status}</Badge>}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && <div className="rounded-md border border-red-300 bg-red-950/60 p-3 text-sm text-red-100">{error}</div>}
              {isLoading && <p className="text-slate-200">Loading call...</p>}

              {call && (
                <>
                  <div className="aspect-video overflow-hidden rounded-lg bg-black">
                    {call.type === "video" ? (
                      <video ref={mediaRef as RefObject<HTMLVideoElement>} autoPlay muted playsInline className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <div className="rounded-full bg-white/10 p-10">
                          <Mic className="h-16 w-16 text-white" />
                        </div>
                        <audio ref={mediaRef as RefObject<HTMLAudioElement>} autoPlay muted />
                      </div>
                    )}
                  </div>

                  <div className="rounded-md bg-white/10 p-4 text-sm text-slate-200">
                    Room: {call.provider_room_id || call.id}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {isRecipient && call.status === "requested" && (
                      <>
                        <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={() => updateCall("accepted")}>
                          Accept Call
                        </Button>
                        <Button className="bg-red-600 hover:bg-red-700" onClick={() => updateCall("declined")}>
                          Decline
                        </Button>
                      </>
                    )}
                    {canJoinMedia && call.status !== "declined" && call.status !== "ended" && (
                      <Button variant="outline" className="bg-transparent text-white" onClick={startMedia} disabled={hasMedia}>
                        {hasMedia ? "Media Ready" : "Enable Mic/Camera"}
                      </Button>
                    )}
                    <Button className="bg-red-600 hover:bg-red-700" onClick={() => updateCall("ended")}>
                      <PhoneOff className="h-4 w-4 mr-2" />
                      End Call
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  )
}
