"use client"

import { useState } from 'react'
import { EmergencyReportForm } from '@/components/emergency-report-form'
import { EmergencyTracking } from '@/components/emergency-tracking'
import { AIInstructions } from '@/components/ai-instructions'
import { FireLoader } from '@/components/fire-loader'
import { AlertTriangle, Phone, MapPin, Clock } from 'lucide-react'

export default function UserApp() {
  const [currentEmergency, setCurrentEmergency] = useState<any>(null)
  const [isReporting, setIsReporting] = useState(false)

  const handleEmergencyReported = (emergency: any) => {
    setCurrentEmergency(emergency)
    setIsReporting(false)
  }

  const handleNewEmergency = () => {
    setCurrentEmergency(null)
    setIsReporting(true)
  }

  const handleTestEmergency = async () => {
    // Create a test emergency for debugging
    const testEmergencyData = {
      type: 'fire' as const,
      severity: 'high' as const,
      location: {
        address: 'Test Location, Mumbai',
        coordinates: {
          lat: 19.0760 + (Math.random() - 0.5) * 0.01,
          lng: 72.8777 + (Math.random() - 0.5) * 0.01
        }
      },
      description: 'Test fire emergency with heavy smoke visible from building',
      reporterInfo: {
        name: 'Test User',
        phone: '(555) 123-4567',
        email: 'test@example.com'
      }
    }
    
    try {
      // Use the emergency API to report the emergency
      const { emergencyAPI } = await import('@/lib/emergency-api')
      const testEmergency = await emergencyAPI.reportEmergency(testEmergencyData)
      console.log('🚨 Test emergency reported:', testEmergency)
      setCurrentEmergency(testEmergency)
      setIsReporting(false)
    } catch (error) {
      console.error('Error reporting test emergency:', error)
      // Fallback to local emergency
      const testEmergency = {
        id: `EMERGENCY-${Date.now()}`,
        ...testEmergencyData,
        reportedAt: new Date(),
        status: 'reported' as const,
        assignedTeams: []
      }
      setCurrentEmergency(testEmergency)
      setIsReporting(false)
    }
  }

  if (isReporting) {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-2xl mx-auto w-full">
          <EmergencyReportForm 
            onReportSubmitted={handleEmergencyReported}
            onCancel={() => setIsReporting(false)}
          />
        </div>
      </div>
    )
  }

  if (currentEmergency) {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto w-full space-y-6">
          <EmergencyTracking emergency={currentEmergency} />
          <AIInstructions emergencyId={currentEmergency.id} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-red-100 rounded-full">
              <AlertTriangle className="h-12 w-12 text-red-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            RESQ: An AI-Powered Emergency Response and Management System
          </h1>
          <p className="text-gray-600">
            Report any emergencies and get real-time assistance
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleNewEmergency}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-3 text-lg emergency-pulse"
          >
            <AlertTriangle className="h-6 w-6" />
            Report The Emergency
          </button>

          <button
            onClick={handleTestEmergency}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            Test Emergency (Debug)
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
              <Phone className="h-5 w-5" />
              Call 911
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
              <MapPin className="h-5 w-5" />
              My Location
            </button>
          </div>
        </div>

        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-yellow-600" />
            <h3 className="font-semibold text-yellow-800">Emergency Tips</h3>
          </div>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Stay calm and provide clear information</li>
            <li>• Evacuate immediately if safe to do so</li>
            <li>• Do not re-enter the building</li>
            <li>• Follow AI instructions while waiting for help</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
