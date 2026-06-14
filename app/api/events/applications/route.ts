import { type NextRequest, NextResponse } from "next/server"
import { createEventApplicationSchema, EventService } from "@/lib/feature-data"

export async function POST(request: NextRequest) {
  try {
    const parsed = createEventApplicationSchema.safeParse(await request.json())

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid event application", details: parsed.error.flatten() }, { status: 400 })
    }

    const application = await EventService.apply(parsed.data)

    if (!application) {
      return NextResponse.json({ error: "Event application could not be created" }, { status: 500 })
    }

    return NextResponse.json({ success: true, application })
  } catch (error) {
    console.error("Event application error:", error)
    return NextResponse.json({ error: "Failed to create event application" }, { status: 500 })
  }
}
