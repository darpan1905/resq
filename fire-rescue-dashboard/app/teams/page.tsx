import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { MobileNavigation } from "@/components/mobile-navigation"
import { TeamGrid } from "@/components/team-grid"
import { TeamFilters } from "@/components/team-filters"
import { TeamStats } from "@/components/team-stats"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function TeamsPage() {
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
                <h1 className="text-2xl lg:text-3xl font-bold text-balance">Team Management</h1>
                <p className="text-sm lg:text-base text-muted-foreground">Monitor and manage firefighter teams and equipment</p>
              </div>
              <Button className="gap-2 w-full sm:w-auto min-h-[44px] sm:min-h-0">
                <Plus className="h-4 w-4" />
                <span className="whitespace-nowrap">Add Team</span>
              </Button>
            </div>

            <TeamStats />
            <TeamFilters />
            <TeamGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
