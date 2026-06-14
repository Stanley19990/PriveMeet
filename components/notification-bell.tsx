"use client"
import Link from "next/link"
import { Bell, CheckCheck } from "lucide-react"

import { useNotifications } from "@/contexts/notification-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function NotificationBell() {
  const { notifications, unreadCount, markAllAsRead } = useNotifications()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative inline-flex items-center justify-center outline-none">
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] leading-none">{unreadCount}</Badge>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80" align="end">
        <div className="flex items-center justify-between px-3 py-2">
          <p className="text-sm font-medium">Notifications</p>
          {unreadCount > 0 && (
            <Button size="sm" variant="ghost" className="gap-1 text-xs" onClick={() => markAllAsRead()}>
              <CheckCheck className="h-4 w-4" />
              Mark all as read
            </Button>
          )}
        </div>

        <DropdownMenuSeparator />

        {notifications.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-500">No notifications</p>
        ) : (
          <ScrollArea className="h-64">
            {notifications.map((n) => (
              <Link key={n.id} href={n.actionUrl ?? "/notifications"} className="block">
                <DropdownMenuItem
                  className={cn("flex flex-col space-y-0.5 py-2", !n.read && "bg-rose-50 hover:bg-rose-100")}
                >
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{n.message}</p>
                  <p className="mt-0.5 text-[10px] text-gray-400">{n.timestamp.toLocaleString()}</p>
                </DropdownMenuItem>
              </Link>
            ))}
          </ScrollArea>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
