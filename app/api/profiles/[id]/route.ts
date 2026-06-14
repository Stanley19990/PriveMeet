import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { ProfileService } from "@/lib/profile-service"
import { createServerClient } from "@/lib/supabase"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const { id } = await params
  const profile = await ProfileService.getById(id)
  const { data: requester } = await createServerClient()
    .from("users")
    .select("is_admin")
    .eq("id", auth.user.id)
    .maybeSingle()
  const canViewPrivateReviewProfile = Boolean(requester?.is_admin) || auth.user.id === id

  if (
    !profile ||
    (!canViewPrivateReviewProfile && (profile.moderationStatus !== "active" || !profile.privacy.publicProfile))
  ) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true, profile })
}
