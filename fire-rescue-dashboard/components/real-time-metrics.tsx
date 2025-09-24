import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const metrics = [
  {
    title: "Response Time",
    value: "4.2 min",
    change: "-12%",
    trend: "down",
    description: "Average response time today",
  },
  {
    title: "Active Teams",
    value: "12",
    change: "+2",
    trend: "up",
    description: "Teams currently deployed",
  },
  {
    title: "Incidents Today",
    value: "23",
    change: "+8%",
    trend: "up",
    description: "Total incidents handled",
  },
  {
    title: "Equipment Status",
    value: "98%",
    change: "+1%",
    trend: "up",
    description: "Operational equipment",
  },
]

export function RealTimeMetrics() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="pb-2 px-3 pt-3 lg:px-6 lg:pt-6">
            <CardTitle className="text-xs lg:text-sm font-medium text-muted-foreground leading-tight">
              {metric.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3 lg:px-6 lg:pb-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <div className="text-lg lg:text-2xl font-bold leading-none">{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1 leading-tight">{metric.description}</p>
              </div>
              <div
                className={`flex items-center gap-1 text-xs lg:text-sm flex-shrink-0 ml-2 ${
                  metric.trend === "up" ? "text-chart-3" : "text-chart-1"
                }`}
              >
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 lg:h-4 lg:w-4" />
                ) : (
                  <TrendingDown className="h-3 w-3 lg:h-4 lg:w-4" />
                )}
                <span>{metric.change}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
