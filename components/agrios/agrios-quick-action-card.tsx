import type React from "react"
import { cn } from "@/lib/utils"

interface AgriOSQuickActionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode
  title: string
  description: string
  accentColor?: string
}

export function AgriOSQuickActionCard({
  icon,
  title,
  description,
  accentColor = "bg-secondary-green-light",
  className,
  ...props
}: AgriOSQuickActionCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg bg-card border border-border p-4 flex flex-col items-center gap-3 text-center hover:shadow-md transition-shadow cursor-pointer active:scale-95",
        className,
      )}
      {...props}
    >
      <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", accentColor)}>{icon}</div>
      <div>
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
