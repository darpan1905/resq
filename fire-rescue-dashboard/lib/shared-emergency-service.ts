// Shared Emergency Service for real-time communication between user and admin apps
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

// Keyword detection for automatic categorization
const FIRE_KEYWORDS = [
  'fire', 'burning', 'smoke', 'flame', 'blaze', 'ignite', 'combust', 'arson',
  'explosion', 'detonation', 'gas leak', 'electrical fire', 'kitchen fire',
  'wildfire', 'forest fire', 'building fire', 'house fire', 'apartment fire'
]

const MEDICAL_KEYWORDS = [
  'medical', 'emergency', 'ambulance', 'hospital', 'injury', 'wound', 'bleeding',
  'unconscious', 'heart attack', 'stroke', 'seizure', 'breathing', 'choking',
  'allergic reaction', 'overdose', 'poisoning', 'accident', 'fall', 'trauma'
]

const ACCIDENT_KEYWORDS = [
  'accident', 'crash', 'collision', 'vehicle', 'car', 'truck', 'motorcycle',
  'pedestrian', 'hit and run', 'overturned', 'rollover', 'fender bender',
  'traffic', 'highway', 'intersection', 'road', 'street'
]

const HAZMAT_KEYWORDS = [
  'hazmat', 'chemical', 'spill', 'leak', 'toxic', 'poisonous', 'gas',
  'radiation', 'contamination', 'hazardous', 'dangerous', 'explosive'
]

// Global emergency service instance
class SharedEmergencyService {
  private emergencies: EmergencyReport[] = []
  private teams: FirefighterTeam[] = []
  private listeners: ((emergencies: EmergencyReport[]) => void)[] = []
  private teamListeners: ((teams: FirefighterTeam[]) => void)[] = []

  constructor() {
    this.initializeSampleTeams()
    this.initializeSampleEmergencies()
    this.loadFromLocalStorage()
    this.setupStorageListener()
    this.setupPolling()
  }

  // Keyword detection for automatic categorization
  detectEmergencyType(description: string): 'fire' | 'medical' | 'accident' | 'other' {
    const desc = description.toLowerCase()
    
    // Check for fire keywords
    if (FIRE_KEYWORDS.some(keyword => desc.includes(keyword))) {
      return 'fire'
    }
    
    // Check for medical keywords
    if (MEDICAL_KEYWORDS.some(keyword => desc.includes(keyword))) {
      return 'medical'
    }
    
    // Check for accident keywords
    if (ACCIDENT_KEYWORDS.some(keyword => desc.includes(keyword))) {
      return 'accident'
    }
    
    // Check for hazmat keywords (treat as fire for now)
    if (HAZMAT_KEYWORDS.some(keyword => desc.includes(keyword))) {
      return 'fire'
    }
    
    return 'other'
  }

  // Severity detection based on keywords
  detectSeverity(description: string, type: string): 'low' | 'medium' | 'high' | 'critical' {
    const desc = description.toLowerCase()
    
    // Critical keywords
    const criticalKeywords = ['explosion', 'multiple', 'trapped', 'unconscious', 'bleeding', 'critical', 'urgent', 'immediate']
    if (criticalKeywords.some(keyword => desc.includes(keyword))) {
      return 'critical'
    }
    
    // High severity keywords
    const highKeywords = ['fire', 'smoke', 'burning', 'injury', 'accident', 'emergency', 'serious']
    if (highKeywords.some(keyword => desc.includes(keyword))) {
      return 'high'
    }
    
    // Medium severity keywords
    const mediumKeywords = ['problem', 'issue', 'concern', 'suspicious', 'unusual']
    if (mediumKeywords.some(keyword => desc.includes(keyword))) {
      return 'medium'
    }
    
    return 'low'
  }

  // Emergency Management
  reportEmergency(emergency: Omit<EmergencyReport, 'id' | 'reportedAt' | 'status' | 'assignedTeams'>): EmergencyReport {
    // Auto-detect type and severity based on description
    const detectedType = this.detectEmergencyType(emergency.description)
    const detectedSeverity = this.detectSeverity(emergency.description, detectedType)
    
    const newEmergency: EmergencyReport = {
      ...emergency,
      type: detectedType,
      severity: detectedSeverity,
      id: `EMERGENCY-${Date.now()}`,
      reportedAt: new Date(),
      status: 'reported',
      assignedTeams: [],
      image: (emergency as any).image,
      aiSummary: (emergency as any).aiSummary
    }
    
    this.emergencies.push(newEmergency)
    this.notifyListeners()
    
    // Save to localStorage for cross-app communication
    this.saveToLocalStorage()
    
    // Log for debugging
    console.log('🚨 New Emergency Reported:', {
      id: newEmergency.id,
      type: newEmergency.type,
      severity: newEmergency.severity,
      description: newEmergency.description,
      detectedKeywords: this.extractKeywords(emergency.description)
    })
    
    return newEmergency
  }

  extractKeywords(description: string): string[] {
    const desc = description.toLowerCase()
    const allKeywords = [...FIRE_KEYWORDS, ...MEDICAL_KEYWORDS, ...ACCIDENT_KEYWORDS, ...HAZMAT_KEYWORDS]
    return allKeywords.filter(keyword => desc.includes(keyword))
  }

  getEmergencies(): EmergencyReport[] {
    return [...this.emergencies].slice().sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime())
  }

  getActiveEmergencies(): EmergencyReport[] {
    return this.emergencies.filter(e => e.status !== 'resolved').slice().sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime())
  }

  updateEmergencyStatus(id: string, status: EmergencyReport['status']): void {
    const emergency = this.emergencies.find(e => e.id === id)
    if (emergency) {
      emergency.status = status
      this.notifyListeners()
      this.saveToLocalStorage()
    }
  }

  assignTeamsToEmergency(emergencyId: string, teamIds: string[]): void {
    const emergency = this.emergencies.find(e => e.id === emergencyId)
    if (emergency) {
      emergency.assignedTeams = teamIds
      emergency.status = 'dispatched'
      
      // Update team statuses
      teamIds.forEach(teamId => {
        const team = this.teams.find(t => t.id === teamId)
        if (team) {
          team.status = 'dispatched'
        }
      })
      
      this.notifyListeners()
      this.notifyTeamListeners()
      this.saveToLocalStorage()

      // Start tracking assigned teams toward the emergency
      teamIds.forEach(teamId => this.startTrackingTeam(teamId, emergencyId))
    }
  }

  // Simple tracking simulation: move team toward emergency coordinates and compute ETA
  private trackingIntervals: Record<string, number> = {}

  startTrackingTeam(teamId: string, emergencyId: string, speedKmph = 40) {
    const team = this.teams.find(t => t.id === teamId)
    const emergency = this.emergencies.find(e => e.id === emergencyId)
    if (!team || !emergency) return

    // Clear existing interval if any
    this.stopTrackingTeam(teamId)

    const toRad = (deg: number) => deg * Math.PI / 180
    const earthKm = 6371

    const distanceKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
      const dLat = toRad(b.lat - a.lat)
      const dLon = toRad(b.lng - a.lng)
      const lat1 = toRad(a.lat)
      const lat2 = toRad(b.lat)
      const sinDlat = Math.sin(dLat / 2)
      const sinDlon = Math.sin(dLon / 2)
      const hav = sinDlat * sinDlat + sinDlon * sinDlon * Math.cos(lat1) * Math.cos(lat2)
      const c = 2 * Math.atan2(Math.sqrt(hav), Math.sqrt(1 - hav))
      return earthKm * c
    }

    // Compute initial ETA and set estimatedArrival on team
    const dist = distanceKm(team.location, emergency.location.coordinates)
    const hours = dist / speedKmph
    team.estimatedArrival = new Date(Date.now() + hours * 3600 * 1000)
    this.notifyTeamListeners()

    // Simulate movement every 3 seconds
    const intervalId = window.setInterval(() => {
      const curr = team.location
      const target = emergency.location.coordinates
      const remainingKm = distanceKm(curr, target)

      // If very close, mark on-scene and stop
      if (remainingKm < 0.05) {
        team.location = { ...target }
        team.status = 'on-scene'
        team.estimatedArrival = new Date()
        this.notifyTeamListeners()
        this.updateEmergencyStatus(emergencyId, 'on-scene')
        this.stopTrackingTeam(teamId)
        return
      }

      // Move a small step toward target based on speed and interval
      const stepSeconds = 3
      const stepKm = (speedKmph / 3600) * stepSeconds
      const frac = Math.min(1, stepKm / remainingKm)
      const nextLat = curr.lat + (target.lat - curr.lat) * frac
      const nextLng = curr.lng + (target.lng - curr.lng) * frac
      team.location = { lat: nextLat, lng: nextLng }

      // Recompute ETA
      const remAfter = distanceKm(team.location, target)
      const hoursLeft = remAfter / speedKmph
      team.estimatedArrival = new Date(Date.now() + hoursLeft * 3600 * 1000)
      team.status = 'en-route'
      this.notifyTeamListeners()
    }, 3000)

    this.trackingIntervals[teamId] = intervalId
  }

  stopTrackingTeam(teamId: string) {
    const id = this.trackingIntervals[teamId]
    if (id) {
      clearInterval(id)
      delete this.trackingIntervals[teamId]
    }
  }

  // Team Management
  getAvailableTeams(): FirefighterTeam[] {
    return this.teams.filter(team => team.status === 'available')
  }

  getAllTeams(): FirefighterTeam[] {
    return [...this.teams]
  }

  // Accept an external emergency (e.g., from server SSE) and ingest into local store
  ingestExternalEmergency(emergency: any): void {
    try {
      const parsed = {
        ...emergency,
        reportedAt: emergency.reportedAt ? new Date(emergency.reportedAt) : new Date()
      }
      this.emergencies.push(parsed)
      this.notifyListeners()
      this.saveToLocalStorage()
      console.log('🔁 Ingested external emergency:', parsed)
    } catch (err) {
      console.error('Error ingesting external emergency:', err)
    }
  }

  updateTeamLocation(teamId: string, location: { lat: number; lng: number }): void {
    const team = this.teams.find(t => t.id === teamId)
    if (team) {
      team.location = location
      this.notifyTeamListeners()
    }
  }

  updateTeamStatus(teamId: string, status: FirefighterTeam['status']): void {
    const team = this.teams.find(t => t.id === teamId)
    if (team) {
      team.status = status
      this.notifyTeamListeners()
    }
  }

  // Event Listeners
  onEmergenciesChange(callback: (emergencies: EmergencyReport[]) => void): () => void {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback)
    }
  }

  onTeamsChange(callback: (teams: FirefighterTeam[]) => void): () => void {
    this.teamListeners.push(callback)
    return () => {
      this.teamListeners = this.teamListeners.filter(l => l !== callback)
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener([...this.emergencies]))
  }

  private notifyTeamListeners(): void {
    this.teamListeners.forEach(listener => listener([...this.teams]))
  }

  // localStorage methods for cross-app communication
  private saveToLocalStorage(): void {
    if (typeof window !== 'undefined') {
      console.log('💾 Saving to localStorage:', this.emergencies)
      localStorage.setItem('fire-rescue-emergencies', JSON.stringify(this.emergencies))
      localStorage.setItem('fire-rescue-teams', JSON.stringify(this.teams))
      
      // Trigger custom event for same-tab communication
      window.dispatchEvent(new CustomEvent('fire-rescue-update', {
        detail: { emergencies: this.emergencies, teams: this.teams }
      }))
      
      // Also trigger storage event for cross-tab communication
      try {
        window.dispatchEvent(new StorageEvent('storage', {
          key: 'fire-rescue-emergencies',
          newValue: JSON.stringify(this.emergencies),
          oldValue: localStorage.getItem('fire-rescue-emergencies')
        }))
      } catch (e) {
        // Some environments may not allow constructing StorageEvent; ignore failures
      }

      // Broadcast via BroadcastChannel for same-origin cross-tab/app communication (more reliable)
      try {
        if (typeof (window as any).BroadcastChannel !== 'undefined') {
          const bc = new (window as any).BroadcastChannel('fire-rescue-channel')
          bc.postMessage({ emergencies: this.emergencies, teams: this.teams })
          bc.close()
        }
      } catch (e) {
        // BroadcastChannel not available or blocked; ignore
      }
    }
  }

  private loadFromLocalStorage(): void {
    if (typeof window !== 'undefined') {
      const savedEmergencies = localStorage.getItem('fire-rescue-emergencies')
      const savedTeams = localStorage.getItem('fire-rescue-teams')
      
      if (savedEmergencies) {
        try {
          this.emergencies = JSON.parse(savedEmergencies).map((e: any) => ({
            ...e,
            reportedAt: new Date(e.reportedAt)
          }))
        } catch (error) {
          console.error('Error loading emergencies from localStorage:', error)
        }
      }
      
      if (savedTeams) {
        try {
          this.teams = JSON.parse(savedTeams)
        } catch (error) {
          console.error('Error loading teams from localStorage:', error)
        }
      }
    }
  }

  private setupStorageListener(): void {
    if (typeof window !== 'undefined') {
      // Listen for custom events (same-tab)
      window.addEventListener('fire-rescue-update', (e: any) => {
        console.log('🔄 Custom event received:', e.detail)
        if (e.detail && e.detail.emergencies) {
          this.emergencies = e.detail.emergencies.map((e: any) => ({
            ...e,
            reportedAt: new Date(e.reportedAt)
          }))
          this.teams = e.detail.teams || this.teams
          this.notifyListeners()
          this.notifyTeamListeners()
        }
      })
      
      // Listen for storage events (cross-tab)
      window.addEventListener('storage', (e) => {
        console.log('🔄 Storage event received:', e.key, e.newValue)
        if (e.key === 'fire-rescue-emergencies' && e.newValue) {
          try {
            const newEmergencies = JSON.parse(e.newValue).map((e: any) => ({
              ...e,
              reportedAt: new Date(e.reportedAt)
            }))
            this.emergencies = newEmergencies
            this.notifyListeners()
            console.log('🚨 EmergencyManagement: Storage update received:', newEmergencies)
          } catch (error) {
            console.error('Error parsing storage update:', error)
          }
        }
      })

      // Also listen for BroadcastChannel messages (same-origin)
      try {
        if (typeof (window as any).BroadcastChannel !== 'undefined') {
          const bc = new (window as any).BroadcastChannel('fire-rescue-channel')
          bc.addEventListener('message', (ev: any) => {
            try {
              const data = ev.data
              if (data && data.emergencies) {
                this.emergencies = data.emergencies.map((e: any) => ({ ...e, reportedAt: new Date(e.reportedAt) }))
                this.teams = data.teams || this.teams
                this.notifyListeners()
                this.notifyTeamListeners()
                console.log('🔊 BroadcastChannel update applied:', data.emergencies)
              }
            } catch (err) {
              console.error('Error handling BroadcastChannel message:', err)
            }
          })
        }
      } catch (err) {
        // Ignore if BroadcastChannel not available
      }
    }
  }

  private setupPolling(): void {
    if (typeof window !== 'undefined') {
      // Poll localStorage every 2 seconds as a fallback
      setInterval(() => {
        const savedEmergencies = localStorage.getItem('fire-rescue-emergencies')
        if (savedEmergencies) {
          try {
            const newEmergencies = JSON.parse(savedEmergencies).map((e: any) => ({
              ...e,
              reportedAt: new Date(e.reportedAt)
            }))
            
            // Check if data has changed
            if (JSON.stringify(newEmergencies) !== JSON.stringify(this.emergencies)) {
              console.log('🔄 Polling detected change:', newEmergencies)
              this.emergencies = newEmergencies
              this.notifyListeners()
            }
          } catch (error) {
            console.error('Error parsing polled data:', error)
          }
        }
      }, 2000)
    }
  }

  private initializeSampleTeams(): void {
    this.teams = [
      {
        id: 'ENGINE-1',
        name: 'Engine - Mumbai Central',
        type: 'engine',
        status: 'available',
        // Mumbai (approx)
        location: { lat: 19.0760, lng: 72.8777 },
        members: 6,
        equipment: ['Fire Engine', 'Water Tank', 'Hose']
      },
      {
        id: 'LADDER-1',
        name: 'Ladder - Delhi North',
        type: 'ladder',
        status: 'available',
        // Delhi (approx)
        location: { lat: 28.6139, lng: 77.2090 },
        members: 4,
        equipment: ['Ladder Truck', 'Aerial Platform']
      },
      {
        id: 'RESCUE-1',
        name: 'Rescue - Bengaluru West',
        type: 'rescue',
        status: 'available',
        // Bengaluru (approx)
        location: { lat: 12.9716, lng: 77.5946 },
        members: 3,
        equipment: ['Ambulance', 'Medical Kit']
      },
      {
        id: 'HAZMAT-1',
        name: 'Hazmat - Kolkata',
        type: 'hazmat',
        status: 'available',
        // Kolkata (approx)
        location: { lat: 22.5726, lng: 88.3639 },
        members: 4,
        equipment: ['Hazmat Suit', 'Detection Equipment']
      }
    ]
  }

  private initializeSampleEmergencies(): void {
    // Only add sample emergencies if none exist in localStorage
    const savedEmergencies = typeof window !== 'undefined' ? localStorage.getItem('fire-rescue-emergencies') : null
    if (savedEmergencies) {
      console.log('🚨 Using saved emergencies from localStorage')
      return
    }

    // Add some sample emergencies for demonstration
    const sampleEmergencies: EmergencyReport[] = [
      {
        id: 'EMERGENCY-001',
        type: 'fire',
        severity: 'high',
        location: {
          address: 'Bandra West, Mumbai',
          coordinates: { lat: 19.0544, lng: 72.8405 }
        },
        description: 'Structure fire in a 3-storey building with heavy smoke reported from windows',
        reportedAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        reporterInfo: {
          name: 'Rajesh Kumar',
          phone: '+91 98200 12345',
          email: 'rajesh.k@example.com'
        },
        status: 'reported',
        assignedTeams: []
      },
      {
        id: 'EMERGENCY-002',
        type: 'medical',
        severity: 'critical',
        location: {
          address: 'Koramangala 4th Block, Bengaluru',
          coordinates: { lat: 12.9352, lng: 77.6245 }
        },
        description: 'Person collapsed and unconscious with heavy bleeding, immediate ambulance required',
        reportedAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        reporterInfo: {
          name: 'Priya Nair',
          phone: '+91 98450 67890',
          email: 'priya.nair@example.com'
        },
        status: 'dispatched',
        assignedTeams: ['RESCUE-1']
      }
    ]

    this.emergencies = sampleEmergencies
    console.log('🚨 Initialized sample emergencies:', sampleEmergencies)
  }
}

// Create singleton instance
let sharedEmergencyService: SharedEmergencyService

// Use global instance if available, otherwise create new one
if (typeof window !== 'undefined' && (window as any).sharedEmergencyService) {
  sharedEmergencyService = (window as any).sharedEmergencyService
} else {
  sharedEmergencyService = new SharedEmergencyService()
  // Make it available globally for both apps (only in browser)
  if (typeof window !== 'undefined') {
    (window as any).sharedEmergencyService = sharedEmergencyService
  }
}

export { sharedEmergencyService }
