import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { CallService, createCallRequestSchema } from "@/lib/feature-data"
import { rateLimit, rateLimitResponse } from "@/lib/rate-limit"

export async function GET(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const callId = request.nextUrl.searchParams.get("callId") || ""
  if (!callId) {
    return NextResponse.json({ error: "Missing call id" }, { status: 400 })
  }

  try {
    const call = await CallService.getCall(auth.user.id, callId)
    return NextResponse.json({ success: true, call })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to load call" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const limit = rateLimit(request, "calls:request", 10, 60 * 1000)
  if (!limit.allowed) return rateLimitResponse(limit.resetAt)

  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const parsed = createCallRequestSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid call request", details: parsed.error.flatten() }, { status: 400 })
    }

    const call = await CallService.requestCall(auth.user.id, parsed.data)

    return NextResponse.json({ success: true, call })
  } catch (error) {
    console.error("Call request error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to request call" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const body = await request.json()
    const callId = String(body.callId || "")
    const status = String(body.status || "")

    if (!callId || !["accepted", "declined", "ended", "missed"].includes(status)) {
      return NextResponse.json({ error: "Invalid call update" }, { status: 400 })
    }

    const call = await CallService.updateCallStatus(auth.user.id, callId, status as "accepted" | "declined" | "ended" | "missed")
    return NextResponse.json({ success: true, call })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to update call" }, { status: 500 })
  }
}
