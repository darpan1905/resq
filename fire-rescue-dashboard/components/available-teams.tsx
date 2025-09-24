import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, MapPin, Truck } from "lucide-react"

const availableTeams = [
  {
    id: "engine-3",
    name: "Engine 3",
    type: "Engine",
    station: "Station 3",
    members: 4,
    equipment: "Fire Engine E3",
    readiness: 100,
    location: "Station 3",
  },
  {
    id: "ambulance-1",
    name: "Ambulance 1",
    type: "EMS",
    station: "Station 2",
    members: 2,
    equipment: "Ambulance A1",
    readiness: 100,
    location: "Station 2",
  },
  {
    id: "engine-2",
    name: "Engine 2",
    type: "Engine",
    station: "Station 2",
    members: 3,
    equipment: "Fire Engine E2",
    readiness: 95,
    location: "Station 2",
  },
  {
    id: "rescue-3",
    name: "Rescue 3",
    type: "Rescue",
    station: "Station 4",
    members: 3,
    equipment: "Rescue Unit R3",
    readiness: 90,
    location: "Station 4",
  },
]

export function AvailableTeams() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-chart-3" />
            Available Teams
          </CardTitle>
          <Badge variant="secondary">{availableTeams.length} Ready</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {availableTeams.map((team) => (
            <div key={team.id} className="border border-border rounded-lg p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm">{team.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {team.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{team.station}</p>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-medium ${team.readiness === 100 ? "text-chart-3" : "text-chart-4"}`}>
                    {team.readiness}% Ready
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  <span>{team.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 text-muted-foreground" />
                  <span>{team.members} members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-3 w-3 text-muted-foreground" />
                  <span>{team.equipment}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent">
                  Quick Assign
                </Button>
                <Button size="sm" className="h-6 text-xs">
                  Dispatch
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
