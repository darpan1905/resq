"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Clock, MapPin, Users, Radio, Phone, Navigation, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const activeDispatches = [
  {
    id: "DISPATCH-001",
    incident: "INC-2024-001",
    type: "Structure Fire",
    location: "1247 Oak Street, Downtown",
    priority: "High",
    status: "Active Response",
    timeElapsed: "12 min",
    dispatchTime: "14:23",
    assignedTeams: ["Engine 1", "Ladder 1", "Rescue 1"],
    availableTeams: ["Engine 4"],
    responseProgress: 75,
    incidentCommander: "Captain Johnson",
    estimatedArrival: "2 min",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: "DISPATCH-002",
    incident: "INC-2024-002",
    type: "Medical Emergency",
    location: "892 Pine Avenue, Westside",
    priority: "Critical",
    status: "En Route",
    timeElapsed: "4 min",
    dispatchTime: "14:31",
    assignedTeams: ["Rescue 2", "Ambulance 1"],
    availableTeams: ["Engine 2"],
    responseProgress: 25,
    incidentCommander: "Lieutenant Davis",
    estimatedArrival: "3 min",
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
  {
    id: "DISPATCH-003",
    incident: "INC-2024-004",
    type: "Hazmat Spill",
    location: "Industrial Park, Building 7",
    priority: "High",
    status: "Containment",
    timeElapsed: "45 min",
    dispatchTime: "13:50",
    assignedTeams: ["Hazmat 1", "Engine 4"],
    availableTeams: [],
    responseProgress: 90,
    incidentCommander: "Chief Martinez",
    estimatedArrival: "On Scene",
    coordinates: { lat: 40.7282, lng: -74.0776 },
  },
]

export function DispatchBoard() {
  const [expandedDispatches, setExpandedDispatches] = useState<string[]>([])

  const toggleExpanded = (dispatchId: string) => {
    setExpandedDispatches((prev) =>
      prev.includes(dispatchId) ? prev.filter((id) => id !== dispatchId) : [...prev, dispatchId],
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3 lg:pb-6">
        <CardTitle className="flex items-center gap-2 text-base lg:text-lg">
          <Radio className="h-4 w-4 lg:h-5 lg:w-5 text-chart-1" />
          Active Dispatches
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 lg:space-y-6">
          {activeDispatches.map((dispatch) => {
            const isExpanded = expandedDispatches.includes(dispatch.id)
            return (
              <div key={dispatch.id} className="border border-border rounded-lg p-3 lg:p-4 space-y-3 lg:space-y-4">
                <div className="flex items-start justify-between gap-2 sm:gap-3">
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5 text-chart-1 flex-shrink-0" />
                      <h3 className="font-semibold text-sm lg:text-lg truncate">{dispatch.type}</h3>
                      <div className="flex gap-1 sm:gap-2 flex-wrap">
                        <Badge
                          variant={
                            dispatch.priority === "Critical"
                              ? "destructive"
                              : dispatch.priority === "High"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs whitespace-nowrap"
                        >
                          {dispatch.priority}
                        </Badge>
                        <Badge variant="outline" className="text-xs whitespace-nowrap">
                          {dispatch.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs lg:text-sm text-muted-foreground">
                      <span className="font-mono truncate">{dispatch.id}</span>
                      <span className="truncate">Dispatched: {dispatch.dispatchTime}</span>
                      <span className="hidden sm:inline truncate">IC: {dispatch.incidentCommander}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-8 lg:h-9 bg-transparent min-w-[44px] sm:min-w-0"
                    >
                      <Navigation className="h-3 w-3 lg:h-4 lg:w-4" />
                      <span className="hidden sm:inline ml-1 whitespace-nowrap">Track</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleExpanded(dispatch.id)}
                      className="lg:hidden h-8 w-8 p-0 min-w-[44px]"
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-sm lg:text-base leading-relaxed">{dispatch.location}</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">ETA: {dispatch.estimatedArrival}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 lg:gap-4">
                    <div className="flex items-center gap-2 text-xs lg:text-sm">
                      <Clock className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                      <span>{dispatch.timeElapsed} elapsed</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs lg:text-sm">
                      <Users className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                      <span>{dispatch.assignedTeams.length} teams</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs lg:text-sm">
                      <span>Response Progress</span>
                      <span>{dispatch.responseProgress}%</span>
                    </div>
                    <Progress value={dispatch.responseProgress} className="h-2" />
                  </div>
                </div>

                {(isExpanded || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
                  <div className="space-y-3 pt-3 border-t border-border lg:border-t-0 lg:pt-0">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Assigned Teams</h4>
                      <div className="flex flex-wrap gap-1 lg:gap-2">
                        {dispatch.assignedTeams.map((team) => (
                          <Badge key={team} variant="secondary" className="text-xs">
                            {team}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {dispatch.availableTeams.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-sm mb-2">Available for Assignment</h4>
                        <div className="flex flex-wrap gap-1 lg:gap-2">
                          {dispatch.availableTeams.map((team) => (
                            <Badge
                              key={team}
                              variant="outline"
                              className="text-xs cursor-pointer hover:bg-accent active:bg-accent/80 transition-colors"
                            >
                              + {team}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-3 pt-3 border-t border-border">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 sm:flex-none text-xs bg-transparent min-h-[44px] sm:min-h-0 whitespace-nowrap"
                    >
                      Add Team
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 sm:flex-none text-xs bg-transparent min-h-[44px] sm:min-h-0 whitespace-nowrap"
                    >
                      Update Status
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 sm:flex-none text-xs lg:hidden bg-transparent min-h-[44px] sm:min-h-0"
                    >
                      <Phone className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex gap-1 sm:gap-2">
                    <Button 
                      size="sm" 
                      variant="destructive" 
                      className="flex-1 sm:flex-none text-xs min-h-[44px] sm:min-h-0 whitespace-nowrap"
                    >
                      Emergency Alert
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
