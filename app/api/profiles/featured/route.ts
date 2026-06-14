import { NextResponse } from "next/server"
import { ProfileService } from "@/lib/profile-service"

export async function GET() {
  try {
    const profiles = await ProfileService.discover(undefined, 8)
    return NextResponse.json({ success: true, profiles })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load featured profiles" },
      { status: 500 },
    )
  }
}
