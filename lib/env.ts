type EnvValue = string | undefined

const requiredServerKeys = [
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
] as const

export type RequiredServerEnvKey = (typeof requiredServerKeys)[number]

export function getEnv(key: string, fallback = "") {
  return process.env[key] || fallback
}

export function requireEnv(key: RequiredServerEnvKey | string): string {
  const value: EnvValue = process.env[key]

  if (!value) {
    throw new Error(`${key} is not configured`)
  }

  return value
}

export function getPublicAppUrl() {
  return getEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000")
}

export function validateProductionEnv() {
  const missing = requiredServerKeys.filter((key) => !process.env[key])

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`)
  }
}
