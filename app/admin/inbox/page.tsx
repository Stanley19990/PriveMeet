"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { useEffect, useState } from "react"
import { Search, Mail, Archive, Reply, AlertTriangle, MessageSquare, Phone, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

interface Message {
  id: string
  type: "contact" | "report" | "support"
  subject: string
  content: string
  senderName: string
  senderEmail: string
  status: "unread" | "read" | "replied" | "archived"
  priority: "high" | "medium" | "low"
  timestamp: string
  category?: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    type: "report",
    subject: "Inappropriate User Behavior",
    content:
      "I want to report a user who has been sending inappropriate messages and making me uncomfortable. Their profile name is @luxurylifestyle23. They have been persistent despite me asking them to stop.",
    senderName: "Sarah Johnson",
    senderEmail: "sarah.j@email.com",
    status: "unread",
    priority: "high",
    timestamp: "2024-01-10T14:30:00Z",
    category: "harassment",
  },
  {
    id: "2",
    type: "contact",
    subject: "Question about Premium Features",
    content:
      "Hi, I'm interested in upgrading to premium but I have some questions about the features included. Can someone explain the difference between the 3-month and 6-month plans?",
    senderName: "Michael Chen",
    senderEmail: "m.chen@email.com",
    status: "read",
    priority: "medium",
    timestamp: "2024-01-10T12:15:00Z",
  },
  {
    id: "3",
    type: "support",
    subject: "Payment Issue",
    content:
      "I tried to purchase a premium subscription but my payment failed. I've been charged but don't have access to premium features. Please help resolve this issue.",
    senderName: "Emma Wilson",
    senderEmail: "emma.w@email.com",
    status: "unread",
    priority: "high",
    timestamp: "2024-01-10T11:45:00Z",
  },
  {
    id: "4",
    type: "contact",
    subject: "Feature Request",
    content:
      "Would it be possible to add a video chat feature? I think it would be great for users to have face-to-face conversations before meeting in person.",
    senderName: "David Rodriguez",
    senderEmail: "d.rodriguez@email.com",
    status: "replied",
    priority: "low",
    timestamp: "2024-01-09T16:20:00Z",
  },
  {
    id: "5",
    type: "report",
    subject: "Fake Profile Detected",
    content:
      "I believe user @millionaire_mike is using fake photos. The images look like stock photos and the profile seems too good to be true.",
    senderName: "Lisa Thompson",
    senderEmail: "lisa.t@email.com",
    status: "read",
    priority: "medium",
    timestamp: "2024-01-09T13:10:00Z",
    category: "fake_profile",
  },
]

export default function AdminInbox() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")
  const [replyText, setReplyText] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [inboxError, setInboxError] = useState("")
  const [replyNotice, setReplyNotice] = useState("")

  const mapInboxMessage = (message: any): Message => ({
    id: String(message.id),
    type: message.type || "contact",
    subject: message.subject || "No subject",
    content: message.content || "",
    senderName: message.sender_name || "Unknown sender",
    senderEmail: message.sender_email || "",
    status: message.status || "unread",
    priority: message.priority || "medium",
    timestamp: message.created_at || new Date().toISOString(),
    category: message.category || undefined,
  })

  const getAccessToken = async () => {
    const { session } = await AuthService.getSession()
    return session?.access_token || ""
  }

  useEffect(() => {
    let mounted = true

    const loadInbox = async () => {
      setIsLoading(true)
      setInboxError("")

      try {
        const token = await getAccessToken()
        if (!token) {
          throw new Error("Admin session not available")
        }

        const response = await fetch("/api/admin/inbox", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (!response.ok) {
          const payload = await response.json().catch(() => null)
          throw new Error(payload?.error || "Failed to load admin inbox")
        }

        const payload = await response.json()
        const liveMessages: Message[] = Array.isArray(payload.messages) ? payload.messages.map(mapInboxMessage) : []

        if (mounted) {
          setMessages(liveMessages)
          setSelectedMessage((current) =>
            current ? liveMessages.find((message) => message.id === current.id) || null : null,
          )
        }
      } catch (error) {
        if (mounted) {
          setInboxError(error instanceof Error ? error.message : "Failed to load admin inbox")
        }
      } finally {
        if (mounted) {
          setIsLoading(false)
        }
      }
    }

    loadInbox()

    return () => {
      mounted = false
    }
  }, [])

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.senderName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || message.status === filterStatus
    const matchesType = filterType === "all" || message.type === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  const updateMessageStatus = async (messageId: string, status: Message["status"]) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status } : msg)))
    setSelectedMessage((prev) => (prev?.id === messageId ? { ...prev, status } : prev))

    try {
      const token = await getAccessToken()
      if (!token) return

      await fetch("/api/admin/inbox", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: messageId, status }),
      })
    } catch {
      setInboxError("The inbox update was saved locally but could not be synced.")
    }
  }

  const handleMarkAsRead = (messageId: string) => {
    updateMessageStatus(messageId, "read")
  }

  const handleReply = async (messageId: string) => {
    if (!replyText.trim()) return

    setReplyNotice("")
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "replied" as const } : msg)))
    setSelectedMessage((prev) => (prev?.id === messageId ? { ...prev, status: "replied" as const } : prev))
    const reply = replyText
    setReplyText("")

    try {
      const token = await getAccessToken()
      if (!token) {
        throw new Error("Admin session not available")
      }

      const response = await fetch("/api/admin/inbox", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: messageId, reply }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Reply could not be saved")
      }

      const payload = await response.json()
      setReplyNotice(
        payload.inAppMessage
          ? "Reply saved and delivered to the user's in-app messages."
          : "Reply saved. No matching user account was found for in-app delivery.",
      )
    } catch (error) {
      setInboxError(error instanceof Error ? error.message : "Reply could not be saved")
    }
  }

  const handleArchive = (messageId: string) => {
    updateMessageStatus(messageId, "archived")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "report":
        return <AlertTriangle className="h-4 w-4" />
      case "support":
        return <Phone className="h-4 w-4" />
      case "contact":
        return <MessageSquare className="h-4 w-4" />
      default:
        return <Mail className="h-4 w-4" />
    }
  }

  const unreadCount = messages.filter((msg) => msg.status === "unread").length

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />

        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-600 bg-clip-text text-transparent">
                Admin Inbox
              </h1>
              <p className="text-gray-600">
                Manage contact messages, reports, and support requests
                {unreadCount > 0 && <Badge className="ml-2 bg-red-100 text-red-800">{unreadCount} unread</Badge>}
              </p>
            </div>
          </div>

          {inboxError && (
            <div className="mb-6 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {inboxError}
            </div>
          )}

          {replyNotice && (
            <div className="mb-6 rounded-md border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
              {replyNotice}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Message List */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search messages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="unread">Unread</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="replied">Replied</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="contact">Contact</SelectItem>
                        <SelectItem value="report">Report</SelectItem>
                        <SelectItem value="support">Support</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>

                <CardContent className="p-0">
                  <div className="max-h-96 overflow-y-auto">
                    {isLoading && <div className="p-4 text-sm text-gray-500">Loading inbox...</div>}
                    {!isLoading && filteredMessages.length === 0 && (
                      <div className="p-4 text-sm text-gray-500">No messages match this view.</div>
                    )}
                    {!isLoading && filteredMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedMessage?.id === message.id ? "bg-blue-50 border-l-4 border-l-blue-600" : ""
                        } ${message.status === "unread" ? "bg-blue-25" : ""}`}
                        onClick={() => {
                          setSelectedMessage(message)
                          if (message.status === "unread") {
                            handleMarkAsRead(message.id)
                          }
                        }}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(message.type)}
                            <span className="font-medium text-sm capitalize">{message.type}</span>
                            {message.status === "unread" && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                          </div>
                          <Badge className={getPriorityColor(message.priority)}>{message.priority}</Badge>
                        </div>

                        <h3 className="font-semibold text-sm mb-1 line-clamp-1">{message.subject}</h3>
                        <p className="text-xs text-gray-600 mb-2">From: {message.senderName}</p>
                        <p className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Message Detail */}
            <div className="lg:col-span-2">
              {selectedMessage ? (
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-3 mb-2">
                          {getTypeIcon(selectedMessage.type)}
                          {selectedMessage.subject}
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>From: {selectedMessage.senderName}</span>
                          <span>({selectedMessage.senderEmail})</span>
                          <Badge className={getPriorityColor(selectedMessage.priority)}>
                            {selectedMessage.priority} priority
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleArchive(selectedMessage.id)}>
                          <Archive className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <p className="whitespace-pre-wrap">{selectedMessage.content}</p>
                    </div>

                    {selectedMessage.type === "report" && (
                      <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
                        <h4 className="font-semibold text-red-800 mb-2">Report Actions</h4>
                        <div className="flex gap-2">
                          <Button size="sm" variant="destructive">
                            Investigate User
                          </Button>
                          <Button size="sm" variant="outline">
                            Request More Info
                          </Button>
                          <Button size="sm" variant="outline">
                            Mark Resolved
                          </Button>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h4 className="font-semibold">Reply to {selectedMessage.senderName}</h4>
                        <Link href={`/admin/messages?q=${encodeURIComponent(selectedMessage.senderEmail)}`}>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Open In-App Chat
                          </Button>
                        </Link>
                      </div>
                      <Textarea
                        placeholder="Type your reply here..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={4}
                      />
                      <div className="flex gap-2">
                        <Button onClick={() => handleReply(selectedMessage.id)} disabled={!replyText.trim()}>
                          <Reply className="h-4 w-4 mr-2" />
                          Send Reply
                        </Button>
                        <Button variant="outline">Save Draft</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-12 text-center">
                    <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">Select a message to view</h3>
                    <p className="text-gray-500">Choose a message from the list to read and respond</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
