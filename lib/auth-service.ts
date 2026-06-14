import { supabase } from "@/lib/supabase"
import type { AuthChangeEvent, Session } from "@supabase/supabase-js"

export interface SignUpInput {
  email: string
  password: string
  firstName: string
  lastName: string
  location: string
  profession: string
  dateOfBirth?: string
  gender?: string
  lookingFor?: string
  income?: string
  bio?: string
  interests?: string[]
  education?: string
  lifestyle?: string[]
  relationshipGoals?: string[]
  favoriteExperiences?: string[]
  languages?: string[]
  profileDetails?: Record<string, any>
  profileFaqs?: { question: string; answer: string }[]
}

function getSupabaseClient() {
  if (!supabase) {
    throw new Error("Supabase client is not configured")
  }

  return supabase
}

export class AuthService {
  static async signIn(email: string, password: string) {
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { user: null, session: null, error: error.message }
    }

    return { user: data.user, session: data.session, error: null }
  }

  static async signUp(input: SignUpInput) {
    const { data, error } = await getSupabaseClient().auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: {
          first_name: input.firstName,
          last_name: input.lastName,
          location: input.location,
          profession: input.profession,
          date_of_birth: input.dateOfBirth,
          gender: input.gender,
          looking_for: input.lookingFor,
          income: input.income,
          bio: input.bio,
          interests: input.interests || [],
          education: input.education,
          lifestyle: input.lifestyle || [],
          relationship_goals: input.relationshipGoals || [],
          favorite_experiences: input.favoriteExperiences || [],
          languages: input.languages || [],
          profile_details: input.profileDetails || {},
          profile_faqs: input.profileFaqs || [],
        },
      },
    })

    if (error) {
      return { user: null, session: null, error: error.message }
    }

    return { user: data.user, session: data.session, error: null }
  }

  static async signOut() {
    const { error } = await getSupabaseClient().auth.signOut()
    return { error: error?.message || null }
  }

  static async getSession() {
    const { data, error } = await getSupabaseClient().auth.getSession()

    if (error) {
      return { session: null, error: error.message }
    }

    return { session: data.session, error: null }
  }

  static onAuthStateChange(callback: (event: AuthChangeEvent, session: Session | null) => void) {
    return getSupabaseClient().auth.onAuthStateChange((event, session) => callback(event, session))
  }
}
