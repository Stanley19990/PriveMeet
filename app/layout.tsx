import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { NotificationProvider } from "@/contexts/notification-context"
import { OfficialSupportButton } from "@/components/official-support-button"

export const metadata: Metadata = {
  title: "PrivMeet - Elite Dating Platform",
  description: "The world's most exclusive platform for sophisticated individuals seeking meaningful connections",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <NotificationProvider>
            {children}
            <OfficialSupportButton />
          </NotificationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
