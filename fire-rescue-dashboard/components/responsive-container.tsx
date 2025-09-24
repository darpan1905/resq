"use client"

import { cn } from "@/lib/utils"

interface ResponsiveContainerProps {
  children: React.ReactNode
  className?: string
  variant?: "default" | "card" | "section" | "button"
}

export function ResponsiveContainer({ 
  children, 
  className, 
  variant = "default" 
}: ResponsiveContainerProps) {
  const baseClasses = "w-full"
  
  const variantClasses = {
    default: "p-4 lg:p-6",
    card: "p-3 lg:p-4",
    section: "p-4 lg:p-6 pb-20 lg:pb-6",
    button: "min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0"
  }

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  )
}

interface ResponsiveGridProps {
  children: React.ReactNode
  className?: string
  cols?: {
    default?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
  gap?: "sm" | "md" | "lg"
}

export function ResponsiveGrid({ 
  children, 
  className, 
  cols = { default: 1, sm: 2, lg: 3 },
  gap = "md"
}: ResponsiveGridProps) {
  const gapClasses = {
    sm: "gap-2 sm:gap-3",
    md: "gap-4 lg:gap-6", 
    lg: "gap-6 lg:gap-8"
  }

  const gridCols = `grid-cols-${cols.default || 1} ${
    cols.sm ? `sm:grid-cols-${cols.sm}` : ""
  } ${cols.md ? `md:grid-cols-${cols.md}` : ""} ${
    cols.lg ? `lg:grid-cols-${cols.lg}` : ""
  } ${cols.xl ? `xl:grid-cols-${cols.xl}` : ""}`

  return (
    <div className={cn("grid", gridCols, gapClasses[gap], className)}>
      {children}
    </div>
  )
}

interface ResponsiveTextProps {
  children: React.ReactNode
  className?: string
  size?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl"
  weight?: "normal" | "medium" | "semibold" | "bold"
  truncate?: boolean
}

export function ResponsiveText({ 
  children, 
  className, 
  size = "base",
  weight = "normal",
  truncate = false
}: ResponsiveTextProps) {
  const sizeClasses = {
    xs: "text-xs lg:text-sm",
    sm: "text-sm lg:text-base", 
    base: "text-sm lg:text-base",
    lg: "text-base lg:text-lg",
    xl: "text-lg lg:text-xl",
    "2xl": "text-xl lg:text-2xl",
    "3xl": "text-2xl lg:text-3xl"
  }

  const weightClasses = {
    normal: "font-normal",
    medium: "font-medium", 
    semibold: "font-semibold",
    bold: "font-bold"
  }

  return (
    <span className={cn(
      sizeClasses[size],
      weightClasses[weight],
      truncate && "truncate",
      className
    )}>
      {children}
    </span>
  )
}

interface ResponsiveButtonProps {
  children: React.ReactNode
  className?: string
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary"
  size?: "sm" | "default" | "lg" | "mobile"
  fullWidth?: boolean
  iconOnly?: boolean
}

export function ResponsiveButton({ 
  children, 
  className, 
  variant = "default",
  size = "default",
  fullWidth = false,
  iconOnly = false
}: ResponsiveButtonProps) {
  const baseClasses = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all disabled:pointer-events-none disabled:opacity-50"
  
  const variantClasses = {
    default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
    outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90",
    secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80"
  }

  const sizeClasses = {
    sm: "h-8 px-3 text-xs sm:h-8 sm:px-3",
    default: "h-9 px-4 py-2 sm:h-9 sm:px-4 sm:py-2",
    lg: "h-10 px-6 text-base sm:h-10 sm:px-6 sm:text-sm",
    mobile: "h-12 px-4 py-3 text-base sm:h-9 sm:px-4 sm:py-2 sm:text-sm"
  }

  const responsiveClasses = iconOnly 
    ? "min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0"
    : "min-h-[44px] sm:min-h-0"

  return (
    <button className={cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      responsiveClasses,
      fullWidth && "w-full",
      className
    )}>
      {children}
    </button>
  )
}
