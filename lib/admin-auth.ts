import { getAuthenticatedUser } from "@/lib/api-auth"
import { createServerClient } from "@/lib/supabase"

export async function requireAdmin(request: Request) {
  const auth = await getAuthenticatedUser(request)

  if (!auth.user) {
    return { user: null, error: auth.error || "Unauthorized", status: 401 }
  }

  const { data, error } = await createServerClient()
    .from("users")
    .select("id,is_admin,moderation_status")
    .eq("id", auth.user.id)
    .single()

  if (error || !data?.is_admin || data.moderation_status !== "active") {
    return { user: null, error: "Admin access required", status: 403 }
  }

  return { user: auth.user, error: null, status: 200 }
}
