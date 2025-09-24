import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { MobileNavigation } from "@/components/mobile-navigation"
import { DispatchBoard } from "@/components/dispatch-board"
import { DispatchQueue } from "@/components/dispatch-queue"
import { AvailableTeams } from "@/components/available-teams"
import { EmergencyAlerts } from "@/components/emergency-alerts"
import { FireLoaderWithText } from "@/components/fire-loader"

export default function DispatchPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <MobileNavigation />
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-20 lg:pb-6">
          <div className="space-y-4 lg:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-balance">Emergency Dispatch</h1>
                <p className="text-sm lg:text-base text-muted-foreground">Coordinate emergency responses and team assignments</p>
              </div>
              <div className="flex items-center gap-2">
                <FireLoaderWithText 
                  size="sm" 
                  text="" 
                  showText={false}
                  className="h-4 w-4"
                />
                <span className="text-xs lg:text-sm text-muted-foreground">Dispatch Active</span>
              </div>
            </div>

            <EmergencyAlerts />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
              <div className="xl:col-span-2">
                <DispatchBoard />
              </div>
              <div className="space-y-4 lg:space-y-6">
                <DispatchQueue />
                <AvailableTeams />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
