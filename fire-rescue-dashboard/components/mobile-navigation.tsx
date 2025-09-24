"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Home, AlertTriangle, Users, Radio, MapPin, BarChart3, Settings, Shield, Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const navigation = [
  { name: "Overview", icon: Home, href: "/", badge: null },
  { name: "Active Incidents", icon: AlertTriangle, href: "/incidents", badge: "4" },
  { name: "Team Management", icon: Users, href: "/teams", badge: null },
  { name: "Dispatch", icon: Radio, href: "/dispatch", badge: "3" },
  { name: "Map View", icon: MapPin, href: "/map", badge: null },
  { name: "Analytics", icon: BarChart3, href: "/analytics", badge: null },
]

export function MobileNavigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile Header with Menu Button */}
      <header className="lg:hidden border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-sm font-bold">RESQ</h1>
              <p className="text-xs text-muted-foreground">Command Center</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-chart-3/20 text-chart-3 border-chart-3/30 text-xs px-2 py-1">
              Active
            </Badge>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="p-6">
                  <div className="flex items-center gap-2">
                    <Shield className="h-8 w-8 text-primary" />
                    <div>
                      <h1 className="text-lg font-bold">FireRescue</h1>
                      <p className="text-xs text-muted-foreground">Command Center</p>
                    </div>
                  </div>
                </div>

                <nav className="px-3 space-y-1">
                  {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link key={item.name} href={item.href} onClick={() => setOpen(false)}>
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          className={`w-full justify-start gap-3 ${
                            isActive
                              ? "bg-accent text-accent-foreground"
                              : "hover:bg-accent hover:text-accent-foreground"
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

                <div className="absolute bottom-4 left-3 right-3">
                  <Button variant="ghost" className="w-full justify-start gap-3">
                    <Settings className="h-4 w-4" />
                    Settings
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Bottom Navigation for Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-1 py-2 z-50">
        <div className="flex items-center justify-around">
          {navigation.slice(0, 5).map((item) => {
            const isActive = pathname === item.href
            const shortName = item.name.split(" ")[0]
            return (
              <Link key={item.name} href={item.href} className="flex-1 min-w-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full flex flex-col gap-1 h-auto py-2 px-1 min-h-[60px] ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <item.icon className="h-4 w-4" />
                    {item.badge && (
                      <Badge
                        variant="destructive"
                        className="absolute -top-2 -right-2 h-4 w-4 p-0 text-xs flex items-center justify-center"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs leading-none text-center truncate w-full max-w-[60px]">
                    {shortName}
                  </span>
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
