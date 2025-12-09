import type React from "react"
import { cn } from "@/lib/utils"

interface AgriOSInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export function AgriOSInput({ label, error, icon, className, id, ...props }: AgriOSInputProps) {
  const inputId = id || `input-${Math.random()}`

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          className={cn(
            "w-full px-4 py-3 border-2 border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all",
            icon && "pl-10",
            error && "border-warning-red",
            className,
          )}
          {...props}
        />
        {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</div>}
      </div>
      {error && <p className="text-xs text-warning-red">{error}</p>}
    </div>
  )
}
