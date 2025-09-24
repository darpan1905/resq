"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin, Clock, Users, Phone, Navigation, CheckCircle } from "lucide-react"
import { emergencyService, EmergencyReport, FirefighterTeam } from '@/lib/emergency-service'
import { formatTime, getSeverityColor, getStatusColor } from '@/lib/utils'

export function EmergencyManagement() {
  const [emergencies, setEmergencies] = useState<EmergencyReport[]>([])
  const [availableTeams, setAvailableTeams] = useState<FirefighterTeam[]>([])
  const [selectedEmergency, setSelectedEmergency] = useState<EmergencyReport | null>(null)
  const [newEmergencyAlert, setNewEmergencyAlert] = useState<EmergencyReport | null>(null)
  const [trackedTeam, setTrackedTeam] = useState<string | null>(null)
  const [teamState, setTeamState] = useState<FirefighterTeam | null>(null)

  useEffect(() => {
    // Load initial data
    const initialEmergencies = emergencyService.getEmergencies()
    const initialTeams = emergencyService.getAvailableTeams()
    
    console.log('🚨 EmergencyManagement: Initial emergencies:', initialEmergencies)
    console.log('🚨 EmergencyManagement: Initial teams:', initialTeams)
    
    setEmergencies(initialEmergencies)
    setAvailableTeams(initialTeams)

    // Subscribe to updates
    const unsubscribeEmergencies = emergencyService.onEmergenciesChange((newEmergencies) => {
      console.log('🚨 EmergencyManagement: Emergency update received:', newEmergencies)
      // Update list and detect newly added emergency by id diff (works with newest-first ordering)
      setEmergencies(prevEmergencies => {
        try {
          if (newEmergencies.length > prevEmergencies.length) {
            const prevIds = new Set(prevEmergencies.map(e => e.id))
            const added = newEmergencies.find(e => !prevIds.has(e.id))
            if (added) {
              console.log('🚨 EmergencyManagement: New emergency detected:', added)
              setNewEmergencyAlert(added)
              // Auto-dismiss alert after 10 seconds
              setTimeout(() => setNewEmergencyAlert(null), 10000)
            }
          }
        } catch (err) {
          console.error('Error detecting new emergency:', err)
        }
        return newEmergencies
      })
    })
    
    const unsubscribeTeams = emergencyService.onTeamsChange((teams) => {
      console.log('🚨 EmergencyManagement: Team update received:', teams)
      setAvailableTeams(teams.filter(team => team.status === 'available'))
    })

    return () => {
      unsubscribeEmergencies()
      unsubscribeTeams()
      // Close WebSocket if open
      try {
        ;(window as any).__fireRescueWS?.close()
        delete (window as any).__fireRescueWS
      } catch (e) {
        // ignore
      }
    }
  }, []) // Remove dependencies to prevent re-subscription

  // Keep a separate subscription for team details when tracking
  useEffect(() => {
    if (!trackedTeam) return
    const unsubscribe = emergencyService.onTeamsChange((teams) => {
      const t = teams.find(x => x.id === trackedTeam) || null
      setTeamState(t)
    })
    // seed initial value
    setTeamState(emergencyService.getAllTeams().find(t => t.id === trackedTeam) || null)
    return unsubscribe
  }, [trackedTeam])

  useEffect(() => {
    // Connect to backend WebSocket to receive new emergencies
    if (typeof window !== 'undefined') {
      try {
        const host = window.location.hostname === 'localhost' ? 'localhost:4000' : window.location.host
        const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
        const wsUrl = `${protocol}://${host}/ws`
        const ws = new WebSocket(wsUrl)
        ;(window as any).__fireRescueWS = ws

        ws.addEventListener('open', () => console.log('WebSocket connected to', wsUrl))

        ws.addEventListener('message', (ev) => {
          try {
            const msg = JSON.parse(ev.data)
            if (msg && msg.type === 'new-emergency') {
              console.log('🛰️ WS new-emergency received:', msg.data)
              emergencyService.ingestExternalEmergency(msg.data)
            }
          } catch (err) {
            console.error('Error parsing WS message:', err)
          }
        })

        ws.addEventListener('close', () => console.log('WebSocket closed'))
        ws.addEventListener('error', (err) => console.warn('WebSocket error', err))
      } catch (err) {
        console.error('Error setting up WebSocket connection:', err)
      }
    }
  }, [])

  const handleTestEmergency = () => {
    // Add a test emergency directly to the service
    const testEmergency = {
      type: 'fire' as const,
      severity: 'high' as const,
      location: {
        address: 'Test Location, Dashboard',
        coordinates: {
          lat: 19.0760 + (Math.random() - 0.5) * 0.01,
          lng: 72.8777 + (Math.random() - 0.5) * 0.01
        }
      },
      description: 'Test fire emergency from dashboard - heavy smoke visible',
      reporterInfo: {
        name: 'Dashboard Test',
        phone: '(555) 999-8888',
        email: 'test@dashboard.com'
      }
    }
    
    console.log('🚨 Dashboard: Adding test emergency:', testEmergency)
    emergencyService.reportEmergency(testEmergency)
  }

  const handleDispatchTeams = (emergencyId: string, teamIds: string[]) => {
    emergencyService.assignTeamsToEmergency(emergencyId, teamIds)
    
    // Simulate team movement
    teamIds.forEach(teamId => {
      setTimeout(() => {
        emergencyService.updateTeamStatus(teamId, 'en-route')
      }, 1000)
    })
  }

  const getPriorityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* New Emergency Alert */}
      {newEmergencyAlert && (
        <div className="fixed top-4 right-4 z-50 max-w-md">
          <Card className="border-red-500 bg-red-50 shadow-lg animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-full">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-red-800">🚨 NEW EMERGENCY ALERT</h3>
                    <p className="text-sm text-red-700">
                      {newEmergencyAlert.type.toUpperCase()} - {newEmergencyAlert.severity.toUpperCase()}
                    </p>
                    <p className="text-xs text-red-600 truncate max-w-xs">
                      {newEmergencyAlert.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setNewEmergencyAlert(null)}
                  className="text-red-600 hover:text-red-800"
                >
                  ×
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Active Emergencies */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Active Emergencies ({emergencies.length})
            </CardTitle>
            <Button 
              onClick={handleTestEmergency}
              variant="outline" 
              size="sm"
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Test Emergency
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {emergencies.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No active emergencies</p>
            </div>
          ) : (
            <div className="space-y-4">
              {emergencies.map((emergency) => (
                <div key={emergency.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{emergency.type.toUpperCase()}</h3>
                        <Badge className={getPriorityColor(emergency.severity)}>
                          {emergency.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(emergency.status)}>
                          {emergency.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">ID: {emergency.id}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {emergency.location.address}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {formatTime(emergency.reportedAt)}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedEmergency(emergency)}
                    >
                      View Details
                    </Button>
                  </div>

                  <div className="flex gap-4 items-start mb-4">
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{emergency.description}</p>
                      {emergency.aiSummary && (
                        <p className="text-sm text-gray-800 mt-2 font-medium">AI: {emergency.aiSummary}</p>
                      )}
                    </div>
                    {emergency.image && (
                      <div className="w-24 h-16 overflow-hidden rounded border">
                        <img src={emergency.image} alt="evidence" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>

                  {emergency.status === 'reported' && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-semibold text-yellow-800 mb-2">Dispatch Teams</h4>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {availableTeams.map((team) => (
                          <Button
                            key={team.id}
                            variant="outline"
                            size="sm"
                            onClick={() => handleDispatchTeams(emergency.id, [team.id])}
                            className="text-xs"
                          >
                            <Users className="h-3 w-3 mr-1" />
                            {team.name}
                          </Button>
                        ))}
                      </div>
                      <p className="text-xs text-yellow-700">
                        Click on available teams to dispatch them to this emergency
                      </p>
                    </div>
                  )}

                  {emergency.assignedTeams.length > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-2">Assigned Teams</h4>
                      <div className="flex flex-wrap gap-2">
                        {emergency.assignedTeams.map((teamId) => {
                          const team = emergencyService.getAllTeams().find(t => t.id === teamId)
                          return team ? (
                            <Badge key={teamId} variant="secondary" className="text-xs">
                              <Users className="h-3 w-3 mr-1" />
                              <div className="flex items-center gap-2">
                                <span>{team.name} ({team.status})</span>
                                <button
                                  onClick={() => {
                                    try {
                                      // Start the simulated tracking for this team towards the emergency
                                      emergencyService.startTrackingTeam(team.id, emergency.id)
                                    } catch (err) {
                                      console.warn('Failed to start tracking team', err)
                                    }
                                    // Open the tracking panel
                                    setTrackedTeam(team.id)
                                  }}
                                  className="ml-2 text-xs text-blue-600 underline"
                                >
                                  Track
                                </button>
                              </div>
                            </Badge>
                          ) : null
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Available Teams */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Available Teams ({availableTeams.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {availableTeams.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No available teams</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableTeams.map((team) => (
                <div key={team.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{team.name}</h3>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      Available
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{team.type.toUpperCase()} • {team.members} members</p>
                  <div className="text-xs text-gray-500">
                    <p>Equipment: {team.equipment.join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Emergency Details Modal */}
      {selectedEmergency && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Emergency Details
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSelectedEmergency(null)}>
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Emergency Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Type:</span> {selectedEmergency.type}
                    </div>
                    <div>
                      <span className="font-medium">Severity:</span> {selectedEmergency.severity}
                    </div>
                    <div>
                      <span className="font-medium">Status:</span> {selectedEmergency.status}
                    </div>
                    <div>
                      <span className="font-medium">Reported:</span> {formatTime(selectedEmergency.reportedAt)}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-sm">{selectedEmergency.location.address}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-sm">{selectedEmergency.description}</p>
                  {selectedEmergency.aiSummary && (
                    <div className="mt-2 p-2 bg-gray-50 border rounded">
                      <strong className="text-sm">AI Summary:</strong>
                      <p className="text-sm mt-1">{selectedEmergency.aiSummary}</p>
                    </div>
                  )}
                  {selectedEmergency.image && (
                    <div className="mt-3">
                      <h4 className="font-medium mb-1">Image Evidence</h4>
                      <img src={selectedEmergency.image} alt="evidence" className="w-full rounded border" />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Reporter Information</h3>
                  <div className="text-sm space-y-1">
                    <p><span className="font-medium">Name:</span> {selectedEmergency.reporterInfo.name}</p>
                    <p><span className="font-medium">Phone:</span> {selectedEmergency.reporterInfo.phone}</p>
                    {selectedEmergency.reporterInfo.email && (
                      <p><span className="font-medium">Email:</span> {selectedEmergency.reporterInfo.email}</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

        {/* Tracking Panel */}
        {trackedTeam && teamState && (
          <div className="fixed bottom-6 right-6 z-50 w-80">
            <Card className="border-green-300 bg-white shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Tracking: {teamState.name}</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setTrackedTeam(null)}>Close</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm space-y-2">
                  <div>
                    <span className="font-medium">Status:</span> {teamState.status}
                  </div>
                  <div>
                    <span className="font-medium">Location:</span>
                    <div className="text-xs text-gray-600">{teamState.location.lat.toFixed(5)}, {teamState.location.lng.toFixed(5)}</div>
                  </div>
                  <div>
                    <span className="font-medium">ETA:</span>
                    <div className="text-xs text-gray-600">{teamState.estimatedArrival ? new Date(teamState.estimatedArrival).toLocaleTimeString() : '—'}</div>
                  </div>
                  <div>
                    <Button onClick={() => {
                      // Stop tracking (service will stop interval)
                      emergencyService.stopTrackingTeam(teamState.id)
                      setTrackedTeam(null)
                    }} variant="outline" size="sm" className="w-full">Stop Tracking</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
    </div>
  )
}
