"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Session } from "@supabase/supabase-js"
import { AuthService } from "@/lib/auth-service"
import { supabase } from "@/lib/supabase"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  membershipType: "free" | "premium"
  isVerified: boolean
  isAdmin: boolean
  joinDate: string
  location: string
  profession: string
  income?: string
  incomeDocument?: string
  education?: string
  bio?: string
  interests?: string[]
  lifestyle?: string[]
  relationshipGoals?: string[]
  favoriteExperiences?: string[]
  languages?: string[]
  profileDetails?: Record<string, any>
  profileFaqs?: { question: string; answer: string }[]
  privacy?: {
    publicProfile: boolean
    discoverable: boolean
    privateAlbumEnabled: boolean
    allowMessagesFrom: string
    allowCallsFrom: string
  }
  preferences: {
    ageRange: [number, number]
    location: string
    lookingFor: string[]
  }
  stats: {
    profileViews: number
    matches: number
    messages: number
  }
  subscriptionStatus: {
    isActive: boolean
    plan?: "1month" | "3months" | "6months"
    startDate?: string
    endDate?: string
    amount?: number
  }
  ads: UserAd[]
  photos: string[]
}

export interface UserAd {
  id: string
  title: string
  description: string
  imageUrl?: string
  targetUrl: string
  category: string
  plan: string
  price: number
  duration: string
  status: "pending" | "approved" | "rejected"
  submittedDate: string
  approvedDate?: string
  rejectedReason?: string
  paymentStatus: "paid" | "pending" | "failed"
  paymentId?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  authMode: "supabase" | "mock"
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  register: (userData: RegisterData) => Promise<{ success: boolean; error?: string }>
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>
  isAuthenticated: boolean
  subscribeToPremium: (plan: "1month" | "3months" | "6months") => Promise<{ success: boolean; error?: string }>
  submitAd: (
    adData: Omit<UserAd, "id" | "submittedDate" | "status" | "paymentStatus">,
  ) => Promise<{ success: boolean; error?: string }>
  isPremium: boolean
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
  dateOfBirth: string
  gender: string
  lookingFor: string
  location: string
  profession: string
  income?: string // Make optional
  incomeDocument?: string // Make optional
  education?: string
  bio?: string
  interests?: string[]
  lifestyle?: string[]
  relationshipGoals?: string[]
  favoriteExperiences?: string[]
  languages?: string[]
  profileDetails?: Record<string, any>
  profileFaqs?: { question: string; answer: string }[]
  profilePhoto?: File | null
  profilePhotos?: File[]
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
const isSupabaseConfigured = Boolean(supabase)

// Admin emails that have full access
const ADMIN_EMAILS = ["chiastanley3@gmail.com", "chiastanleymbeng3@gmail.com", "privmeetteam@gmail.com"]

const ADMIN_PASSWORD = "Stanley237@@"

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(`${label} timed out`)), timeoutMs)

    promise
      .then(resolve)
      .catch(reject)
      .finally(() => window.clearTimeout(timer))
  })
}

function mapDatabaseUser(dbUser: any): User {
  if (dbUser.firstName !== undefined) {
    return {
      id: dbUser.id,
      email: dbUser.email,
      firstName: dbUser.firstName,
      lastName: dbUser.lastName,
      avatar: dbUser.avatar,
      membershipType: dbUser.membershipType === "premium" ? "premium" : "free",
      isVerified: Boolean(dbUser.isVerified),
      isAdmin: Boolean(dbUser.isAdmin),
      joinDate: dbUser.joinDate || new Date().toISOString().slice(0, 10),
      location: dbUser.location || "",
      profession: dbUser.profession || "",
      income: dbUser.income,
      education: dbUser.education,
      bio: dbUser.bio || "",
      interests: dbUser.interests || [],
      lifestyle: dbUser.lifestyle || [],
      relationshipGoals: dbUser.relationshipGoals || [],
      favoriteExperiences: dbUser.favoriteExperiences || [],
      languages: dbUser.languages || [],
      profileDetails: dbUser.profileDetails || {},
      profileFaqs: dbUser.profileFaqs || [],
      preferences: {
        ageRange: dbUser.preferences?.ageRange || [25, 35],
        location: dbUser.preferences?.location || dbUser.location || "",
        lookingFor: dbUser.preferences?.lookingFor || [],
      },
      stats: {
        profileViews: Number(dbUser.stats?.profileViews || 0),
        matches: Number(dbUser.stats?.matches || 0),
        messages: Number(dbUser.stats?.messages || 0),
      },
      subscriptionStatus: {
        isActive: dbUser.membershipType === "premium",
      },
      ads: [],
      photos: dbUser.photos?.length ? dbUser.photos : ["/placeholder.svg?height=400&width=300"],
      privacy: dbUser.privacy,
    }
  }

  return {
    id: dbUser.id,
    email: dbUser.email,
    firstName: dbUser.first_name || "",
    lastName: dbUser.last_name || "",
    avatar: dbUser.avatar_url || undefined,
    membershipType: dbUser.membership_type === "premium" ? "premium" : "free",
    isVerified: Boolean(dbUser.is_verified),
    isAdmin: Boolean(dbUser.is_admin),
    joinDate: dbUser.join_date || new Date().toISOString().slice(0, 10),
    location: dbUser.location || "",
    profession: dbUser.profession || "",
    income: dbUser.income || undefined,
    education: dbUser.education || undefined,
    bio: dbUser.bio || "",
    interests: dbUser.interests || [],
    lifestyle: dbUser.lifestyle || [],
    relationshipGoals: dbUser.relationshipGoals || [],
    favoriteExperiences: dbUser.favoriteExperiences || [],
    languages: dbUser.languages || [],
    profileDetails: dbUser.profileDetails || {},
    profileFaqs: dbUser.profileFaqs || [],
    preferences: {
      ageRange: [25, 35],
      location: dbUser.location || "",
      lookingFor: [],
    },
    stats: {
      profileViews: 0,
      matches: 0,
      messages: 0,
    },
    subscriptionStatus: {
      isActive: dbUser.membership_type === "premium",
    },
    ads: [],
    photos: dbUser.avatar_url ? [dbUser.avatar_url] : ["/placeholder.svg?height=400&width=300"],
  }
}

async function bootstrapSupabaseUser(session: Session): Promise<User | null> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 8000)

  const response = await fetch("/api/auth/bootstrap", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
    signal: controller.signal,
  }).finally(() => window.clearTimeout(timer))

  if (!response.ok) {
    return null
  }

  const payload = await response.json()
  return payload.profile ? mapDatabaseUser(payload.profile) : payload.user ? mapDatabaseUser(payload.user) : null
}

// Mock user data with updated structure
const mockUsers: (User & { password: string })[] = [
  {
    id: "1",
    email: "john@example.com",
    password: "password123",
    firstName: "John",
    lastName: "Doe",
    avatar: "/placeholder.svg?height=100&width=100",
    membershipType: "premium",
    isVerified: true,
    isAdmin: false,
    joinDate: "2023-01-15",
    location: "New York, NY",
    profession: "Investment Banker",
    income: "$500,000+",
    preferences: {
      ageRange: [25, 35],
      location: "New York",
      lookingFor: ["Long-term relationship", "Luxury lifestyle"],
    },
    stats: {
      profileViews: 156,
      matches: 8,
      messages: 24,
    },
    subscriptionStatus: {
      isActive: true,
      plan: "3months",
      startDate: "2024-01-01",
      endDate: "2024-04-01",
      amount: 65,
    },
    ads: [],
    photos: [
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
      "/placeholder.svg?height=400&width=300",
    ],
  },
  {
    id: "admin1",
    email: "chiastanley3@gmail.com",
    password: ADMIN_PASSWORD,
    firstName: "Chia Stanley",
    lastName: "Mbeng",
    avatar: "/placeholder.svg?height=100&width=100",
    membershipType: "premium",
    isVerified: true,
    isAdmin: true,
    joinDate: "2022-01-01",
    location: "Global",
    profession: "CEO & Founder",
    preferences: {
      ageRange: [25, 45],
      location: "Global",
      lookingFor: ["Platform management"],
    },
    stats: {
      profileViews: 0,
      matches: 0,
      messages: 0,
    },
    subscriptionStatus: {
      isActive: true,
      plan: "6months",
      startDate: "2022-01-01",
      endDate: "2030-01-01",
      amount: 0,
    },
    ads: [],
    photos: ["/placeholder.svg?height=400&width=300"],
  },
  {
    id: "admin2",
    email: "chiastanleymbeng3@gmail.com",
    password: ADMIN_PASSWORD,
    firstName: "Chia Stanley",
    lastName: "Mbeng",
    avatar: "/placeholder.svg?height=100&width=100",
    membershipType: "premium",
    isVerified: true,
    isAdmin: true,
    joinDate: "2022-01-01",
    location: "Global",
    profession: "CEO & Founder",
    preferences: {
      ageRange: [25, 45],
      location: "Global",
      lookingFor: ["Platform management"],
    },
    stats: {
      profileViews: 0,
      matches: 0,
      messages: 0,
    },
    subscriptionStatus: {
      isActive: true,
      plan: "6months",
      startDate: "2022-01-01",
      endDate: "2030-01-01",
      amount: 0,
    },
    ads: [],
    photos: ["/placeholder.svg?height=400&width=300"],
  },
  {
    id: "admin3",
    email: "privmeetteam@gmail.com",
    password: ADMIN_PASSWORD,
    firstName: "PrivMeet",
    lastName: "Team",
    avatar: "/placeholder.svg?height=100&width=100",
    membershipType: "premium",
    isVerified: true,
    isAdmin: true,
    joinDate: "2022-01-01",
    location: "Global",
    profession: "Platform Administration",
    preferences: {
      ageRange: [25, 45],
      location: "Global",
      lookingFor: ["Platform management"],
    },
    stats: {
      profileViews: 0,
      matches: 0,
      messages: 0,
    },
    subscriptionStatus: {
      isActive: true,
      plan: "6months",
      startDate: "2022-01-01",
      endDate: "2030-01-01",
      amount: 0,
    },
    ads: [],
    photos: ["/placeholder.svg?height=400&width=300"],
  },
  {
    id: "3",
    email: "sophia@example.com",
    password: "sophia123",
    firstName: "Sophia",
    lastName: "Martinez",
    avatar: "/placeholder.svg?height=100&width=100",
    membershipType: "free",
    isVerified: true,
    isAdmin: false,
    joinDate: "2023-06-20",
    location: "Miami, FL",
    profession: "Fashion Designer",
    income: "$75,000",
    preferences: {
      ageRange: [30, 50],
      location: "Miami",
      lookingFor: ["Sugar daddy", "Luxury experiences"],
    },
    stats: {
      profileViews: 89,
      matches: 12,
      messages: 18,
    },
    subscriptionStatus: {
      isActive: false,
    },
    ads: [
      {
        id: "ad1",
        title: "Fashion Design Services",
        description: "Custom luxury fashion design for elite clientele",
        imageUrl: "/placeholder.svg?height=200&width=300",
        targetUrl: "https://sophiadesigns.com",
        category: "Fashion & Design",
        plan: "Premium Banner",
        price: 149,
        duration: "30 days",
        status: "approved",
        submittedDate: "2024-01-10",
        approvedDate: "2024-01-11",
        paymentStatus: "paid",
        paymentId: "pay_123456",
      },
    ],
    photos: ["/placeholder.svg?height=400&width=300", "/placeholder.svg?height=400&width=300"],
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isSupabaseConfigured) {
      let mounted = true

      const loadSupabaseUser = async () => {
        try {
          const { session } = await withTimeout(AuthService.getSession(), 8000, "Supabase session")
          if (session && mounted) {
            const appUser = await bootstrapSupabaseUser(session)
            setUser(appUser)
          }
        } catch (error) {
          console.error("Error loading Supabase session:", error)
        } finally {
          if (mounted) {
            setIsLoading(false)
          }
        }
      }

      loadSupabaseUser()

      const { data } = AuthService.onAuthStateChange(async (_event, session) => {
        if (!mounted) return

        if (session) {
          try {
            setUser(await bootstrapSupabaseUser(session))
          } catch (error) {
            console.error("Error bootstrapping Supabase auth change:", error)
            setUser(null)
          }
        } else {
          setUser(null)
        }
      })

      return () => {
        mounted = false
        data.subscription.unsubscribe()
      }
    }

    const loadMockUser = () => {
      try {
        const savedUser = localStorage.getItem("privmeet_user")
        const sessionExpiry = localStorage.getItem("privmeet_session_expiry")

        if (savedUser && sessionExpiry) {
          const expiryTime = new Date(sessionExpiry)
          if (new Date() < expiryTime) {
            setUser(JSON.parse(savedUser))
          } else {
            localStorage.removeItem("privmeet_user")
            localStorage.removeItem("privmeet_session_expiry")
          }
        }
      } catch (error) {
        console.error("Error loading user session:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadMockUser()
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    try {
      if (isSupabaseConfigured) {
        const result = await AuthService.signIn(email, password)

        if (result.error || !result.session) {
          return { success: false, error: result.error || "Invalid email or password" }
        }

        const appUser = await bootstrapSupabaseUser(result.session)
        if (!appUser) {
          return { success: false, error: "Could not load your profile" }
        }

        setUser(appUser)
        return { success: true }
      }

      await new Promise((resolve) => setTimeout(resolve, 1000))
      const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser
        setUser(userWithoutPassword)

        const expiryTime = new Date()
        expiryTime.setDate(expiryTime.getDate() + 7)

        localStorage.setItem("privmeet_user", JSON.stringify(userWithoutPassword))
        localStorage.setItem("privmeet_session_expiry", expiryTime.toISOString())

        return { success: true }
      } else {
        return { success: false, error: "Invalid email or password" }
      }
    } catch (error) {
      return { success: false, error: "Login failed. Please try again." }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    try {
      if (isSupabaseConfigured) {
        const result = await AuthService.signUp({
          email: userData.email,
          password: userData.password,
          firstName: userData.firstName,
          lastName: userData.lastName,
          location: userData.location,
          profession: userData.profession,
          dateOfBirth: userData.dateOfBirth,
          gender: userData.gender,
          lookingFor: userData.lookingFor,
          income: userData.income,
          bio: userData.bio,
          interests: userData.interests,
          education: userData.education,
          lifestyle: userData.lifestyle,
          relationshipGoals: userData.relationshipGoals,
          favoriteExperiences: userData.favoriteExperiences,
          languages: userData.languages,
          profileDetails: userData.profileDetails,
          profileFaqs: userData.profileFaqs,
        })

        if (result.error || !result.session) {
          return {
            success: false,
            error:
              result.error ||
              "Registration created in Supabase Auth. Please confirm your email, then sign in to finish profile setup.",
          }
        }

        const appUser = await bootstrapSupabaseUser(result.session)
        if (!appUser) {
          return { success: false, error: "Could not create your profile" }
        }

        let finalUser = appUser

        const profilePhotos = userData.profilePhotos?.length
          ? userData.profilePhotos
          : userData.profilePhoto
            ? [userData.profilePhoto]
            : []

        if (profilePhotos.length > 0 && supabase && result.user?.id) {
          const uploadedUrls: string[] = []

          for (const [index, photo] of profilePhotos.slice(0, 8).entries()) {
            const extension = photo.name.split(".").pop() || "jpg"
            const path = `${result.user.id}/profile-${Date.now()}-${index}.${extension}`
            const { error: uploadError } = await supabase.storage
              .from("profile-photos")
              .upload(path, photo, { contentType: photo.type, upsert: false })

            if (!uploadError) {
              const { data } = supabase.storage.from("profile-photos").getPublicUrl(path)
              uploadedUrls.push(data.publicUrl)
            }
          }

          if (uploadedUrls.length > 0) {
            const response = await fetch("/api/profiles/me", {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${result.session.access_token}`,
              },
              body: JSON.stringify({
                avatar: uploadedUrls[0],
                photos: uploadedUrls,
              }),
            })

            const payload = await response.json().catch(() => null)
            if (response.ok && payload?.profile) {
              finalUser = mapDatabaseUser(payload.profile)
            }
          }
        }

        setUser(finalUser)
        return { success: true }
      }

      await new Promise((resolve) => setTimeout(resolve, 1500))
      const existingUser = mockUsers.find((u) => u.email === userData.email)
      if (existingUser) {
        return { success: false, error: "An account with this email already exists" }
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        membershipType: "free",
        isVerified: false,
        isAdmin: ADMIN_EMAILS.includes(userData.email),
        joinDate: new Date().toISOString().split("T")[0],
        location: userData.location,
        profession: userData.profession,
        income: userData.income,
        incomeDocument: userData.incomeDocument,
        bio: userData.bio,
        interests: userData.interests || [],
        education: userData.education,
        lifestyle: userData.lifestyle || [],
        relationshipGoals: userData.relationshipGoals || [],
        favoriteExperiences: userData.favoriteExperiences || [],
        languages: userData.languages || [],
        profileDetails: userData.profileDetails || {},
        profileFaqs: userData.profileFaqs || [],
        preferences: {
          ageRange: [25, 35],
          location: userData.location,
          lookingFor: [userData.lookingFor],
        },
        stats: {
          profileViews: 0,
          matches: 0,
          messages: 0,
        },
        subscriptionStatus: {
          isActive: false,
        },
        ads: [],
        photos: ["/placeholder.svg?height=400&width=300"],
      }

      setUser(newUser)

      const expiryTime = new Date()
      expiryTime.setDate(expiryTime.getDate() + 7)

      localStorage.setItem("privmeet_user", JSON.stringify(newUser))
      localStorage.setItem("privmeet_session_expiry", expiryTime.toISOString())

      return { success: true }
    } catch (error) {
      return { success: false, error: "Registration failed. Please try again." }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    if (isSupabaseConfigured) {
      AuthService.signOut().catch((error) => console.error("Supabase logout failed:", error))
    }
    localStorage.removeItem("privmeet_user")
    localStorage.removeItem("privmeet_session_expiry")
  }

  const updateProfile = async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "Not authenticated" }

    try {
      if (isSupabaseConfigured) {
        const { session } = await AuthService.getSession()
        if (!session) {
          return { success: false, error: "Session expired. Please log in again." }
        }

        const response = await fetch("/api/profiles/me", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            firstName: updates.firstName,
            lastName: updates.lastName,
            avatar: updates.avatar,
            location: updates.location,
            profession: updates.profession,
            income: updates.income,
            education: updates.education,
            bio: updates.bio,
            photos: updates.photos,
            interests: updates.interests,
            lifestyle: updates.lifestyle,
            relationshipGoals: updates.relationshipGoals,
            favoriteExperiences: updates.favoriteExperiences,
            languages: updates.languages,
            height: updates.profileDetails?.height,
            bodyType: updates.profileDetails?.bodyType,
            smoking: updates.profileDetails?.smoking,
            drinking: updates.profileDetails?.drinking,
            children: updates.profileDetails?.children,
            city: updates.profileDetails?.city,
            country: updates.profileDetails?.country,
            travelFrequency: updates.profileDetails?.travelFrequency,
            idealFirstDate: updates.profileDetails?.idealFirstDate,
            seekingAgeMin: updates.profileDetails?.seekingAgeMin,
            seekingAgeMax: updates.profileDetails?.seekingAgeMax,
            seekingLocation: updates.profileDetails?.seekingLocation,
            profileFaqs: updates.profileFaqs,
            preferences: updates.preferences,
            publicProfile: updates.privacy?.publicProfile,
            discoverable: updates.privacy?.discoverable,
            privateAlbumEnabled: updates.privacy?.privateAlbumEnabled,
            allowMessagesFrom: updates.privacy?.allowMessagesFrom as any,
            allowCallsFrom: updates.privacy?.allowCallsFrom as any,
          }),
        })

        const payload = await response.json().catch(() => null)
        if (!response.ok || !payload?.profile) {
          return { success: false, error: payload?.error || "Failed to update profile" }
        }

        const updatedUser = mapDatabaseUser(payload.profile)
        setUser(updatedUser)
        return { success: true }
      }

      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      if (!isSupabaseConfigured) {
        localStorage.setItem("privmeet_user", JSON.stringify(updatedUser))
      }
      return { success: true }
    } catch (error) {
      return { success: false, error: "Failed to update profile" }
    }
  }

  const subscribeToPremium = async (
    plan: "1month" | "3months" | "6months",
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "Not authenticated" }

    if (isSupabaseConfigured) {
      return { success: false, error: "Premium subscriptions must be activated through verified payment checkout." }
    }

    const prices = {
      "1month": 25,
      "3months": 65,
      "6months": 150,
    }

    const durations = {
      "1month": 1,
      "3months": 3,
      "6months": 6,
    }

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const startDate = new Date()
      const endDate = new Date()
      endDate.setMonth(endDate.getMonth() + durations[plan])

      const updatedUser = {
        ...user,
        membershipType: "premium" as const,
        subscriptionStatus: {
          isActive: true,
          plan,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          amount: prices[plan],
        },
      }

      setUser(updatedUser)
      localStorage.setItem("privmeet_user", JSON.stringify(updatedUser))

      return { success: true }
    } catch (error) {
      return { success: false, error: "Payment failed. Please try again." }
    }
  }

  const submitAd = async (
    adData: Omit<UserAd, "id" | "submittedDate" | "status" | "paymentStatus">,
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "Not authenticated" }

    try {
      if (isSupabaseConfigured) {
        const response = await fetch("/api/ads/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...adData,
            userId: user.id,
            paymentId: adData.paymentId || "pending_manual_review",
          }),
        })

        if (!response.ok) {
          const payload = await response.json().catch(() => null)
          return { success: false, error: payload?.error || "Ad submission failed" }
        }

        return { success: true }
      }

      // Simulate payment processing for ad
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const newAd: UserAd = {
        ...adData,
        id: Date.now().toString(),
        submittedDate: new Date().toISOString(),
        status: "pending",
        paymentStatus: "paid", // Only submitted if payment successful
      }

      const updatedUser = {
        ...user,
        ads: [...user.ads, newAd],
      }

      setUser(updatedUser)
      localStorage.setItem("privmeet_user", JSON.stringify(updatedUser))

      // Notify admins about new ad submission
      // This would trigger admin notifications in a real app

      return { success: true }
    } catch (error) {
      return { success: false, error: "Ad submission failed. Please try again." }
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    authMode: isSupabaseConfigured ? "supabase" : "mock",
    login,
    logout,
    register,
    updateProfile,
    isAuthenticated: !!user,
    subscribeToPremium,
    submitAd,
    isPremium: user?.membershipType === "premium",
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
