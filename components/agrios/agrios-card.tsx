import type React from "react"
import { cn } from "@/lib/utils"

interface AgriOSCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
  status?: "good" | "caution" | "alert"
}

export function AgriOSCard({ className, hoverable = false, status, children, ...props }: AgriOSCardProps) {
  const statusColors = {
    good: "border-l-4 border-l-success-green",
    caution: "border-l-4 border-l-soil-orange",
    alert: "border-l-4 border-l-warning-red",
  }

  return (
    <div
      className={cn(
        "bg-card text-card-foreground rounded-lg border border-border p-4 shadow-sm",
        hoverable && "hover:shadow-md transition-shadow cursor-pointer",
        status && statusColors[status],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
