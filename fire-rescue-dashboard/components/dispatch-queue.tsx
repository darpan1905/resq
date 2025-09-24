import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, AlertTriangle, MapPin } from "lucide-react"

const queuedIncidents = [
  {
    id: "INC-2024-005",
    type: "Vehicle Fire",
    location: "Highway 95, Exit 12",
    priority: "Medium",
    waitTime: "2 min",
    reportedTime: "14:33",
    caller: "State Police",
  },
  {
    id: "INC-2024-006",
    type: "Medical Assist",
    location: "Senior Center, Main St",
    priority: "Low",
    waitTime: "5 min",
    reportedTime: "14:30",
    caller: "Facility Staff",
  },
  {
    id: "INC-2024-007",
    type: "Gas Leak",
    location: "Residential Area, Elm St",
    priority: "High",
    waitTime: "1 min",
    reportedTime: "14:34",
    caller: "Resident",
  },
]

export function DispatchQueue() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-chart-4" />
            Dispatch Queue
          </CardTitle>
          <Badge variant="destructive">{queuedIncidents.length} Pending</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {queuedIncidents.map((incident) => (
            <div key={incident.id} className="border border-border rounded-lg p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-chart-1" />
                    <h4 className="font-semibold text-sm">{incident.type}</h4>
                    <Badge
                      variant={
                        incident.priority === "High"
                          ? "default"
                          : incident.priority === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {incident.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">{incident.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-chart-1">Waiting {incident.waitTime}</p>
                  <p className="text-xs text-muted-foreground">{incident.reportedTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <MapPin className="h-3 w-3 text-muted-foreground" />
                <span>{incident.location}</span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">Caller: {incident.caller}</span>
                <Button size="sm" className="h-6 text-xs">
                  Dispatch Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
