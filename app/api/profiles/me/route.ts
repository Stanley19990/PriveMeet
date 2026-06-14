import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { ProfileService, updateProfileSchema } from "@/lib/profile-service"

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const profile = await ProfileService.getById(auth.user.id)
  return NextResponse.json({ success: true, profile })
}

export async function PATCH(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const parsed = updateProfileSchema.safeParse(await request.json())

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid profile update", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const profile = await ProfileService.update(auth.user.id, parsed.data)
    return NextResponse.json({ success: true, profile })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Profile update failed" }, { status: 500 })
  }
}
