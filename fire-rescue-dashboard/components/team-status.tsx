import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, Radio } from "lucide-react"

const teams = [
  {
    id: "Engine 1",
    status: "On Scene",
    location: "Oak Street Fire",
    members: 4,
    equipment: "Fire Engine, Ladder Truck",
  },
  {
    id: "Rescue 2",
    status: "En Route",
    location: "Pine Avenue Medical",
    members: 3,
    equipment: "Ambulance, Medical Kit",
  },
  {
    id: "Engine 3",
    status: "Available",
    location: "Station 3",
    members: 4,
    equipment: "Fire Engine",
  },
  {
    id: "Ladder 1",
    status: "Maintenance",
    location: "Station 1",
    members: 0,
    equipment: "Ladder Truck",
  },
]

export function TeamStatus() {
  return (
    <Card>
      <CardHeader className="pb-3 lg:pb-6">
        <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
          <Users className="h-4 w-4 lg:h-5 lg:w-5 text-chart-2" />
          Team Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 lg:space-y-4">
          {teams.map((team) => (
            <div key={team.id} className="border border-border rounded-lg p-3 lg:p-4">
              <div className="flex items-center justify-between mb-2 lg:mb-3">
                <h3 className="font-semibold text-sm lg:text-base">{team.id}</h3>
                <Badge
                  variant={
                    team.status === "On Scene"
                      ? "destructive"
                      : team.status === "En Route"
                        ? "default"
                        : team.status === "Available"
                          ? "secondary"
                          : "outline"
                  }
                  className="text-xs"
                >
                  {team.status}
                </Badge>
              </div>

              <div className="space-y-2 text-xs lg:text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                  <span className="leading-relaxed">{team.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                  <span>{team.members} members</span>
                </div>
                <div className="flex items-start gap-2">
                  <Radio className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <span className="text-xs lg:text-sm leading-relaxed">{team.equipment}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
