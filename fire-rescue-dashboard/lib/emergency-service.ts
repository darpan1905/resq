// Re-export from shared service for admin dashboard compatibility
export { 
  sharedEmergencyService as emergencyService,
  type EmergencyReport,
  type FirefighterTeam,
  type TrackingUpdate
} from './shared-emergency-service'
