import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/admin-auth"
import { GiftService, upsertGiftCatalogSchema } from "@/lib/feature-data"

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const catalog = await GiftService.listAdminCatalog()
    const orders = await GiftService.listAdminOrders()
    return NextResponse.json({ success: true, catalog, orders })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to load gifts" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const parsed = upsertGiftCatalogSchema.safeParse(await request.json())

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid gift catalog item", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const gift = await GiftService.upsertCatalog(parsed.data)
    return NextResponse.json({ success: true, gift })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to save gift" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await requireAdmin(request)

  if (!admin.user) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const body = await request.json()
  const orderId = String(body.orderId || "")
  const status = String(body.status || "")
  const paymentStatus = body.paymentStatus ? String(body.paymentStatus) : undefined

  if (!orderId || !["pending_acceptance", "accepted", "paid", "fulfilled", "rejected", "refunded"].includes(status)) {
    return NextResponse.json({ error: "Invalid gift order update" }, { status: 400 })
  }

  if (paymentStatus && !["pending", "paid", "failed", "refunded"].includes(paymentStatus)) {
    return NextResponse.json({ error: "Invalid gift order update" }, { status: 400 })
  }

  try {
    const order = await GiftService.updateOrderStatus(orderId, status, paymentStatus)
    return NextResponse.json({ success: true, order })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Failed to update order" }, { status: 500 })
  }
}
