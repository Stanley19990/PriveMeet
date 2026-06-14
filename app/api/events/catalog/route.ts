import { type NextRequest, NextResponse } from "next/server"
import { EventService } from "@/lib/feature-data"

export async function GET(request: NextRequest) {
  try {
    const city = new URL(request.url).searchParams.get("city") || undefined
    const events = await EventService.listPublishedEvents(city)
    return NextResponse.json({ success: true, events })
  } catch (error) {
    console.error("Event catalog error:", error)
    return NextResponse.json({ error: "Failed to load events" }, { status: 500 })
  }
}
