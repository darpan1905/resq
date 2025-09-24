import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { MobileNavigation } from "@/components/mobile-navigation"
import { IncidentOverview } from "@/components/incident-overview"
import { RealTimeMetrics } from "@/components/real-time-metrics"
import { TeamStatus } from "@/components/team-status"
import { EmergencyAlerts } from "@/components/emergency-alerts"
import { EmergencyManagement } from "@/components/emergency-management"
import { FireLoaderWithText } from "@/components/fire-loader"

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <MobileNavigation />
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-20 lg:pb-6">
          <div className="space-y-4 lg:space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl lg:text-3xl font-bold text-balance">Command Center</h1>
              <div className="flex items-center gap-2">
                <FireLoaderWithText 
                  size="sm" 
                  text="" 
                  showText={false}
                  className="h-4 w-4"
                />
                <span className="text-xs lg:text-sm text-muted-foreground hidden sm:inline">System Active</span>
              </div>
            </div>

            <EmergencyAlerts />

            <EmergencyManagement />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              <div className="lg:col-span-2">
                <IncidentOverview />
              </div>
              <div>
                <TeamStatus />
              </div>
            </div>

            <RealTimeMetrics />
          </div>
        </main>
      </div>
    </div>
  )
}
