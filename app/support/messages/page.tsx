"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, BadgeCheck, Loader2, Lock, Send, ShieldCheck } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { useAuth } from "@/contexts/auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface SupportAdmin {
  id: string
  name: string
  email: string
  avatar: string
  isVerified: boolean
}

interface SupportMessage {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: string
}

const defaultSupportAdmin: SupportAdmin = {
  id: "privmeet-support",
  name: "PrivMeet Support",
  email: "Official admin team",
  avatar: "/placeholder.svg",
  isVerified: true,
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}

export default function SupportMessagesPage() {
  const { user, authMode } = useAuth()
  const [admin, setAdmin] = useState<SupportAdmin | null>(null)
  const [conversationId, setConversationId] = useState("")
  const [messages, setMessages] = useState<SupportMessage[]>([])
  const [draft, setDraft] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  const getToken = async () => {
    const { session } = await AuthService.getSession()
    return session?.access_token || ""
  }

  const loadLocalSupportMessages = () => {
    if (!user?.id) return []

    try {
      return JSON.parse(localStorage.getItem(`support_messages_${user.id}`) || "[]")
    } catch {
      return []
    }
  }

  const saveLocalSupportMessages = (items: SupportMessage[]) => {
    if (!user?.id) return
    localStorage.setItem(`support_messages_${user.id}`, JSON.stringify(items))
  }

  const loadSupportThread = async () => {
    setIsLoading(true)
    setError("")

    try {
      let token = ""

      try {
        token = await getToken()
      } catch {
        token = ""
      }

      if (!token && authMode === "mock") {
        setAdmin(defaultSupportAdmin)
        setConversationId("")
        setMessages(loadLocalSupportMessages())
        setError("")
        return
      }

      if (!token) {
        setAdmin(defaultSupportAdmin)
        setMessages([])
        setError("Please sign in again to continue your private support conversation.")
        return
      }

      const response = await fetch("/api/support/messages", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to load support messages")
      }

      const payload = await response.json()
      setAdmin(payload.admin || defaultSupportAdmin)
      setConversationId(payload.conversation?.id || "")
      setMessages(payload.messages || [])
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load support messages")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadSupportThread()
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    const body = draft.trim()
    if (!body || isSending) return

    setDraft("")
    setIsSending(true)
    setError("")

    try {
      let token = ""

      try {
        token = await getToken()
      } catch {
        token = ""
      }

      if (!token && authMode === "mock") {
        const localMessage: SupportMessage = {
          id: `local-${Date.now()}`,
          senderId: user?.id || "local-user",
          content: body,
          timestamp: new Date().toISOString(),
          type: "text",
        }
        const nextMessages = [...messages, localMessage]
        setAdmin(defaultSupportAdmin)
        setMessages(nextMessages)
        saveLocalSupportMessages(nextMessages)
        setError("")
        return
      }

      if (!token) {
        throw new Error("Please sign in again to send your support message.")
      }

      const response = await fetch("/api/support/messages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ conversationId: conversationId || undefined, body }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Support message was not sent")
      }

      await loadSupportThread()
    } catch (error) {
      setDraft(body)
      setError(error instanceof Error ? error.message : "Support message was not sent")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50">
        <Navigation />

        <main className="container mx-auto max-w-5xl px-4 py-8">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-950">PrivMeet Official Support</h1>
              <p className="text-sm text-slate-600">Private in-app messages with the PrivMeet admin team.</p>
            </div>
          </div>

          {error && <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</div>}

          <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ShieldCheck className="h-5 w-5 text-teal-700" />
                  Official Channel
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={admin?.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{initials(admin?.name || "Support")}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-semibold text-slate-900">{admin?.name || "PrivMeet Support"}</p>
                      <BadgeCheck className="h-4 w-4 text-teal-600" />
                    </div>
                    <p className="truncate text-xs text-slate-500">{admin?.email || "Official admin team"}</p>
                  </div>
                </div>
                <div className="rounded-md border border-teal-100 bg-teal-50 p-3 text-sm text-teal-900">
                  This is separate from member messages. Use it for verification, events, safety reports, account help, and admin follow-up.
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Lock className="h-4 w-4" />
                  Only you and authorized admins can access this conversation.
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <div className="flex items-center justify-between gap-4">
                  <CardTitle className="text-lg">Support Thread</CardTitle>
                  <Badge className="bg-slate-950 text-white hover:bg-slate-950">Official</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex min-h-[560px] flex-col p-0">
                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {isLoading && (
                    <div className="flex h-full items-center justify-center text-sm text-slate-500">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading support messages...
                    </div>
                  )}
                  {!isLoading && messages.length === 0 && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                      Start a private official support thread. Your message will go directly to the admin console.
                    </div>
                  )}
                  {messages.map((message) => {
                    const mine = message.senderId === user?.id
                    return (
                      <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                            mine ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-900"
                          }`}
                        >
                          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                          <p className={`mt-1 text-[11px] ${mine ? "text-slate-300" : "text-slate-500"}`}>
                            {new Date(message.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={endRef} />
                </div>
                <div className="border-t border-slate-200 p-4">
                  <Textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Message PrivMeet official support..."
                    rows={4}
                    disabled={isSending}
                  />
                  <div className="mt-3 flex justify-end">
                    <Button onClick={handleSend} disabled={!draft.trim() || isSending}>
                      {isSending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                      Send to Support
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
