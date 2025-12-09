"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavItem {
  icon: React.ReactNode
  label: string
  href: string
}

interface AgriOSBottomNavProps {
  items: NavItem[]
}

export function AgriOSBottomNav({ items }: AgriOSBottomNavProps) {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border h-20 flex items-center justify-around shadow-lg">
      {items.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 px-3 py-2 text-center text-xs font-medium rounded-lg transition-colors min-w-12",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <div className="w-6 h-6">{item.icon}</div>
            <span className="text-xs">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
