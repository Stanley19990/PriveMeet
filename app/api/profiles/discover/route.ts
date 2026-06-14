import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { ProfileService } from "@/lib/profile-service"

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const limit = Number(new URL(request.url).searchParams.get("limit") || 24)
  const profiles = await ProfileService.discover(auth.user.id, Math.min(limit, 50))

  return NextResponse.json({ success: true, profiles })
}
