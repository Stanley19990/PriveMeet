import type { MembershipType, VerificationLevel } from "@/lib/platform-types"

const membershipRank: Record<MembershipType, number> = {
  free: 0,
  premium: 1,
  vip: 2,
  concierge: 3,
}

const verificationRank: Record<VerificationLevel, number> = {
  none: 0,
  photo: 1,
  identity: 2,
  professional: 3,
  elite: 4,
}

export function hasMembership(current: MembershipType, required: MembershipType) {
  return membershipRank[current] >= membershipRank[required]
}

export function hasVerification(current: VerificationLevel, required: VerificationLevel) {
  return verificationRank[current] >= verificationRank[required]
}

export function canStartCall(membership: MembershipType, hasAcceptedConversation: boolean) {
  return hasAcceptedConversation && hasMembership(membership, "premium")
}

export function canSendVoiceNote(membership: MembershipType) {
  return hasMembership(membership, "premium")
}

export function getVoiceNoteLimitSeconds(membership: MembershipType) {
  if (membership === "concierge" || membership === "vip") return 300
  if (membership === "premium") return 180
  return 30
}

export function canApplyForEvent(
  membership: MembershipType,
  verification: VerificationLevel,
  requiredMembership: MembershipType,
  requiredVerification: VerificationLevel,
) {
  return hasMembership(membership, requiredMembership) && hasVerification(verification, requiredVerification)
}
