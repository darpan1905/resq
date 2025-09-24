"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Home, AlertTriangle, Users, Radio, MapPin, BarChart3, Settings, Shield } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "Overview", icon: Home, href: "/", badge: null },
  { name: "Active Incidents", icon: AlertTriangle, href: "/incidents", badge: "4" },
  { name: "Team Management", icon: Users, href: "/teams", badge: null },
  { name: "Dispatch", icon: Radio, href: "/dispatch", badge: "3" },
  { name: "Map View", icon: MapPin, href: "/map", badge: null },
  { name: "Analytics", icon: BarChart3, href: "/analytics", badge: null },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:flex w-64 bg-sidebar border-r border-sidebar-border flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-sidebar-primary" />
          <div>
            <h1 className="text-lg font-bold text-sidebar-foreground">RESQ</h1>
            <p className="text-xs text-sidebar-foreground/60">Command Center</p>
          </div>
        </div>
      </div>

      <nav className="px-3 space-y-1 flex-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
                {item.badge && (
                  <Badge variant="destructive" className="ml-auto text-xs">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-3">
        <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground">
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </div>
    </div>
  )
}
