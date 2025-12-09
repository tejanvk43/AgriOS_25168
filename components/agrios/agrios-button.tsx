import type React from "react"
import { cn } from "@/lib/utils"

interface AgriOSButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
  icon?: React.ReactNode
}

export function AgriOSButton({
  variant = "primary",
  size = "md",
  isLoading,
  icon,
  className,
  children,
  disabled,
  ...props
}: AgriOSButtonProps) {
  const baseStyles =
    "font-medium rounded-lg transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"

  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary",
    secondary: "bg-secondary text-secondary-foreground border-2 border-border hover:bg-secondary/80",
    tertiary: "bg-transparent text-primary underline hover:text-primary/80",
  }

  const sizeStyles = {
    sm: "px-3 py-2 text-sm min-h-10",
    md: "px-6 py-3 text-base min-h-12",
    lg: "px-8 py-4 text-lg min-h-14 w-full",
  }

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </button>
  )
}
