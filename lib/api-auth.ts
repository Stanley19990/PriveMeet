import { createServerClient } from "@/lib/supabase"

export async function getAuthenticatedUser(request: Request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "")

  if (!token) {
    return { user: null, error: "Missing auth token" }
  }

  const supabase = createServerClient()
  const { data, error } = await supabase.auth.getUser(token)

  if (error || !data.user) {
    return { user: null, error: "Invalid auth token" }
  }

  return { user: data.user, error: null }
}
