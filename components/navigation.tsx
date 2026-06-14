"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  Crown,
  Home,
  Users,
  MessageCircle,
  Calendar,
  Gift,
  User,
  Settings,
  HelpCircle,
  Shield,
  Phone,
  LogOut,
  LayoutDashboard,
  Search,
  Info,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { NotificationBell } from "@/components/notification-bell"
import { UserMenu } from "@/components/user-menu"
import { BrandLogo } from "@/components/brand-logo"

export function Navigation() {
  const { user, logout, isAuthenticated } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const publicNavItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: Info },
    { href: "/browse", label: "Browse", icon: Search },
    { href: "/events", label: "Events", icon: Calendar },
  ]

  const authenticatedNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/browse", label: "Browse", icon: Users },
    { href: "/messages", label: "Messages", icon: MessageCircle },
    { href: "/events", label: "Events", icon: Calendar },
    { href: "/gifts", label: "Gifts", icon: Gift },
  ]

  const supportItems = [
    { href: "/help", label: "Help", icon: HelpCircle },
    { href: "/safety", label: "Safety", icon: Shield },
    { href: "/contact", label: "Contact", icon: Phone },
  ]

  const navItems = isAuthenticated ? authenticatedNavItems : publicNavItems

  return (
    <nav className="bg-white/95 backdrop-blur-lg border-b border-rose-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <BrandLogo href="/" size="sm" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 text-gray-700 hover:text-rose-600 transition-colors font-medium"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}

            {/* Support Items */}
            {supportItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 text-gray-600 hover:text-rose-600 transition-colors text-sm"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user?.membershipType === "premium" && (
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                    <Crown className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
                <NotificationBell />
                <UserMenu />
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login">
                  <Button variant="ghost" className="text-gray-700 hover:text-rose-600">
                    Sign In
                  </Button>
                </Link>
                <Link href="/join">
                  <Button className="bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                    Join Now
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center gap-3 pb-6 border-b">
                    <BrandLogo size="sm" />
                  </div>

                  {/* User Info */}
                  {isAuthenticated && user && (
                    <div className="py-4 border-b">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                          {user.firstName?.[0] || "U"}
                          {user.lastName?.[0] || ""}
                        </div>
                        <div>
                          <p className="font-semibold">
                            {user.firstName || "User"} {user.lastName || ""}
                          </p>
                          <div className="flex items-center gap-2">
                            {user.membershipType === "premium" ? (
                              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs">
                                <Crown className="h-3 w-3 mr-1" />
                                Premium
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="text-xs">
                                Free
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Link href="/messages" onClick={() => setIsOpen(false)}>
                          <Button variant="outline" className="w-full justify-start bg-transparent">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Messages
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Navigation Items */}
                  <div className="flex-1 py-4">
                    <div className="space-y-6">
                      {/* Main Navigation */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                          {isAuthenticated ? "Dashboard" : "Explore"}
                        </h3>
                        <div className="space-y-2">
                          {navItems.map((item) => {
                            const Icon = item.icon
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-rose-50 transition-colors"
                              >
                                <Icon className="h-5 w-5 text-rose-600" />
                                <span className="font-medium">{item.label}</span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>

                      {/* Support Section */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Support</h3>
                        <div className="space-y-2">
                          {supportItems.map((item) => {
                            const Icon = item.icon
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <Icon className="h-5 w-5 text-gray-600" />
                                <span className="text-gray-700">{item.label}</span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>

                      {/* Account Section */}
                      {isAuthenticated && (
                        <div>
                          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Account</h3>
                          <div className="space-y-2">
                            <Link
                              href="/profile"
                              onClick={() => setIsOpen(false)}
                              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <User className="h-5 w-5 text-gray-600" />
                              <span className="text-gray-700">Profile</span>
                            </Link>
                            <Link
                              href="/settings"
                              onClick={() => setIsOpen(false)}
                              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <Settings className="h-5 w-5 text-gray-600" />
                              <span className="text-gray-700">Settings</span>
                            </Link>
                            {user?.isAdmin && (
                              <Link
                                href="/admin"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 transition-colors"
                              >
                                <Shield className="h-5 w-5 text-purple-600" />
                                <span className="text-purple-700 font-medium">Admin Dashboard</span>
                              </Link>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mobile Auth Section */}
                  <div className="border-t pt-4">
                    {isAuthenticated ? (
                      <Button
                        onClick={() => {
                          logout()
                          setIsOpen(false)
                        }}
                        variant="outline"
                        className="w-full justify-start"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </Button>
                    ) : (
                      <div className="space-y-2">
                        <Link href="/login" onClick={() => setIsOpen(false)}>
                          <Button variant="outline" className="w-full bg-transparent">
                            Sign In
                          </Button>
                        </Link>
                        <Link href="/join" onClick={() => setIsOpen(false)}>
                          <Button className="w-full bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-700 hover:to-purple-700">
                            Join Now
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
