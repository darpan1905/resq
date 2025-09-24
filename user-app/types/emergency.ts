export interface EmergencyReport {
  id: string
  type: 'fire' | 'medical' | 'accident' | 'other'
  severity: 'low' | 'medium' | 'high' | 'critical'
  location: {
    address: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  description: string
  // Optional image data URL (base64) captured by reporter
  image?: string
  // Optional human-readable AI summary produced from the image
  aiSummary?: string
  reportedAt: Date
  reporterInfo: {
    name: string
    phone: string
    email?: string
  }
  status: 'reported' | 'dispatched' | 'en-route' | 'on-scene' | 'resolved'
  assignedTeams: string[]
  estimatedArrival?: Date
  actualArrival?: Date
}

export interface FirefighterTeam {
  id: string
  name: string
  type: 'engine' | 'ladder' | 'rescue' | 'hazmat'
  status: 'available' | 'dispatched' | 'en-route' | 'on-scene'
  location: {
    lat: number
    lng: number
  }
  estimatedArrival?: Date
  members: number
  equipment: string[]
}

export interface AIInstruction {
  id: string
  emergencyId: string
  instruction: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  timestamp: Date
  isVoiceEnabled: boolean
}

export interface TrackingUpdate {
  teamId: string
  emergencyId: string
  location: {
    lat: number
    lng: number
  }
  status: string
  estimatedArrival: Date
  timestamp: Date
}
