import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { createGiftOrderSchema, GiftService } from "@/lib/feature-data"

export async function POST(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  try {
    const parsed = createGiftOrderSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid gift order", details: parsed.error.flatten() }, { status: 400 })
    }

    const order = await GiftService.createOrder(auth.user.id, parsed.data)

    if (!order) {
      return NextResponse.json({ error: "Gift order could not be created" }, { status: 500 })
    }

    return NextResponse.json({ success: true, order })
  } catch (error) {
    console.error("Gift order error:", error)
    return NextResponse.json({ error: "Failed to create gift order" }, { status: 500 })
  }
}
