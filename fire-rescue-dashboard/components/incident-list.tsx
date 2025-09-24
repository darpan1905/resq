"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Clock, MapPin, Users, Phone, Eye, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const incidents = [
  {
    id: "INC-2024-001",
    type: "Structure Fire",
    location: "1247 Oak Street, Downtown",
    address: "1247 Oak Street, Downtown District",
    priority: "High",
    status: "Active",
    timeElapsed: "12 min",
    reportedTime: "14:23",
    teamsAssigned: 3,
    totalTeams: 4,
    progress: 75,
    caller: "John Smith",
    callerPhone: "(555) 123-4567",
    description:
      "Two-story residential building with heavy smoke visible from second floor windows. Possible occupants trapped.",
    coordinates: { lat: 40.7128, lng: -74.006 },
    assignedTeams: ["Engine 1", "Ladder 1", "Rescue 1"],
    incidentCommander: "Captain Johnson",
  },
  {
    id: "INC-2024-002",
    type: "Medical Emergency",
    location: "892 Pine Avenue, Westside",
    address: "892 Pine Avenue, Westside Shopping Center",
    priority: "Critical",
    status: "En Route",
    timeElapsed: "4 min",
    reportedTime: "14:31",
    teamsAssigned: 2,
    totalTeams: 2,
    progress: 25,
    caller: "Store Manager",
    callerPhone: "(555) 987-6543",
    description: "Male, approximately 60 years old, chest pain and difficulty breathing. Conscious but in distress.",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    assignedTeams: ["Rescue 2", "Ambulance 1"],
    incidentCommander: "Lieutenant Davis",
  },
  {
    id: "INC-2024-003",
    type: "Vehicle Accident",
    location: "Highway 101, Mile Marker 45",
    address: "Highway 101 Northbound, Mile Marker 45",
    priority: "Medium",
    status: "Responding",
    timeElapsed: "8 min",
    reportedTime: "14:27",
    teamsAssigned: 1,
    totalTeams: 2,
    progress: 40,
    caller: "State Police",
    callerPhone: "(555) 555-0123",
    description: "Multi-vehicle collision, 3 cars involved. Minor injuries reported, traffic blocked in left lane.",
    coordinates: { lat: 40.7505, lng: -73.9934 },
    assignedTeams: ["Engine 3"],
    incidentCommander: "Captain Wilson",
  },
  {
    id: "INC-2024-004",
    type: "Hazmat Spill",
    location: "Industrial Park, Building 7",
    address: "2150 Industrial Park Drive, Building 7",
    priority: "High",
    status: "Contained",
    timeElapsed: "45 min",
    reportedTime: "13:50",
    teamsAssigned: 2,
    totalTeams: 2,
    progress: 90,
    caller: "Facility Manager",
    callerPhone: "(555) 246-8135",
    description: "Chemical spill in warehouse area. Area evacuated, no injuries reported. Spill contained.",
    coordinates: { lat: 40.7282, lng: -74.0776 },
    assignedTeams: ["Hazmat 1", "Engine 4"],
    incidentCommander: "Chief Martinez",
  },
]

export function IncidentList() {
  const [expandedIncidents, setExpandedIncidents] = useState<string[]>([])

  const toggleExpanded = (incidentId: string) => {
    setExpandedIncidents((prev) =>
      prev.includes(incidentId) ? prev.filter((id) => id !== incidentId) : [...prev, incidentId],
    )
  }

  return (
    <div className="space-y-3 lg:space-y-4">
      {incidents.map((incident) => {
        const isExpanded = expandedIncidents.includes(incident.id)
        return (
          <Card key={incident.id} className="overflow-hidden">
            <CardHeader className="pb-3 lg:pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5 text-chart-1 flex-shrink-0" />
                    <CardTitle className="text-sm lg:text-lg">{incident.type}</CardTitle>
                    <Badge
                      variant={
                        incident.priority === "Critical"
                          ? "destructive"
                          : incident.priority === "High"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {incident.priority}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {incident.status}
                    </Badge>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs lg:text-sm text-muted-foreground">
                    <span className="font-mono">{incident.id}</span>
                    <span>Reported: {incident.reportedTime}</span>
                    <span className="hidden sm:inline">IC: {incident.incidentCommander}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Button size="sm" variant="outline" className="h-8 lg:h-9 bg-transparent">
                    <Eye className="h-3 w-3 lg:h-4 lg:w-4" />
                    <span className="hidden sm:inline ml-1">View</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleExpanded(incident.id)}
                    className="lg:hidden h-8 w-8 p-0"
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 lg:space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm lg:text-base leading-relaxed">{incident.address}</p>
                    <p className="text-xs lg:text-sm text-muted-foreground">{incident.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-3 text-xs lg:text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                    <span>{incident.timeElapsed}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                    <span>
                      {incident.teamsAssigned}/{incident.totalTeams} teams
                    </span>
                  </div>
                  <div className="col-span-2 lg:col-span-1 flex items-center gap-2">
                    <span className="text-xs lg:text-sm">{incident.progress}% complete</span>
                  </div>
                </div>

                <Progress value={incident.progress} className="h-2" />
              </div>

              {(isExpanded || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
                <div className="space-y-3 lg:space-y-4 pt-3 border-t border-border lg:border-t-0 lg:pt-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                    <div className="space-y-3 lg:space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-sm lg:text-base">Contact Information</h4>
                        <div className="flex items-center gap-2 text-xs lg:text-sm">
                          <Phone className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                          <span>
                            {incident.caller} - {incident.callerPhone}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2 text-sm lg:text-base">Description</h4>
                        <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed">
                          {incident.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 lg:space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-sm lg:text-base">Assigned Teams</h4>
                        <div className="flex flex-wrap gap-1 lg:gap-2">
                          {incident.assignedTeams.map((team) => (
                            <Badge key={team} variant="secondary" className="text-xs">
                              {team}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" className="flex-1 sm:flex-none text-xs bg-transparent">
                    Assign Team
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 sm:flex-none text-xs bg-transparent">
                    Update Status
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 sm:flex-none text-xs lg:hidden bg-transparent">
                    Edit
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 sm:flex-none text-xs bg-transparent">
                    View Map
                  </Button>
                  <Button size="sm" className="flex-1 sm:flex-none text-xs">
                    Dispatch
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
