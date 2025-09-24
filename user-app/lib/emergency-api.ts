// Emergency API for communication with admin dashboard
import { sharedEmergencyService, EmergencyReport, FirefighterTeam, TrackingUpdate } from './shared-emergency-service'

// Export the service for components to use
export { sharedEmergencyService as emergencyService }

class EmergencyAPI {
  async reportEmergency(emergency: Omit<EmergencyReport, 'id' | 'reportedAt' | 'status' | 'assignedTeams'>): Promise<EmergencyReport> {
    // Use the shared service to report emergency
    const newEmergency = sharedEmergencyService.reportEmergency(emergency)

    // Fire-and-forget POST to backend so server can broadcast to other dashboards/clients
    try {
      const base = typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:4000' : `${window.location.protocol}//${window.location.host}`
      fetch(`${base}/emergencies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEmergency)
      }).then(async (res) => {
        if (!res.ok) {
          console.warn('Backend responded with non-OK status for /emergencies POST')
        }
      }).catch(err => {
        console.warn('Failed to POST emergency to backend (falling back to local):', err)
      })
    } catch (err) {
      console.warn('Error while attempting to POST to backend:', err)
    }

    // Simulate network delay to keep behavior consistent for callers
    await new Promise(resolve => setTimeout(resolve, 500))

    console.log('🚨 Emergency reported (local + posted to backend):', newEmergency)

    return newEmergency
  }

  async getEmergencyStatus(emergencyId: string): Promise<EmergencyReport | null> {
    const emergencies = sharedEmergencyService.getEmergencies()
    return emergencies.find(e => e.id === emergencyId) || null
  }

  async getAssignedTeams(emergencyId: string): Promise<FirefighterTeam[]> {
    const emergency = await this.getEmergencyStatus(emergencyId)
    if (!emergency) return []
    
    const allTeams = sharedEmergencyService.getAllTeams()
    return allTeams.filter(team => emergency.assignedTeams.includes(team.id))
  }

  async getTrackingUpdates(emergencyId: string): Promise<TrackingUpdate[]> {
    // For now, return empty array - tracking updates would be implemented separately
    return []
  }

  // Real-time updates using the shared service
  startPolling(emergencyId: string, onUpdate: (emergency: EmergencyReport) => void): () => void {
    // Subscribe to emergency changes
    const unsubscribe = sharedEmergencyService.onEmergenciesChange((emergencies) => {
      const emergency = emergencies.find(e => e.id === emergencyId)
      if (emergency) {
        onUpdate(emergency)
      }
    })
    
    return unsubscribe
  }
}

export const emergencyAPI = new EmergencyAPI()
