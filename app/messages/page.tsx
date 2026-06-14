"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AuthService } from "@/lib/auth-service"
import { supabase } from "@/lib/supabase"
import { Send, Paperclip, ImageIcon, Mic, Crown, Lock, Phone, MoreVertical, Search, Filter, Video } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useNotifications } from "@/contexts/notification-context"

interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: Date
  type: "text" | "image" | "video" | "audio" | "file"
  fileUrl?: string
  fileName?: string
  isRead: boolean
  deliveryStatus?: "sent" | "delivered" | "read"
  deliveredAt?: Date
  readAt?: Date
}

interface Conversation {
  id: string
  participants: string[]
  lastMessage: Message
  unreadCount: number
  isPremium: boolean
}

interface Contact {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  isPremium: boolean
  lastSeen?: Date
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showPaymentSelection, setShowPaymentSelection] = useState(false)
  const [pendingAction, setPendingAction] = useState<string | null>(null)
  const [contacts, setContacts] = useState<Contact[]>([])
  const [isLoadingMessages, setIsLoadingMessages] = useState(true)
  const [messageError, setMessageError] = useState("")
  const [isRecordingVoice, setIsRecordingVoice] = useState(false)
  const [isRequestingCall, setIsRequestingCall] = useState<"audio" | "video" | null>(null)
  const [voiceNoteUrls, setVoiceNoteUrls] = useState<Record<string, string>>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const voiceChunksRef = useRef<Blob[]>([])
  const voiceStartedAtRef = useRef<number>(0)

  const { user, isPremium } = useAuth()
  const { addNotification } = useNotifications()

  const mapApiMessage = (message: any): Message => ({
      id: String(message.id),
      senderId: message.senderId,
      receiverId: message.receiverId || "",
      content: message.content || "",
      timestamp: new Date(message.timestamp),
      type: message.type || "text",
      fileUrl: message.fileUrl,
      fileName: message.fileName,
      isRead: Boolean(message.isRead),
      deliveryStatus: message.deliveryStatus || (message.isRead ? "read" : "delivered"),
      deliveredAt: message.deliveredAt ? new Date(message.deliveredAt) : undefined,
      readAt: message.readAt ? new Date(message.readAt) : undefined,
    })

  useEffect(() => {
    let mounted = true

    const loadConversations = async () => {
      setIsLoadingMessages(true)
      setMessageError("")

      try {
        const { session } = await AuthService.getSession()
        if (!session?.access_token) {
          throw new Error("Sign in again to load messages")
        }

        const response = await fetch("/api/messages", {
          headers: { Authorization: `Bearer ${session.access_token}` },
        })

        if (!response.ok) {
          const payload = await response.json().catch(() => null)
          throw new Error(payload?.error || "Failed to load conversations")
        }

        const payload = await response.json()
        const liveConversations: Conversation[] = (payload.conversations || []).map((conversation: any) => ({
          id: conversation.id,
          participants: conversation.participants || [],
          lastMessage: mapApiMessage(conversation.lastMessage),
          unreadCount: conversation.unreadCount || 0,
          isPremium: Boolean(conversation.isPremium),
        }))
        const liveContacts: Contact[] = (payload.contacts || []).map((contact: any) => ({
          id: contact.id,
          name: contact.name,
          avatar: contact.avatar || "/placeholder.svg",
          isOnline: Boolean(contact.isOnline),
          isPremium: Boolean(contact.isPremium),
          lastSeen: contact.lastSeen ? new Date(contact.lastSeen) : undefined,
        }))

        if (mounted) {
          setConversations(liveConversations)
          setContacts(liveContacts)
        }
      } catch (error) {
        if (mounted) {
          setMessageError(error instanceof Error ? error.message : "Failed to load conversations")
          setContacts([])
        }
      } finally {
        if (mounted) {
          setIsLoadingMessages(false)
        }
      }
    }

    loadConversations()

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    let mounted = true

    if (selectedConversation) {
      const loadThread = async () => {
        try {
          const { session } = await AuthService.getSession()
          if (!session?.access_token) return

          const response = await fetch(`/api/messages?conversationId=${selectedConversation}`, {
            headers: { Authorization: `Bearer ${session.access_token}` },
          })

          if (!response.ok) {
            const payload = await response.json().catch(() => null)
            throw new Error(payload?.error || "Failed to load conversation")
          }

          const payload = await response.json()
          const liveMessages: Message[] = (payload.messages || []).map((message: any) => ({
            id: String(message.id),
            senderId: message.senderId,
            receiverId: message.receiverId || "",
            content: message.content || "",
            timestamp: new Date(message.timestamp),
            type: message.type || "text",
            fileUrl: message.fileUrl,
            fileName: message.fileName,
            isRead: Boolean(message.isRead),
            deliveryStatus: message.deliveryStatus || (message.isRead ? "read" : "delivered"),
            deliveredAt: message.deliveredAt ? new Date(message.deliveredAt) : undefined,
            readAt: message.readAt ? new Date(message.readAt) : undefined,
          }))

          if (mounted) {
            setMessages(liveMessages)
            setConversations((prev) =>
              prev.map((conversation) =>
                conversation.id === selectedConversation ? { ...conversation, unreadCount: 0 } : conversation,
              ),
            )
          }
        } catch (error) {
          if (mounted) setMessageError(error instanceof Error ? error.message : "Failed to load conversation")
        }
      }

      loadThread()
    } else {
      setMessages([])
    }

    return () => {
      mounted = false
    }
  }, [selectedConversation])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    let cancelled = false

    const loadVoiceNoteUrls = async () => {
      if (!selectedConversation) return

      const voiceMessages = messages.filter((message) => message.type === "audio" && message.fileUrl && !voiceNoteUrls[message.id])
      if (voiceMessages.length === 0) return

      try {
        const { session } = await AuthService.getSession()
        if (!session?.access_token) return

        const loadedEntries = await Promise.all(
          voiceMessages.map(async (message) => {
            const params = new URLSearchParams({
              conversationId: selectedConversation,
              storagePath: message.fileUrl || "",
            })
            const response = await fetch(`/api/messages/voice-notes?${params.toString()}`, {
              headers: { Authorization: `Bearer ${session.access_token}` },
            })
            if (!response.ok) return null
            const payload = await response.json().catch(() => null)
            return payload?.signedUrl ? [message.id, payload.signedUrl] as const : null
          }),
        )

        if (!cancelled) {
          setVoiceNoteUrls((prev) => ({
            ...prev,
            ...Object.fromEntries(loadedEntries.filter(Boolean) as Array<readonly [string, string]>),
          }))
        }
      } catch {
        if (!cancelled) setMessageError("Some voice notes could not be loaded.")
      }
    }

    loadVoiceNoteUrls()

    return () => {
      cancelled = true
    }
  }, [messages, selectedConversation, voiceNoteUrls])

  const handlePremiumAction = (action: string) => {
    if (!isPremium) {
      setPendingAction(action)
      setShowPaymentSelection(true)
      return
    }

    // Execute the premium action
    executeAction(action)
  }

  const executeAction = async (action: string) => {
    switch (action) {
      case "video_call":
        await requestCall("video")
        break
      case "voice_call":
        await requestCall("audio")
        break
      case "send_file":
        fileInputRef.current?.click()
        break
      case "send_media":
        fileInputRef.current?.click()
        break
      default:
        break
    }
  }

  const requestCall = async (type: "audio" | "video") => {
    if (!selectedConversation) return

    setIsRequestingCall(type)
    setMessageError("")

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) throw new Error("Sign in again to start a call")

      const response = await fetch("/api/calls/request", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ conversationId: selectedConversation, type }),
      })

      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(payload?.error || "Call request could not be created")
      }

      addNotification({
        type: "system",
        title: type === "video" ? "Video call requested" : "Audio call requested",
        message: "The member will receive your private call request.",
        priority: "medium",
        actionUrl: payload.call?.id ? `/calls/${payload.call.id}` : "/messages",
      })

      const callMessage: Message = {
        id: payload.call?.id || Date.now().toString(),
        senderId: user?.id || "user",
        receiverId: selectedConversation,
        content: `${type === "video" ? "Video" : "Audio"} call requested`,
        timestamp: new Date(),
        type: "text",
        isRead: true,
        deliveryStatus: "delivered",
      }

      setMessages((prev) => [...prev, callMessage])
      setConversations((prev) =>
        prev.map((conv) => (conv.id === selectedConversation ? { ...conv, lastMessage: callMessage } : conv)),
      )
    } catch (error) {
      setMessageError(error instanceof Error ? error.message : "Call request could not be created")
    } finally {
      setIsRequestingCall(null)
    }
  }

  const handlePaymentMethodSelect = (method: string) => {
    const paymentRoutes = {
      stripe: "/payment/subscription?method=stripe",
      paypal: "/payment/subscription?method=paypal",
      payoneer: "/payment/subscription?method=payoneer",
      wise: "/payment/subscription?method=wise",
    }

    // Store pending action for after payment
    sessionStorage.setItem("pendingAction", pendingAction || "")

    // Redirect to payment page
    window.location.href = paymentRoutes[method as keyof typeof paymentRoutes] || "/payment/subscription"
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedConversation) return

    if (!isPremium) {
      handlePremiumAction("send_message")
      return
    }

    const optimisticMessage: Message = {
      id: Date.now().toString(),
      senderId: user?.id || "user",
      receiverId: selectedConversation,
      content: newMessage,
      timestamp: new Date(),
      type: "text",
      isRead: false,
      deliveryStatus: "sent",
    }

    setMessages((prev) => [...prev, optimisticMessage])
    setNewMessage("")

    setConversations((prev) =>
      prev.map((conv) => (conv.id === selectedConversation ? { ...conv, lastMessage: optimisticMessage } : conv)),
    )

    try {
      const { session } = await AuthService.getSession()
      if (!session?.access_token) {
        throw new Error("Sign in again to send messages")
      }

      const response = await fetch("/api/messages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ conversationId: selectedConversation, body: optimisticMessage.content, type: "text" }),
      })

      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error || "Message was not sent")
      }

      const payload = await response.json().catch(() => null)
      if (payload?.message) {
        const confirmedMessage = mapApiMessage(payload.message)
        setMessages((prev) => prev.map((item) => (item.id === optimisticMessage.id ? confirmedMessage : item)))
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === selectedConversation ? { ...conv, lastMessage: confirmedMessage, unreadCount: 0 } : conv,
          ),
        )
      }
    } catch (error) {
      setMessageError(error instanceof Error ? error.message : "Message was not sent")
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedConversation) return

    if (!isPremium) {
      handlePremiumAction("send_file")
      return
    }

    const message: Message = {
      id: Date.now().toString(),
      senderId: "user",
      receiverId: selectedConversation,
      content: `Sent a file: ${file.name}`,
      timestamp: new Date(),
      type: file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "file",
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      isRead: false,
      deliveryStatus: "sent",
    }

    setMessages((prev) => [...prev, message])
    addNotification({
      type: "message",
      title: "File uploaded",
      message: "Your attachment was added to the conversation.",
      priority: "low",
      actionUrl: "/messages",
    })
  }

  const handleVoiceNote = async () => {
    if (!selectedConversation) return

    if (!isPremium) {
      handlePremiumAction("voice_note")
      return
    }

    if (isRecordingVoice) {
      mediaRecorderRef.current?.stop()
      return
    }

    if (!supabase) {
      setMessageError("Supabase is not configured for voice-note uploads.")
      return
    }

    try {
      const storageClient = supabase
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      voiceChunksRef.current = []
      voiceStartedAtRef.current = Date.now()

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) voiceChunksRef.current.push(event.data)
      }

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop())
        setIsRecordingVoice(false)

        try {
          const blob = new Blob(voiceChunksRef.current, { type: recorder.mimeType || "audio/webm" })
          const mimeType = blob.type || "audio/webm"
          const durationSeconds = Math.max(1, Math.round((Date.now() - voiceStartedAtRef.current) / 1000))
          const { session } = await AuthService.getSession()

          if (!session?.access_token || !user?.id) {
            throw new Error("Sign in again to send a voice note")
          }

          const storagePath = `${user.id}/${selectedConversation}/${Date.now()}.webm`
          const { error: uploadError } = await storageClient.storage.from("voice-notes").upload(storagePath, blob, {
            contentType: mimeType,
            upsert: false,
          })

          if (uploadError) {
            throw new Error(uploadError.message)
          }

          const response = await fetch("/api/messages/voice-notes", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${session.access_token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              conversationId: selectedConversation,
              storagePath,
              durationSeconds,
              mimeType,
            }),
          })

          if (!response.ok) {
            const payload = await response.json().catch(() => null)
            throw new Error(payload?.error || "Voice note was not saved")
          }

          const voiceMessage: Message = {
            id: Date.now().toString(),
            senderId: user.id,
            receiverId: selectedConversation,
            content: `Voice note (${durationSeconds}s)`,
            timestamp: new Date(),
            type: "audio",
            fileUrl: storagePath,
            isRead: false,
            deliveryStatus: "sent",
          }

          setMessages((prev) => [...prev, voiceMessage])
          setConversations((prev) =>
            prev.map((conv) => (conv.id === selectedConversation ? { ...conv, lastMessage: voiceMessage } : conv)),
          )
        } catch (error) {
          setMessageError(error instanceof Error ? error.message : "Voice note was not saved")
        }
      }

      mediaRecorderRef.current = recorder
      recorder.start()
      setIsRecordingVoice(true)
    } catch (error) {
      setIsRecordingVoice(false)
      setMessageError(error instanceof Error ? error.message : "Microphone permission was not granted")
    }
  }

  const getContactById = (id: string) => {
    return contacts.find((contact) => contact.id === id)
  }

  const getConversationContact = (conversationId: string) => {
    const conversation = conversations.find((item) => item.id === conversationId)
    const currentUserId = user?.id || "user"
    const contactId = conversation?.participants.find((participant) => participant !== currentUserId && participant !== "user")
    return contactId ? getContactById(contactId) : undefined
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const PaymentMethodSelection = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Crown className="mr-2 h-5 w-5 text-yellow-500" />
            Premium Feature
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <Lock className="h-4 w-4" />
            <AlertDescription>
              This feature requires a premium subscription. Choose a payment method to upgrade.
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => handlePaymentMethodSelect("stripe")}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center"
            >
              <div className="font-semibold">Stripe</div>
              <div className="text-xs text-gray-500">Card Payment</div>
            </Button>

            <Button
              onClick={() => handlePaymentMethodSelect("paypal")}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center"
            >
              <div className="font-semibold">PayPal</div>
              <div className="text-xs text-gray-500">PayPal Account</div>
            </Button>

            <Button
              onClick={() => handlePaymentMethodSelect("payoneer")}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center"
            >
              <div className="font-semibold">Payoneer</div>
              <div className="text-xs text-gray-500">Global Payments</div>
            </Button>

            <Button
              onClick={() => handlePaymentMethodSelect("wise")}
              variant="outline"
              className="h-16 flex flex-col items-center justify-center"
            >
              <div className="font-semibold">Wise</div>
              <div className="text-xs text-gray-500">Bank Transfer</div>
            </Button>
          </div>

          <Button
            onClick={() => {
              setShowPaymentSelection(false)
              setPendingAction(null)
            }}
            variant="ghost"
            className="w-full"
          >
            Cancel
          </Button>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {messageError && (
          <Alert className="mb-6 border-amber-200 bg-amber-50 text-amber-900">
            <AlertDescription>{messageError}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Messages
                <Badge variant={isPremium ? "default" : "secondary"}>
                  {isPremium ? <Crown className="w-3 h-3 mr-1" /> : <Lock className="w-3 h-3 mr-1" />}
                  {isPremium ? "Premium" : "Free"}
                </Badge>
              </CardTitle>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search conversations..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1 max-h-96 overflow-y-auto">
                {isLoadingMessages && <div className="p-4 text-sm text-gray-500">Loading conversations...</div>}
                {!isLoadingMessages && conversations.length === 0 && (
                  <div className="p-4 text-sm text-gray-500">No conversations yet.</div>
                )}
                {conversations.map((conversation) => {
                  const contact = getConversationContact(conversation.id)
                  if (!contact) return null

                  return (
                    <div
                      key={conversation.id}
                      className={`p-4 cursor-pointer hover:bg-gray-50 border-b ${
                        selectedConversation === conversation.id ? "bg-blue-50" : ""
                      }`}
                      onClick={() => setSelectedConversation(conversation.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar>
                            <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {contact.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          {contact.isOnline && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                          {contact.isPremium && <Crown className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium truncate">{contact.name}</h3>
                            <span className="text-xs text-gray-500">
                              {formatTime(conversation.lastMessage.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{conversation.lastMessage.content}</p>
                        </div>
                        {conversation.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <CardHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {(() => {
                        const contact = getConversationContact(selectedConversation)
                        return contact ? (
                          <>
                            <div className="relative">
                              <Avatar>
                                <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {contact.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              {contact.isOnline && (
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium flex items-center">
                                {contact.name}
                                {contact.isPremium && <Crown className="ml-2 w-4 h-4 text-yellow-500" />}
                              </h3>
                              <p className="text-sm text-gray-500">
                                {contact.isOnline ? "Online" : `Last seen ${contact.lastSeen?.toLocaleTimeString()}`}
                              </p>
                            </div>
                          </>
                        ) : null
                      })()}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePremiumAction("voice_call")}
                        disabled={!isPremium || Boolean(isRequestingCall)}
                        title="Request audio call"
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePremiumAction("video_call")}
                        disabled={!isPremium || Boolean(isRequestingCall)}
                        title="Request video call"
                      >
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {!isPremium && (
                    <Alert className="mb-4">
                      <Lock className="h-4 w-4" />
                      <AlertDescription>
                        Upgrade to Premium to send unlimited messages and access all features.
                        <Button
                          variant="link"
                          className="p-0 ml-2 h-auto"
                          onClick={() => setShowPaymentSelection(true)}
                        >
                          Upgrade Now
                        </Button>
                      </AlertDescription>
                    </Alert>
                  )}

                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === (user?.id || "user") ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.senderId === (user?.id || "user") ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
                        }`}
                      >
                        {message.type === "text" && <p>{message.content}</p>}
                        {message.type === "image" && (
                          <div>
                            <img
                              src={message.fileUrl || "/placeholder.svg"}
                              alt="Shared image"
                              className="rounded max-w-full h-auto"
                            />
                            <p className="text-xs mt-1 opacity-75">{message.fileName}</p>
                          </div>
                        )}
                        {message.type === "file" && (
                          <div className="flex items-center space-x-2">
                            <Paperclip className="h-4 w-4" />
                            <span className="text-sm">{message.fileName}</span>
                          </div>
                        )}
                        {message.type === "audio" && (
                          <div className="space-y-2">
                            {voiceNoteUrls[message.id] ? (
                              <audio controls src={voiceNoteUrls[message.id]} className="max-w-full" />
                            ) : (
                              <div className="text-sm opacity-80">Loading voice note...</div>
                            )}
                            <div className="flex items-center space-x-2">
                            <Mic className="h-4 w-4" />
                            <span className="text-sm">{message.content}</span>
                            </div>
                          </div>
                        )}
                        <p className="text-xs mt-1 opacity-75">
                          {formatTime(message.timestamp)}
                          {message.senderId === (user?.id || "user") && (
                            <span className="ml-2 capitalize">{message.deliveryStatus || "sent"}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-200 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </CardContent>

                {/* Message Input */}
                <div className="border-t p-4">
                  <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => handlePremiumAction("send_file")}
                        disabled={!isPremium}
                      >
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => handlePremiumAction("send_media")}
                        disabled={!isPremium}
                      >
                        <ImageIcon className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant={isRecordingVoice ? "destructive" : "outline"}
                        size="icon"
                        onClick={handleVoiceNote}
                        disabled={!isPremium}
                      >
                        <Mic className="h-4 w-4" />
                      </Button>
                    </div>
                    <Input
                      placeholder={isPremium ? "Type a message..." : "Upgrade to Premium to send messages"}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      disabled={!isPremium}
                      className="flex-1"
                    />
                    <Button type="submit" disabled={!isPremium || !newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </main>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileUpload}
        accept="image/*,video/*,.pdf,.doc,.docx"
      />

      {showPaymentSelection && <PaymentMethodSelection />}

      <Footer />
    </div>
  )
}
