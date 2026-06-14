import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@/lib/supabase"
import { ProfileService } from "@/lib/profile-service"

const adminEmails = new Set(["chiastanley3@gmail.com", "chiastanleymbeng3@gmail.com", "privmeetteam@gmail.com"])

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "Missing auth token" }, { status: 401 })
    }

    const supabase = createServerClient()
    const { data: authData, error: authError } = await supabase.auth.getUser(token)

    if (authError || !authData.user?.email) {
      return NextResponse.json({ error: "Invalid auth token" }, { status: 401 })
    }

    const authUser = authData.user
    const email = authUser.email
    if (!email) {
      return NextResponse.json({ error: "Auth user email is missing" }, { status: 400 })
    }

    const metadata = authUser.user_metadata || {}
    const firstName = metadata.first_name || metadata.firstName || email.split("@")[0]
    const lastName = metadata.last_name || metadata.lastName || ""
    const location = metadata.location || ""
    const profession = metadata.profession || ""
    const education = metadata.education || ""

    const { data: user, error: upsertError } = await supabase
      .from("users")
      .upsert(
        {
          id: authUser.id,
          email,
          first_name: firstName,
          last_name: lastName,
          location,
          profession,
          income: metadata.income,
          date_of_birth: metadata.date_of_birth || null,
          gender: metadata.gender || "",
          education,
          is_admin: adminEmails.has(email),
        },
        { onConflict: "id" },
      )
      .select("*")
      .single()

    if (upsertError) {
      console.error("Bootstrap user upsert failed:", upsertError)
      return NextResponse.json({ error: "Failed to bootstrap user" }, { status: 500 })
    }

    await supabase.from("user_profiles").upsert(
      {
        user_id: authUser.id,
        bio: metadata.bio || "",
        interests: Array.isArray(metadata.interests) ? metadata.interests : [],
        lifestyle: Array.isArray(metadata.lifestyle) ? metadata.lifestyle : [],
        relationship_goals: Array.isArray(metadata.relationship_goals) ? metadata.relationship_goals : [],
        favorite_experiences: Array.isArray(metadata.favorite_experiences) ? metadata.favorite_experiences : [],
        languages: Array.isArray(metadata.languages) ? metadata.languages : [],
        profile_faqs: Array.isArray(metadata.profile_faqs) ? metadata.profile_faqs : [],
        profile_details: metadata.profile_details || {},
        preferences: {
          ageRange: [25, 35],
          location,
          lookingFor: Array.isArray(metadata.relationship_goals)
            ? metadata.relationship_goals
            : metadata.looking_for
              ? [metadata.looking_for]
              : [],
        },
        stats: {
          profileViews: 0,
          matches: 0,
          messages: 0,
        },
      },
      { onConflict: "user_id" },
    )

    const profile = await ProfileService.getById(authUser.id)

    return NextResponse.json({ success: true, user, profile })
  } catch (error) {
    console.error("Bootstrap auth error:", error)
    return NextResponse.json({ error: "Failed to bootstrap auth user" }, { status: 500 })
  }
}
