import { z } from "zod"
import { createServerClient } from "@/lib/supabase"

export const createContactMessageSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(180),
  subject: z.string().min(1).max(180),
  category: z.string().max(80).optional(),
  message: z.string().min(10).max(4000),
})

export const updateContactMessageSchema = z.object({
  status: z.enum(["unread", "read", "replied", "archived"]).optional(),
  reply: z.string().max(4000).optional(),
})

export class SupportService {
  static async createContactMessage(input: z.infer<typeof createContactMessageSchema>) {
    const payload = createContactMessageSchema.parse(input)
    const priority = payload.category === "safety" || payload.category === "harassment" ? "high" : "medium"

    const { data, error } = await createServerClient()
      .from("contact_messages")
      .insert({
        type: payload.category === "safety" ? "report" : "contact",
        subject: payload.subject,
        content: payload.message,
        sender_name: payload.name,
        sender_email: payload.email,
        category: payload.category,
        priority,
        status: "unread",
      })
      .select("*")
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return data
  }

  static async listContactMessages() {
    const { data, error } = await createServerClient()
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200)

    if (error) {
      throw new Error(error.message)
    }

    return data || []
  }

  static async updateContactMessage(id: string, input: z.infer<typeof updateContactMessageSchema>) {
    const payload = updateContactMessageSchema.parse(input)
    const updates: Record<string, any> = {
      updated_at: new Date().toISOString(),
    }

    if (payload.status) {
      updates.status = payload.status
      if (payload.status === "archived") updates.archived_at = new Date().toISOString()
    }

    if (payload.reply !== undefined) {
      updates.reply = payload.reply
      updates.status = "replied"
      updates.replied_at = new Date().toISOString()
    }

    const { data, error } = await createServerClient()
      .from("contact_messages")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single()

    if (error) {
      throw new Error(error.message)
    }

    return data
  }
}
