import { type NextRequest, NextResponse } from "next/server"
import { getAuthenticatedUser } from "@/lib/api-auth"
import { EventService, createEventSubmissionSchema } from "@/lib/feature-data"

export async function POST(request: NextRequest) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return NextResponse.json({ error: auth.error }, { status: 401 })
  }

  const parsed = createEventSubmissionSchema.safeParse(await request.json())

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event submission", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const event = await EventService.submitEvent(auth.user.id, parsed.data)
    return NextResponse.json({ success: true, event })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to submit event" },
      { status: 500 },
    )
  }
}
