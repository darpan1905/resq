import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, MapPin, Users, ChevronRight } from "lucide-react"

const incidents = [
  {
    id: "INC-2024-001",
    type: "Structure Fire",
    location: "1247 Oak Street, Downtown",
    priority: "High",
    status: "Active",
    timeElapsed: "12 min",
    teamsAssigned: 3,
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: "INC-2024-002",
    type: "Medical Emergency",
    location: "892 Pine Avenue, Westside",
    priority: "Critical",
    status: "En Route",
    timeElapsed: "4 min",
    teamsAssigned: 2,
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
  {
    id: "INC-2024-003",
    type: "Vehicle Accident",
    location: "Highway 101, Mile Marker 45",
    priority: "Medium",
    status: "Responding",
    timeElapsed: "8 min",
    teamsAssigned: 1,
    coordinates: { lat: 40.7505, lng: -73.9934 },
  },
]

export function IncidentOverview() {
  return (
    <Card>
      <CardHeader className="pb-3 lg:pb-6">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
            <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5 text-chart-1" />
            Active Incidents
          </CardTitle>
          <Badge variant="destructive" className="text-xs">
            3 Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 lg:space-y-4">
        {incidents.map((incident) => (
          <div key={incident.id} className="border border-border rounded-lg p-3 lg:p-4 space-y-3">
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-2">
                  <h3 className="font-semibold text-sm lg:text-base truncate">{incident.type}</h3>
                  <div className="flex gap-1 sm:gap-2 flex-wrap">
                    <Badge
                      variant={
                        incident.priority === "Critical"
                          ? "destructive"
                          : incident.priority === "High"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs whitespace-nowrap"
                    >
                      {incident.priority}
                    </Badge>
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {incident.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs lg:text-sm text-muted-foreground truncate">{incident.id}</p>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                className="flex-shrink-0 h-8 lg:h-9 bg-transparent min-w-[44px] sm:min-w-0"
              >
                <span className="hidden sm:inline whitespace-nowrap">View Details</span>
                <ChevronRight className="h-3 w-3 sm:hidden" />
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-2 lg:gap-3 text-xs lg:text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">{incident.location}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                  <span>{incident.timeElapsed} elapsed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                  <span>{incident.teamsAssigned} teams</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
