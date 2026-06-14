import { createClient } from "@supabase/supabase-js"
import { getEnv, requireEnv } from "@/lib/env"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || getEnv("NEXT_PUBLIC_SUPABASE_URL")
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || getEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY")

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export const createServerClient = () => {
  const url = requireEnv("NEXT_PUBLIC_SUPABASE_URL")
  const supabaseServiceKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY")

  return createClient(url, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

// Database table interfaces
export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  avatar_url?: string
  membership_type: "free" | "premium"
  is_verified: boolean
  is_admin: boolean
  join_date: string
  location: string
  profession: string
  income?: string
  created_at: string
  updated_at: string
}

export interface UserProfile {
  id: string
  user_id: string
  bio?: string
  photos: string[]
  preferences: any
  stats: any
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan: "1month" | "3months" | "6months"
  status: "active" | "cancelled" | "expired"
  start_date: string
  end_date: string
  amount: number
  payment_method: "stripe" | "paypal" | "payoneer"
  payment_id?: string
  created_at: string
  updated_at: string
}

export interface Advertisement {
  id: string
  user_id: string
  title: string
  description: string
  image_url?: string
  target_url: string
  category: string
  plan: string
  price: number
  duration: string
  status: "pending" | "approved" | "rejected"
  submitted_date: string
  approved_date?: string
  rejected_reason?: string
  payment_status: "paid" | "pending" | "failed"
  payment_id?: string
  created_at: string
  updated_at: string
}

export class DatabaseService {
  static async createUser(userData: Partial<User>): Promise<User | null> {
    const { data, error } = await createServerClient().from("users").insert(userData).select("*").single()

    if (error) {
      console.error("Create user failed:", error)
      return null
    }

    return data as User
  }

  static async getUserById(id: string): Promise<User | null> {
    const { data, error } = await createServerClient().from("users").select("*").eq("id", id).single()

    if (error) {
      console.error("Get user by id failed:", error)
      return null
    }

    return data as User
  }

  static async getUserByEmail(email: string): Promise<User | null> {
    const { data, error } = await createServerClient().from("users").select("*").eq("email", email).single()

    if (error) {
      console.error("Get user by email failed:", error)
      return null
    }

    return data as User
  }

  static async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const { data, error } = await createServerClient()
      .from("users")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single()

    if (error) {
      console.error("Update user failed:", error)
      return null
    }

    return data as User
  }

  static async createSubscription(subscriptionData: Partial<Subscription>): Promise<Subscription | null> {
    const { data, error } = await createServerClient().from("subscriptions").insert(subscriptionData).select("*").single()

    if (error) {
      console.error("Create subscription failed:", error)
      return null
    }

    return data as Subscription
  }

  static async getActiveSubscription(userId: string): Promise<Subscription | null> {
    const { data, error } = await createServerClient()
      .from("subscriptions")
      .select("*")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) {
      console.error("Get active subscription failed:", error)
      return null
    }

    return data as Subscription | null
  }

  static async cancelSubscription(subscriptionId: string): Promise<boolean> {
    const { error } = await createServerClient()
      .from("subscriptions")
      .update({ status: "cancelled", updated_at: new Date().toISOString() })
      .eq("id", subscriptionId)

    if (error) {
      console.error("Cancel subscription failed:", error)
      return false
    }

    return true
  }

  static async createAdvertisement(adData: Partial<Advertisement>): Promise<Advertisement | null> {
    const { data, error } = await createServerClient().from("advertisements").insert(adData).select("*").single()

    if (error) {
      console.error("Create advertisement failed:", error)
      return null
    }

    return data as Advertisement
  }

  static async getAdvertisementsByUser(userId: string): Promise<Advertisement[]> {
    const { data, error } = await createServerClient()
      .from("advertisements")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Get advertisements by user failed:", error)
      return []
    }

    return data as Advertisement[]
  }

  static async getPendingAdvertisements(): Promise<Advertisement[]> {
    const { data, error } = await createServerClient()
      .from("advertisements")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: true })

    if (error) {
      console.error("Get pending advertisements failed:", error)
      return []
    }

    return data as Advertisement[]
  }

  static async updateAdvertisementStatus(
    id: string,
    status: "approved" | "rejected",
    reason?: string,
  ): Promise<Advertisement | null> {
    const updates: Partial<Advertisement> = {
      status,
      rejected_reason: status === "rejected" ? reason : undefined,
      approved_date: status === "approved" ? new Date().toISOString() : undefined,
      updated_at: new Date().toISOString(),
    }

    const { data, error } = await createServerClient()
      .from("advertisements")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single()

    if (error) {
      console.error("Update advertisement status failed:", error)
      return null
    }

    return data as Advertisement
  }
}

export default DatabaseService
