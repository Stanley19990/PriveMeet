export type MembershipType = "free" | "premium" | "vip" | "concierge"
export type VerificationLevel = "none" | "photo" | "identity" | "professional" | "elite"
export type PaymentProvider = "stripe" | "paypal" | "wise" | "payoneer"
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded"

export interface VerificationState {
  photo: boolean
  identity: boolean
  professional: boolean
  income: boolean
  elite: boolean
}

export interface GiftCatalogItem {
  id: string
  name: string
  description: string
  category: "digital" | "real_world" | "luxury" | "experience" | "concierge"
  price: number
  currency: string
  imageUrl?: string
  isPremium: boolean
  requiresDelivery: boolean
}

export interface GiftOrder {
  id: string
  giftId: string
  senderId: string
  recipientId: string
  message?: string
  anonymous: boolean
  status: "draft" | "pending_acceptance" | "accepted" | "paid" | "fulfilled" | "rejected" | "refunded"
  paymentStatus: PaymentStatus
  provider?: PaymentProvider
}

export interface EliteEvent {
  id: string
  title: string
  description: string
  city: string
  venue?: string
  startsAt: string
  endsAt?: string
  price: number
  currency: string
  capacity: number
  requiresVerification: boolean
  minimumMembership: MembershipType
  status: "draft" | "published" | "closed" | "cancelled"
}

export interface EventApplication {
  id: string
  eventId: string
  userId: string
  status: "pending" | "approved" | "rejected" | "waitlisted" | "checked_in"
  ticketStatus: PaymentStatus
}

export interface ConversationCall {
  id: string
  conversationId: string
  requesterId: string
  recipientId: string
  type: "audio" | "video"
  status: "requested" | "accepted" | "declined" | "ended" | "missed"
  scheduledFor?: string
  providerRoomId?: string
}

export interface VoiceNote {
  id: string
  conversationId: string
  senderId: string
  storagePath: string
  durationSeconds: number
  mimeType: string
}
