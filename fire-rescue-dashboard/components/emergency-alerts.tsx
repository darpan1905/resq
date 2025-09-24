import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, X, ExternalLink } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "Weather Alert",
    message: "High wind warning in effect - Exercise caution with aerial operations",
    severity: "warning",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "Equipment Alert",
    message: "Ladder Truck 1 scheduled for maintenance - Reduced capacity",
    severity: "info",
    time: "15 min ago",
  },
]

export function EmergencyAlerts() {
  if (alerts.length === 0) return null

  return (
    <div className="space-y-2">
      {alerts.map((alert) => (
        <Card
          key={alert.id}
          className={`border-l-4 ${alert.severity === "warning" ? "border-l-chart-4" : "border-l-chart-2"}`}
        >
          <CardContent className="p-3 lg:p-4">
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div className="flex items-start gap-2 lg:gap-3 flex-1 min-w-0">
                <AlertTriangle
                  className={`h-4 w-4 lg:h-5 lg:w-5 mt-0.5 flex-shrink-0 ${alert.severity === "warning" ? "text-chart-4" : "text-chart-2"}`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                    <h4 className="font-semibold text-sm lg:text-base truncate">{alert.type}</h4>
                    <Badge variant="outline" className="text-xs w-fit whitespace-nowrap">
                      {alert.time}
                    </Badge>
                  </div>
                  <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed break-words">{alert.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="h-8 w-8 p-0 lg:h-9 lg:w-9 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0"
                >
                  <ExternalLink className="h-3 w-3 lg:h-4 lg:w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="h-8 w-8 p-0 lg:h-9 lg:w-9 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0"
                >
                  <X className="h-3 w-3 lg:h-4 lg:w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
