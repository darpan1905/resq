import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Shield, Truck, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total Teams",
    value: "12",
    description: "Active fire teams",
    icon: Users,
    color: "text-chart-2",
  },
  {
    title: "On Duty",
    value: "8",
    description: "Teams currently on duty",
    icon: Shield,
    color: "text-chart-3",
  },
  {
    title: "Equipment Ready",
    value: "95%",
    description: "Operational equipment",
    icon: Truck,
    color: "text-chart-4",
  },
  {
    title: "Active Deployments",
    value: "4",
    description: "Teams on incidents",
    icon: AlertTriangle,
    color: "text-chart-1",
  },
]

export function TeamStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
              {stat.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
