"use client"

import { cn } from "@/lib/utils"

interface FireLoaderProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function FireLoader({ size = "md", className }: FireLoaderProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8", 
    lg: "w-12 h-12"
  }

  return (
    <div className={cn("relative", sizeClasses[size], className)}>
      {/* Fire base */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-1/3 bg-gradient-to-t from-orange-600 to-orange-400 rounded-full opacity-80"></div>
      
      {/* Main fire flames */}
      <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-2/3 h-3/4">
        {/* Left flame */}
        <div className="absolute left-0 bottom-0 w-1/3 h-full bg-gradient-to-t from-red-600 via-orange-500 to-yellow-400 rounded-full animate-fire-flicker-1"></div>
        
        {/* Center flame */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-1/3 h-full bg-gradient-to-t from-red-500 via-orange-400 to-yellow-300 rounded-full animate-fire-flicker-2"></div>
        
        {/* Right flame */}
        <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-t from-red-600 via-orange-500 to-yellow-400 rounded-full animate-fire-flicker-3"></div>
      </div>
      
      {/* Spark effects */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></div>
      <div className="absolute top-1 left-1/3 w-0.5 h-0.5 bg-orange-300 rounded-full animate-pulse"></div>
      <div className="absolute top-1 right-1/3 w-0.5 h-0.5 bg-yellow-400 rounded-full animate-pulse"></div>
    </div>
  )
}
