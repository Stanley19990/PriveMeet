"use client"
import Link from "next/link"
import { LogOut, User, LayoutDashboard, Shield } from "lucide-react"

import { useAuth } from "@/contexts/auth-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function UserMenu() {
  const { user, logout } = useAuth()

  // Fallback if user data hasn’t loaded yet
  if (!user) return null

  const initials = (user.firstName?.[0] ?? "").toUpperCase() + (user.lastName?.[0] ?? "").toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="outline-none">
        <Avatar className="h-8 w-8">
          {user.avatar ? (
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={`${user.firstName} avatar`} />
          ) : (
            <AvatarFallback>{initials || "U"}</AvatarFallback>
          )}
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <div className="px-3 py-2">
          <p className="text-sm font-medium leading-none">
            {user.firstName} {user.lastName}
          </p>
          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
        </div>

        <DropdownMenuSeparator />

        <Link href="/profile" passHref>
          <DropdownMenuItem asChild>
            <a className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </a>
          </DropdownMenuItem>
        </Link>

        <Link href="/dashboard" passHref>
          <DropdownMenuItem asChild>
            <a className="flex items-center gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </a>
          </DropdownMenuItem>
        </Link>

        {user.isAdmin && (
          <Link href="/admin" passHref>
            <DropdownMenuItem asChild>
              <a className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Admin
              </a>
            </DropdownMenuItem>
          </Link>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={logout} className="text-destructive flex items-center gap-2 cursor-pointer">
          <LogOut className="h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
