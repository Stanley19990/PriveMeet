import { NextResponse } from "next/server"
import { GiftService } from "@/lib/feature-data"

export async function GET() {
  try {
    const gifts = await GiftService.getCatalog()
    return NextResponse.json({ success: true, gifts })
  } catch (error) {
    console.error("Gift catalog error:", error)
    return NextResponse.json({ error: "Failed to load gifts" }, { status: 500 })
  }
}
