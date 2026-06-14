"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, BadgeCheck, Crown, Loader2, MessageSquare, Search, Send, Shield } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/protected-route"
import { AuthService } from "@/lib/auth-service"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface AdminUser {
  id: string
  email: string
  name: string
  avatar: string
  membershipType: string
  isVerified: boolean
  isAdmin: boolean
  moderationStatus: string
  lastSeen?: string
}

interface Contact {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  isPremium: boolean
  isVerified: boolean
  lastSeen?: string
}

interface Conversation {
  id: string
  participants: string[]
  lastMessage: {
    content: string
    timestamp: string
    senderId: string
    isRead: boolean
  }
  unreadCount: number
}

interface ThreadMessage {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: string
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

export default function AdminMessagesPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversationId, setSelectedConversationId] = useState("")
  const [selectedUserId, setSelectedUserId] = useState("")
  const [thread, setThread] = useState<ThreadMessage[]>([])
  const [query, setQuery] = useState("")
  const [draft, setDraft] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")

  const getToken = async () => {
    const { session } = await AuthService.getSession()
    return session?.access_token || ""
  }

  const contactById = useMemo(() => new Map(contacts.map((contact) => [contact.id, contact])), [contacts])
  const userById = useMemo(() => new Map(users.map((user) => [user.id, user])), [users])

  const selectedUser = selectedUserId ? userById.get(selectedUserId) : undefined
  const selectedConversation = selectedConversationId
    ? conversations.find((conversation) => conversation.id === selectedConversationId)
    : undefined
  const selectedContact =
    selectedConversation?.participants
      .map((participantId) => contactById.get(participantId))
      .find(Boolean) || selectedUser

  const loadAdminMessages = async (search = query) => {
    setIsLoading(true)
    setError("")

    try {
      const token = await getToken()
      if (!token) throw new Error("Admin session not available")

      const response = await fetch(`/api/admin/messages?q=${encodeURIComponent(search)}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to load admin messages")
      }

      const payload = await response.json()
      setUsers(payload.users || [])
      setContacts(payload.contacts || [])
      setConversations(payload.conversations || [])
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load admin messages")
    } finally {
      setIsLoading(false)
    }
  }

  const loadThread = async (conversationId: string) => {
    setThread([])
    setError("")

    try {
      const token = await getToken()
      if (!token) throw new Error("Admin session not available")

      const response = await fetch(`/api/messages?conversationId=${conversationId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Failed to load conversation")
      }

      const payload = await response.json()
      setThread(payload.messages || [])
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load conversation")
    }
  }

  useEffect(() => {
    const initialQuery = new URLSearchParams(window.location.search).get("q") || ""
    setQuery(initialQuery)
    loadAdminMessages(initialQuery)
  }, [])

  useEffect(() => {
    if (selectedConversationId) loadThread(selectedConversationId)
  }, [selectedConversationId])

  const handleSearch = async () => {
    await loadAdminMessages(query)
  }

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversationId(conversation.id)
    setSelectedUserId("")
  }

  const handleSelectUser = (user: AdminUser) => {
    const existingConversation = conversations.find((conversation) => conversation.participants.includes(user.id))
    setSelectedUserId(user.id)
    setSelectedConversationId(existingConversation?.id || "")
    if (!existingConversation) setThread([])
  }

  const handleSend = async () => {
    if (!draft.trim() || isSending) return
    if (!selectedConversationId && !selectedUserId) {
      setError("Select a user or conversation first")
      return
    }

    const body = draft.trim()
    setDraft("")
    setIsSending(true)
    setError("")

    try {
      const token = await getToken()
      if (!token) throw new Error("Admin session not available")

      const response = await fetch("/api/admin/messages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversationId: selectedConversationId || undefined,
          recipientId: selectedConversationId ? undefined : selectedUserId,
          body,
          context: "support",
        }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Message was not sent")
      }

      const payload = await response.json()
      const conversationId = payload.conversationId || selectedConversationId
      setSelectedConversationId(conversationId)
      await loadAdminMessages(query)
      await loadThread(conversationId)
    } catch (error) {
      setDraft(body)
      setError(error instanceof Error ? error.message : "Message was not sent")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <ProtectedRoute requireAdmin>
      <div className="min-h-screen bg-slate-50">
        <Navigation />

        <main className="container mx-auto px-4 py-8">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Admin Messages</h1>
              <p className="text-sm text-slate-600">Send official in-app support, event, safety, and verification messages.</p>
            </div>
          </div>

          {error && <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</div>}

          <div className="grid min-h-[640px] gap-6 lg:grid-cols-[360px_1fr]">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-slate-700" />
                  Console
                </CardTitle>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") handleSearch()
                      }}
                      placeholder="Search users"
                      className="pl-9"
                    />
                  </div>
                  <Button variant="outline" onClick={handleSearch}>
                    Search
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-700">Active Conversations</h2>
                    <Badge variant="secondary">{conversations.length}</Badge>
                  </div>
                  <div className="max-h-64 overflow-y-auto rounded-md border border-slate-200">
                    {isLoading && <div className="p-4 text-sm text-slate-500">Loading...</div>}
                    {!isLoading && conversations.length === 0 && (
                      <div className="p-4 text-sm text-slate-500">No admin conversations yet.</div>
                    )}
                    {conversations.map((conversation) => {
                      const contact = conversation.participants.map((id) => contactById.get(id)).find(Boolean)
                      return (
                        <button
                          key={conversation.id}
                          onClick={() => handleSelectConversation(conversation)}
                          className={`block w-full border-b border-slate-100 p-3 text-left hover:bg-slate-50 ${
                            selectedConversationId === conversation.id ? "bg-slate-100" : ""
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={contact?.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{initials(contact?.name || "User")}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <p className="truncate text-sm font-medium text-slate-900">{contact?.name || "Member"}</p>
                                {conversation.unreadCount > 0 && <Badge>{conversation.unreadCount}</Badge>}
                              </div>
                              <p className="truncate text-xs text-slate-500">{conversation.lastMessage.content}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </section>

                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-700">Users</h2>
                    <Badge variant="secondary">{users.length}</Badge>
                  </div>
                  <div className="max-h-72 overflow-y-auto rounded-md border border-slate-200">
                    {users.map((user) => (
                      <button
                        key={user.id}
                        onClick={() => handleSelectUser(user)}
                        className={`block w-full border-b border-slate-100 p-3 text-left hover:bg-slate-50 ${
                          selectedUserId === user.id ? "bg-slate-100" : ""
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{initials(user.name)}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
                              {user.isVerified && <BadgeCheck className="h-4 w-4 text-teal-600" />}
                              {user.membershipType !== "free" && <Crown className="h-4 w-4 text-amber-500" />}
                            </div>
                            <p className="truncate text-xs text-slate-500">{user.email}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="border-b border-slate-200">
                {selectedContact ? (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={selectedContact.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{initials(selectedContact.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{selectedContact.name}</CardTitle>
                        <p className="text-xs text-slate-500">
                          {"email" in selectedContact ? selectedContact.email : "Official in-app conversation"}
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-slate-900 text-white">Official Support</Badge>
                  </div>
                ) : (
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageSquare className="h-5 w-5" />
                    Select a user or conversation
                  </CardTitle>
                )}
              </CardHeader>
              <CardContent className="flex min-h-[560px] flex-col p-0">
                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {!selectedContact && (
                    <div className="flex h-full items-center justify-center text-center text-sm text-slate-500">
                      Choose a member from the left to begin an official support conversation.
                    </div>
                  )}
                  {selectedContact && thread.length === 0 && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                      No messages in this thread yet. Your first message will create the in-app conversation.
                    </div>
                  )}
                  {thread.map((message) => (
                    <div key={message.id} className="rounded-md border border-slate-200 bg-white p-3">
                      <div className="mb-1 flex items-center justify-between gap-3">
                        <Badge variant={message.senderId === selectedUserId ? "outline" : "secondary"}>
                          {message.senderId === selectedUserId ? "User" : "Admin"}
                        </Badge>
                        <span className="text-xs text-slate-500">{new Date(message.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="whitespace-pre-wrap text-sm text-slate-800">{message.content}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-200 p-4">
                  <Textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Write an official in-app message..."
                    rows={4}
                    disabled={!selectedContact || isSending}
                  />
                  <div className="mt-3 flex justify-end">
                    <Button onClick={handleSend} disabled={!selectedContact || !draft.trim() || isSending}>
                      {isSending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                      Send In-App Message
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
