"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AIInstruction } from '@/types/emergency'
import { formatTime } from '@/lib/utils'
import { Volume2, VolumeX, Bot, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

interface AIInstructionsProps {
  emergencyId: string
}

export function AIInstructions({ emergencyId }: AIInstructionsProps) {
  const [instructions, setInstructions] = useState<AIInstruction[]>([])
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false)
  const [currentInstruction, setCurrentInstruction] = useState<AIInstruction | null>(null)

  // Simulate AI generating instructions based on emergency type
  useEffect(() => {
    const generateInstructions = () => {
      const fireInstructions: AIInstruction[] = [
        {
          id: '1',
          emergencyId,
          instruction: 'IMMEDIATE ACTION: Evacuate the building immediately. Do not use elevators.',
          priority: 'critical',
          timestamp: new Date(),
          isVoiceEnabled: true
        },
        {
          id: '2',
          emergencyId,
          instruction: 'If you cannot evacuate, go to a room with a window and close the door. Place wet towels under the door.',
          priority: 'high',
          timestamp: new Date(Date.now() + 1000),
          isVoiceEnabled: true
        },
        {
          id: '3',
          emergencyId,
          instruction: 'Call 911 if you haven\'t already. Provide your exact location and the nature of the fire.',
          priority: 'high',
          timestamp: new Date(Date.now() + 2000),
          isVoiceEnabled: true
        },
        {
          id: '4',
          emergencyId,
          instruction: 'Stay low to the ground if there is smoke. Cover your nose and mouth with a wet cloth.',
          priority: 'medium',
          timestamp: new Date(Date.now() + 3000),
          isVoiceEnabled: true
        },
        {
          id: '5',
          emergencyId,
          instruction: 'Do not re-enter the building for any reason. Wait for firefighters to arrive.',
          priority: 'high',
          timestamp: new Date(Date.now() + 4000),
          isVoiceEnabled: true
        }
      ]

      setInstructions(fireInstructions)
      setCurrentInstruction(fireInstructions[0])
    }

    // Generate instructions after a short delay
    const timer = setTimeout(generateInstructions, 2000)
    return () => clearTimeout(timer)
  }, [emergencyId])

  // Simulate voice synthesis
  const speakInstruction = (instruction: string) => {
    if ('speechSynthesis' in window && isVoiceEnabled) {
      const utterance = new SpeechSynthesisUtterance(instruction)
      utterance.rate = 0.8
      utterance.pitch = 1
      utterance.volume = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  const toggleVoice = () => {
    setIsVoiceEnabled(!isVoiceEnabled)
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel()
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-200'
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200'
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200'
      case 'low': return 'text-green-600 bg-green-100 border-green-200'
      default: return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />
      case 'high': return <AlertTriangle className="h-4 w-4" />
      case 'medium': return <Clock className="h-4 w-4" />
      case 'low': return <CheckCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <Bot className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-blue-800">AI Emergency Assistant</CardTitle>
              <p className="text-sm text-blue-600">Follow these instructions while waiting for help</p>
            </div>
          </div>
          <Button
            variant={isVoiceEnabled ? "default" : "outline"}
            size="sm"
            onClick={toggleVoice}
            className="gap-2"
          >
            {isVoiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {isVoiceEnabled ? 'Voice On' : 'Voice Off'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {instructions.length === 0 ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">AI is analyzing your emergency...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {instructions.map((instruction, index) => (
              <div
                key={instruction.id}
                className={`p-4 rounded-lg border ${getPriorityColor(instruction.priority)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getPriorityIcon(instruction.priority)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">
                        Step {index + 1} • {instruction.priority.toUpperCase()}
                      </span>
                      <span className="text-xs opacity-75">
                        {formatTime(instruction.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed">
                      {instruction.instruction}
                    </p>
                  </div>
                  {instruction.isVoiceEnabled && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => speakInstruction(instruction.instruction)}
                      className="flex-shrink-0"
                    >
                      <Volume2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Safety Reminder */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-800 mb-1">Important Safety Reminder</h4>
              <p className="text-sm text-yellow-700">
                These instructions are general guidelines. Always prioritize your safety and follow the directions of emergency responders when they arrive.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
