"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { MapPin, Radio, Truck, Clock, Phone, Eye, UserPlus, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

const teams = [
  {
    id: "engine-1",
    name: "Engine Company 1",
    type: "Engine",
    station: "Station 1",
    status: "On Scene",
    location: "1247 Oak Street Fire",
    captain: {
      name: "Captain Johnson",
      avatar: "/firefighter-captain.jpg",
      phone: "(555) 123-4567",
    },
    members: [
      { name: "Lt. Smith", role: "Lieutenant", avatar: "/firefighter-hero.png" },
      { name: "FF. Brown", role: "Firefighter", avatar: "/firefighter-hero.png" },
      { name: "FF. Davis", role: "Firefighter", avatar: "/firefighter-hero.png" },
    ],
    equipment: {
      primary: "Fire Engine E1",
      secondary: ["Hoses", "Ladders", "SCBA"],
      readiness: 100,
    },
    currentIncident: "INC-2024-001",
    timeOnScene: "12 min",
    lastUpdate: "2 min ago",
  },
  {
    id: "rescue-2",
    name: "Rescue Squad 2",
    type: "Rescue",
    station: "Station 2",
    status: "En Route",
    location: "892 Pine Avenue Medical",
    captain: {
      name: "Lieutenant Davis",
      avatar: "/paramedic-captain.jpg",
      phone: "(555) 234-5678",
    },
    members: [
      { name: "EMT Wilson", role: "EMT-P", avatar: "/paramedic-scene.png" },
      { name: "EMT Garcia", role: "EMT-B", avatar: "/paramedic-scene.png" },
    ],
    equipment: {
      primary: "Rescue Unit R2",
      secondary: ["Medical Equipment", "Extraction Tools", "AED"],
      readiness: 95,
    },
    currentIncident: "INC-2024-002",
    timeOnScene: "4 min",
    lastUpdate: "1 min ago",
  },
  {
    id: "engine-3",
    name: "Engine Company 3",
    type: "Engine",
    station: "Station 3",
    status: "Available",
    location: "Station 3",
    captain: {
      name: "Captain Wilson",
      avatar: "/firefighter-captain.jpg",
      phone: "(555) 345-6789",
    },
    members: [
      { name: "Lt. Martinez", role: "Lieutenant", avatar: "/firefighter-hero.png" },
      { name: "FF. Johnson", role: "Firefighter", avatar: "/firefighter-hero.png" },
      { name: "FF. Lee", role: "Firefighter", avatar: "/firefighter-hero.png" },
      { name: "FF. Taylor", role: "Firefighter", avatar: "/firefighter-hero.png" },
    ],
    equipment: {
      primary: "Fire Engine E3",
      secondary: ["Hoses", "Foam System", "SCBA"],
      readiness: 100,
    },
    currentIncident: null,
    timeOnScene: null,
    lastUpdate: "5 min ago",
  },
  {
    id: "ladder-1",
    name: "Ladder Company 1",
    type: "Ladder",
    station: "Station 1",
    status: "Maintenance",
    location: "Station 1",
    captain: {
      name: "Captain Rodriguez",
      avatar: "/firefighter-captain.jpg",
      phone: "(555) 456-7890",
    },
    members: [
      { name: "Lt. Anderson", role: "Lieutenant", avatar: "/firefighter-hero.png" },
      { name: "FF. White", role: "Firefighter", avatar: "/firefighter-hero.png" },
    ],
    equipment: {
      primary: "Ladder Truck L1",
      secondary: ["Aerial Ladder", "Ventilation Equipment", "Rescue Tools"],
      readiness: 75,
    },
    currentIncident: null,
    timeOnScene: null,
    lastUpdate: "30 min ago",
  },
  {
    id: "hazmat-1",
    name: "Hazmat Team 1",
    type: "Hazmat",
    station: "Station 4",
    status: "On Scene",
    location: "Industrial Park Building 7",
    captain: {
      name: "Chief Martinez",
      avatar: "/hazmat-chief.jpg",
      phone: "(555) 567-8901",
    },
    members: [
      { name: "Specialist Chen", role: "Hazmat Specialist", avatar: "/hazmat-specialist.jpg" },
      { name: "Tech. Parker", role: "Hazmat Tech", avatar: "/hazmat-tech.jpg" },
    ],
    equipment: {
      primary: "Hazmat Unit H1",
      secondary: ["Detection Equipment", "Containment Supplies", "Decon Equipment"],
      readiness: 90,
    },
    currentIncident: "INC-2024-004",
    timeOnScene: "45 min",
    lastUpdate: "3 min ago",
  },
  {
    id: "ambulance-1",
    name: "Ambulance 1",
    type: "EMS",
    station: "Station 2",
    status: "Available",
    location: "Station 2",
    captain: {
      name: "Supervisor Thompson",
      avatar: "/ems-supervisor.jpg",
      phone: "(555) 678-9012",
    },
    members: [
      { name: "EMT Roberts", role: "EMT-P", avatar: "/paramedic-scene.png" },
      { name: "EMT Kim", role: "EMT-B", avatar: "/paramedic-scene.png" },
    ],
    equipment: {
      primary: "Ambulance A1",
      secondary: ["Advanced Life Support", "Cardiac Monitor", "Medications"],
      readiness: 100,
    },
    currentIncident: null,
    timeOnScene: null,
    lastUpdate: "8 min ago",
  },
]

export function TeamGrid() {
  const [expandedTeams, setExpandedTeams] = useState<string[]>([])

  const toggleExpanded = (teamId: string) => {
    setExpandedTeams((prev) => (prev.includes(teamId) ? prev.filter((id) => id !== teamId) : [...prev, teamId]))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
      {teams.map((team) => {
        const isExpanded = expandedTeams.includes(team.id)
        return (
          <Card key={team.id} className="overflow-hidden">
            <CardHeader className="pb-3 lg:pb-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0 flex-1">
                  <CardTitle className="text-sm lg:text-lg leading-tight">{team.name}</CardTitle>
                  <div className="flex flex-wrap items-center gap-1 lg:gap-2">
                    <Badge variant="outline" className="text-xs">
                      {team.type}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {team.station}
                    </Badge>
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
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 lg:h-9 lg:w-9">
                    <Eye className="h-3 w-3 lg:h-4 lg:w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toggleExpanded(team.id)}
                    className="lg:hidden h-8 w-8 p-0"
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 lg:space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 lg:gap-3">
                  <Avatar className="h-6 w-6 lg:h-8 lg:w-8 flex-shrink-0">
                    <AvatarImage src={team.captain.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-xs">
                      {team.captain.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-xs lg:text-sm leading-tight">{team.captain.name}</p>
                    <p className="text-xs text-muted-foreground">Team Captain</p>
                  </div>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0 lg:h-9 lg:w-9 flex-shrink-0">
                    <Phone className="h-3 w-3 lg:h-4 lg:w-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs lg:text-sm">
                    <MapPin className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                    <span className="leading-relaxed">{team.location}</span>
                  </div>

                  {team.timeOnScene && (
                    <div className="flex items-center gap-2 text-xs lg:text-sm">
                      <Clock className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                      <span>On scene: {team.timeOnScene}</span>
                    </div>
                  )}
                </div>
              </div>

              {(isExpanded || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
                <div className="space-y-3 lg:space-y-4 pt-3 border-t border-border lg:border-t-0 lg:pt-0">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs lg:text-sm">
                      <span className="font-medium">Team Members ({team.members.length})</span>
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0 lg:h-8 lg:w-8">
                        <UserPlus className="h-3 w-3 lg:h-4 lg:w-4" />
                      </Button>
                    </div>
                    <div className="flex gap-1 lg:flex-wrap overflow-x-auto pb-2 lg:pb-0">
                      {team.members.map((member, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-1 bg-muted rounded-md px-2 py-1 flex-shrink-0"
                        >
                          <Avatar className="h-3 w-3 lg:h-4 lg:w-4">
                            <AvatarImage src={member.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs whitespace-nowrap">{member.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs lg:text-sm">
                      <span className="font-medium">Equipment Status</span>
                      <span className="text-xs text-muted-foreground">{team.equipment.readiness}%</span>
                    </div>
                    <Progress value={team.equipment.readiness} className="h-2" />
                    <div className="flex items-center gap-2 text-xs lg:text-sm">
                      <Truck className="h-3 w-3 lg:h-4 lg:w-4 text-muted-foreground flex-shrink-0" />
                      <span className="leading-relaxed">{team.equipment.primary}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="text-xs bg-transparent">
                    <Radio className="h-3 w-3 lg:h-4 lg:w-4" />
                    <span className="hidden sm:inline ml-1">Contact</span>
                  </Button>
                  {team.status === "Available" && (
                    <Button size="sm" className="text-xs">
                      Dispatch
                    </Button>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">Updated {team.lastUpdate}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
