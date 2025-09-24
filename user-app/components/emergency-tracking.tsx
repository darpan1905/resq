"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FireLoader } from '@/components/fire-loader'
import { EmergencyReport, FirefighterTeam, TrackingUpdate } from '@/types/emergency'
import { formatTime, formatETA, getStatusColor } from '@/lib/utils'
import { emergencyService } from '@/lib/emergency-api'
import { MapPin, Clock, Users, Phone, AlertTriangle, Navigation } from 'lucide-react'

interface EmergencyTrackingProps {
  emergency: EmergencyReport
}

export function EmergencyTracking({ emergency }: EmergencyTrackingProps) {
  const [trackingUpdates, setTrackingUpdates] = useState<TrackingUpdate[]>([])
  const [assignedTeams, setAssignedTeams] = useState<FirefighterTeam[]>([])
  const [currentStatus, setCurrentStatus] = useState(emergency.status)
  const [currentEmergency, setCurrentEmergency] = useState(emergency)

  // Real-time updates using the shared service
  useEffect(() => {
    const unsubscribe = emergencyService.onEmergenciesChange((emergencies) => {
      const updatedEmergency = emergencies.find(e => e.id === emergency.id)
      if (updatedEmergency) {
        setCurrentEmergency(updatedEmergency)
        setCurrentStatus(updatedEmergency.status)

        // Update assigned teams
        if (updatedEmergency.assignedTeams.length > 0) {
          const allTeams = emergencyService.getAllTeams()
          const teams = allTeams.filter(team =>
            updatedEmergency.assignedTeams.includes(team.id)
          )
          setAssignedTeams(teams)
        }
      }
    })

    return unsubscribe
  }, [emergency.id])

  // Simulate team movement updates
  useEffect(() => {
    if (assignedTeams.length === 0) return

    const interval = setInterval(() => {
      setAssignedTeams(prev => prev.map(team => ({
        ...team,
        location: {
          lat: team.location.lat + (Math.random() - 0.5) * 0.001,
          lng: team.location.lng + (Math.random() - 0.5) * 0.001
        }
      })))
    }, 5000)

    return () => clearInterval(interval)
  }, [assignedTeams.length])

  const getStatusMessage = () => {
    switch (currentStatus) {
      case 'reported':
        return 'Emergency reported. Dispatching teams...'
      case 'dispatched':
        return 'Teams dispatched and en route'
      case 'en-route':
        return 'Firefighters are on their way'
      case 'on-scene':
        return 'Firefighters have arrived on scene'
      case 'resolved':
        return 'Emergency resolved'
      default:
        return 'Status unknown'
    }
  }

  return (
    <div className="space-y-6">
      {/* Emergency Status Card */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <CardTitle className="text-red-800">Emergency #{emergency.id}</CardTitle>
                <p className="text-sm text-red-600">{getStatusMessage()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FireLoader size="md" />
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentStatus)}`}>
                {currentStatus.toUpperCase()}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Location:</span>
              </div>
              <p className="text-sm text-gray-700 ml-6">{emergency.location.address}</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Reported:</span>
              </div>
              <p className="text-sm text-gray-700 ml-6">{formatTime(emergency.reportedAt)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Tracking */}
      {assignedTeams.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Assigned Teams
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignedTeams.map((team) => (
                <div key={team.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-full">
                        <Navigation className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{team.name}</h3>
                        <p className="text-sm text-gray-600">{team.type.toUpperCase()} • {team.members} members</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(team.status)}`}>
                      {team.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-1">Estimated Arrival:</p>
                      <p className="text-sm text-gray-600">
                        {team.estimatedArrival ? formatETA(team.estimatedArrival) : 'Calculating...'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-1">Equipment:</p>
                      <p className="text-sm text-gray-600">{team.equipment.join(', ')}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => (window.location.href = "tel:9518984481")}
              className="flex items-center justify-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Phone className="h-5 w-5 text-blue-600" />
              <span className="font-medium">Call 112</span>
            </button>

            <button className="flex items-center justify-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <MapPin className="h-5 w-5 text-green-600" />
              <span className="font-medium">Share Location</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
