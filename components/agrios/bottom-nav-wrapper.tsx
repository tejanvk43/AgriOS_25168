"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, MessageCircle, Cloud, ShoppingCart, FileText } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: MessageCircle, label: "AI Agent", href: "/ai-agent" },
  { icon: Cloud, label: "Weather", href: "/weather" },
  { icon: ShoppingCart, label: "Market", href: "/market" },
  { icon: FileText, label: "Schemes", href: "/schemes" },
]

export function BottomNavWrapper() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex items-center justify-around h-20 shadow-lg">
      {navItems.map((item) => {
        const isActive = pathname === item.href
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors min-w-12",
              isActive ? "text-primary-brand-green" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
