import type React from "react"
import { cn } from "@/lib/utils"

interface AgriOSStatusBadgeProps {
  status: "good" | "caution" | "alert"
  label: string
  icon?: React.ReactNode
}

export function AgriOSStatusBadge({ status, label, icon }: AgriOSStatusBadgeProps) {
  const statusStyles = {
    good: "bg-success-green text-white",
    caution: "bg-soil-orange text-white",
    alert: "bg-warning-red text-white",
  }

  return (
    <div className={cn("px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-2", statusStyles[status])}>
      {icon}
      {label}
    </div>
  )
}
