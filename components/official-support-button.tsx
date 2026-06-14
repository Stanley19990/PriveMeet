"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BadgeCheck, Headphones, MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"

export function OfficialSupportButton() {
  const pathname = usePathname()
  const { user, isAuthenticated } = useAuth()

  if (pathname?.startsWith("/admin/messages") || pathname?.startsWith("/support/messages")) {
    return null
  }

  const href = !isAuthenticated ? "/contact" : user?.isAdmin ? "/admin/messages" : "/support/messages"
  const label = user?.isAdmin ? "Admin Messages" : "Elite Support"

  return (
    <Link
      href={href}
      aria-label={label}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-slate-200 bg-slate-950 px-4 py-3 text-white shadow-2xl transition-transform hover:-translate-y-0.5 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950">
        {user?.isAdmin ? <Headphones className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-slate-950 bg-teal-400" />
      </span>
      <span className="hidden min-w-0 flex-col leading-tight sm:flex">
        <span className="flex items-center gap-1 text-sm font-semibold">
          {label}
          <BadgeCheck className="h-3.5 w-3.5 text-teal-300" />
        </span>
        <span className="text-xs text-slate-300">Official in-app channel</span>
      </span>
      <Badge className="hidden bg-teal-400 text-slate-950 hover:bg-teal-400 md:inline-flex">Official</Badge>
    </Link>
  )
}
