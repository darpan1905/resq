"use client"

import { useState } from 'react'
import { useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, MapPin, Phone, User, X } from 'lucide-react'
import { EmergencyReport } from '@/types/emergency'
import { emergencyAPI } from '@/lib/emergency-api'

interface EmergencyReportFormProps {
  onReportSubmitted: (emergency: EmergencyReport) => void
  onCancel: () => void
}

type EmergencyType = 'fire' | 'medical' | 'accident' | 'other'
type Severity = 'low' | 'medium' | 'high' | 'critical'

export function EmergencyReportForm({ onReportSubmitted, onCancel }: EmergencyReportFormProps) {
  const [formData, setFormData] = useState<{
    type: EmergencyType
    severity: Severity
    location: string
    description: string
    reporterName: string
    reporterPhone: string
    reporterEmail: string
  }>({
    type: 'fire',
    severity: 'high',
    location: '',
    description: '',
    reporterName: '',
    reporterPhone: '',
    reporterEmail: ''
  })
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [locStatus, setLocStatus] = useState<'idle' | 'fetching' | 'granted' | 'denied' | 'error'>('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [detectedKeywords, setDetectedKeywords] = useState<string[]>([])
  const [cameraOn, setCameraOn] = useState(false)
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [aiSummary, setAiSummary] = useState<string | null>(null)

  // Detect keywords as user types
  const handleDescriptionChange = (description: string) => {
    setFormData({ ...formData, description })
    
    // Simple keyword detection
    const keywords = []
    const desc = description.toLowerCase()
    
    const fireKeywords = ['fire', 'burning', 'smoke', 'flame', 'blaze']
    const medicalKeywords = ['medical', 'emergency', 'ambulance', 'injury', 'bleeding']
    const accidentKeywords = ['accident', 'crash', 'collision', 'vehicle']
    
    if (fireKeywords.some(keyword => desc.includes(keyword))) {
      keywords.push('🔥 Fire detected')
    }
    if (medicalKeywords.some(keyword => desc.includes(keyword))) {
      keywords.push('🏥 Medical emergency')
    }
    if (accidentKeywords.some(keyword => desc.includes(keyword))) {
      keywords.push('🚗 Vehicle accident')
    }
    
    setDetectedKeywords(keywords)
  }

  // --- Camera and AI image analysis ---
  useEffect(() => {
    return () => {
      // stop camera on unmount
      if (videoStream) {
        const tracks = videoStream.getTracks()
        tracks.forEach(t => t.stop())
        setVideoStream(null)
      }
    }
  }, [])

  // When the stream is set, attach it to the video element
  useEffect(() => {
    if (!videoRef.current) return
    if (videoStream) {
      try {
        videoRef.current.srcObject = videoStream
        videoRef.current.muted = true
        videoRef.current.playsInline = true
        const p = videoRef.current.play()
        if (p && typeof p.then === 'function') p.catch(() => {})
      } catch (err) {
        console.warn('Failed to attach stream to video element', err)
      }
    } else {
      try { videoRef.current.srcObject = null } catch (e) {}
    }
  }, [videoStream])

  const startCamera = async () => {
    if (!('mediaDevices' in navigator) || !('getUserMedia' in navigator.mediaDevices)) {
      alert('Camera not supported')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      // Save stream to state; video element will be attached in effect
      setVideoStream(stream)
      setCameraOn(true)
    } catch (err) {
      console.error('Error accessing camera', err)
      alert('Unable to access camera')
    }
  }

  const stopCamera = () => {
    if (videoStream) {
      const tracks = videoStream.getTracks()
      tracks.forEach(t => t.stop())
      setVideoStream(null)
    }
    // Clear video element src
    if (videoRef.current) {
      try { videoRef.current.pause() } catch (e) {}
      try { videoRef.current.srcObject = null } catch (e) {}
    }
    setCameraOn(false)
  }

  const capturePhoto = () => {
    if (!videoRef.current) return
    if (!canvasRef.current) canvasRef.current = document.createElement('canvas')
    const video = videoRef.current
    const canvas = canvasRef.current!
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
    setCapturedImage(dataUrl)
    stopCamera()
    // Run lightweight image heuristics + AI summary
    processCapturedImage(dataUrl)
  }

  const processCapturedImage = async (dataUrl: string) => {
    // If a public Generative API key is provided (NEXT_PUBLIC_GENERATIVE_API_KEY),
    // call the Generative Language API directly from the browser to perform
    // multimodal analysis. This avoids needing the backend to proxy Gemini.
    // Client-only flow: call Google Generative Language API (Gemini) directly
    // from the browser using NEXT_PUBLIC_GENERATIVE_API_KEY. The user requested
    // no heuristics — the model should return a JSON object with predictedType,
    // severity, confidence, and summary. We'll parse and apply that result.
    const GL_API_KEY = (process.env.NEXT_PUBLIC_GENERATIVE_API_KEY || (window as any).__GENERATIVE_API_KEY) as string | undefined
    const GL_MODEL = (process.env.NEXT_PUBLIC_GENERATIVE_MODEL || 'gemini-2.0-flash') as string
    if (!GL_API_KEY) {
      setAiSummary('Generative API key not configured in NEXT_PUBLIC_GENERATIVE_API_KEY')
      return
    }

    try {
      const match2 = String(dataUrl).match(/data:(\w+\/\w+);base64,(.*)$/)
      const mime = match2 ? match2[1] : 'image/png'
      const base64 = match2 ? match2[2] : (String(dataUrl).startsWith('data:') ? '' : String(dataUrl))
      const prompt = `You are an assistant that inspects a user-supplied incident image and returns a single valid JSON object with the following keys exactly:\n` +
        `  - predictedType (one of: fire, medical, accident, other)\n` +
        `  - severity (one of: low, medium, high, critical)\n` +
        `  - confidence (number between 0 and 1)\n` +
        `  - summary (a short 1-2 sentence human-readable summary)\n\n` +
        `Respond ONLY with the JSON object; do not include any explanatory text.\n\n` +
        `Image (data URL): data:${mime};base64,${base64}`

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GL_MODEL}:generateContent`
      const gResp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GL_API_KEY
        },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      })

      if (!gResp.ok) {
        const txt = await gResp.text().catch(() => '')
        setAiSummary(`Generative API error ${gResp.status}: ${String(txt).slice(0,200)}`)
        return
      }

      const out: any = await gResp.json().catch(() => null)
      // Model output shape varies — try common places for textual output
      let rawText: string | null = null
      try { rawText = out?.candidates?.[0]?.content?.[0]?.text || out?.output?.[0]?.content?.[0]?.text || out?.candidates?.[0]?.output?.[0]?.content?.[0]?.text } catch (e) { rawText = null }
      if (!rawText && typeof out === 'string') rawText = out
      if (!rawText) {
        // If we didn't find textual content, attach full JSON for debugging
        setAiSummary(`Generative API returned unexpected shape: ${JSON.stringify(out).slice(0,1000)}`)
        return
      }

      // Robust parsing: models sometimes wrap JSON in markdown code fences or
      // add extra commentary. Try to extract a JSON object inside any wrappers
      // (for example: ```json { ... } ```), then parse it. If parsing still
      // fails, fall back to a cleaned textual summary so users see meaningful
      // information instead of an error.
      const extractJsonFromModel = (raw: string): any | null => {
        if (!raw) return null
        let text = String(raw)

        // 1) If the model used triple-backtick fences, capture the inner content
        const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
        if (fenceMatch && fenceMatch[1]) text = fenceMatch[1].trim()

        // Helper: try to parse JSON safely, with some unescaping attempts
        const tryParse = (s: string): any | null => {
          try { return JSON.parse(s) } catch (e) {
            try {
              // remove common escape sequences and try again
              const cleaned = s.replace(/\\n/g, '').replace(/\\"/g, '"')
              return JSON.parse(cleaned)
            } catch (e2) {
              return null
            }
          }
        }

        // 2) If there's an obvious JSON block, try to parse it
        const jsonBlockMatch = text.match(/\{[\s\S]*\}/)
        if (jsonBlockMatch) {
          const parsed = tryParse(jsonBlockMatch[0])
          if (parsed) return parsed
          // if parsing failed, attempt to unescape the block and parse again
          try {
            const unescaped = jsonBlockMatch[0].replace(/\\n/g, '').replace(/\\"/g, '"')
            const p2 = tryParse(unescaped)
            if (p2) return p2
          } catch (e) { /* fall through */ }
        }

        // 3) Try parsing the whole text as JSON (some model responses embed objects directly)
        const whole = tryParse(text)
        if (whole) return whole

        // 4) Some responses are outer objects (candidates, output) with an inner string containing JSON.
        // Try to parse raw as JSON and walk to find any nested string that is JSON.
        try {
          const obj = JSON.parse(text)
          const findInnerJson = (o: any): any | null => {
            if (!o) return null
            if (typeof o === 'string') {
              const candidate = tryParse(o)
              if (candidate) return candidate
            }
            if (typeof o === 'object') {
              for (const k of Object.keys(o)) {
                const found = findInnerJson(o[k])
                if (found) return found
              }
            }
            return null
          }
          const inner = findInnerJson(obj)
          if (inner) return inner
        } catch (e) {
          // not JSON - ignore
        }

        return null
      }

      // First, try to extract JSON from the textual field we found
      let parsed: any | null = extractJsonFromModel(String(rawText))

      // If that fails, try a deep search across the full `out` response object
      const findJsonInResponse = (node: any): any | null => {
        if (!node) return null
        // If node is a string, try to extract JSON
        if (typeof node === 'string') {
          const p = extractJsonFromModel(node)
          if (p) return p
          return null
        }
        // If node is an object/array, walk children
        if (typeof node === 'object') {
          if (Array.isArray(node)) {
            for (const item of node) {
              const found = findJsonInResponse(item)
              if (found) return found
            }
          } else {
            for (const k of Object.keys(node)) {
              try {
                const found = findJsonInResponse(node[k])
                if (found) return found
              } catch (e) {
                // ignore
              }
            }
          }
        }
        return null
      }

      if (!parsed) {
        parsed = findJsonInResponse(out)
      }

      if (!parsed) {
        // Clean out common markdown/code fences and metadata-like tokens
        let cleaned = String(rawText)
          .replace(/```(?:json)?/ig, '')
          .replace(/```/g, '')
          .replace(/\"/g, '"')
          .replace(/\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()

        // Remove long model metadata blocks (common keys)
        cleaned = cleaned.replace(/\{?\s*"?candidates"?:[\s\S]*\}?/i, '').trim()
        cleaned = cleaned.replace(/\{?\s*"?modelVersion"?:[\s\S]*\}?/i, '').trim()

        const short = cleaned.length > 250 ? cleaned.slice(0, 250) + '... (raw output hidden)' : cleaned
        const humanSummary = short || `Generative API returned unexpected shape.`
        setAiSummary(humanSummary)
        setFormData(f => ({ ...f, description: f.description ? f.description + '\n\n' + humanSummary : humanSummary }))
        return
      }

      const predictedType = (parsed.predictedType || parsed.type || 'other')
      const predictedSeverity = (parsed.severity || parsed.predictedSeverity || 'medium')
      const confidence = typeof parsed.confidence === 'number' ? parsed.confidence : (parsed.score || 1)
      const summaryText = parsed.summary || parsed.text || parsed.description || ''

      // Build a concise, human-friendly summary for firefighters.
      const confidencePct = Math.round((Number(confidence) || 0) * 100)
      const niceType = String(predictedType).charAt(0).toUpperCase() + String(predictedType).slice(1)
      const niceSeverity = String(predictedSeverity).charAt(0).toUpperCase() + String(predictedSeverity).slice(1)
      const imageNote = 'Image attached.'

      // Compose summary pieces, keep it short and to-the-point
// Compose summary pieces
// Build summary pieces
const parts: string[] = []

// Type + severity + confidence
parts.push(`${niceType} — Severity: ${niceSeverity} (${confidencePct}% confidence).`)

// Human-readable summary (just text, no JSON.parse)
if (summaryText && summaryText.trim().length > 0) {
  // Remove code fences if present
  const cleanedSummary = summaryText.replace(/```(?:json)?/g, '').replace(/```/g, '').trim()
  parts.push(cleanedSummary)
}

// Image note
parts.push(imageNote)

// Final string
const humanReadable = parts.join(' ')

// Update UI / form field
setAiSummary(humanReadable)
setFormData(f => ({
  ...f,
  type: predictedType as any,
  severity: predictedSeverity as any,
  description: f.description ? f.description + '\n\n' + humanReadable : humanReadable
}))




      setFormData(f => ({ ...f, type: predictedType as any, severity: predictedSeverity as any, description: f.description ? f.description + '\n\n' + humanReadable : humanReadable }))
      return
    } catch (err) {
      console.warn('Generative API call failed', err)
      setAiSummary(`Generative API call failed: ${String(err).slice(0,200)}`)
      return
    }

    // Per user request: local heuristics removed. The client now relies solely
    // on the Generative Language API call above to provide predictedType,
    // severity, confidence and summary. If you need heuristics later we can
    // reintroduce them behind a feature flag.
  }

  const onImageFileSelected = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = String(reader.result)
      setCapturedImage(dataUrl)
      processCapturedImage(dataUrl)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const emergency = await emergencyAPI.reportEmergency({
        type: formData.type,
        severity: formData.severity,
        location: {
          address: formData.location || (coords ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : ''),
          // Use detected coords if available, otherwise fallback to India area
          coordinates: coords || {
            lat: 19.0760 + (Math.random() - 0.5) * 0.1,
            lng: 72.8777 + (Math.random() - 0.5) * 0.1
          }
        },
        description: formData.description,
  image: capturedImage || undefined,
  aiSummary: aiSummary || undefined,
        reporterInfo: {
          name: formData.reporterName,
          phone: formData.reporterPhone,
          email: formData.reporterEmail
        }
      })

      setIsSubmitting(false)
      onReportSubmitted(emergency)
    } catch (error) {
      console.error('Error reporting emergency:', error)
      setIsSubmitting(false)
      // Still submit locally for demo purposes
      const emergency: EmergencyReport = {
        id: `EMERGENCY-${Date.now()}`,
        type: formData.type,
        severity: formData.severity,
        location: {
          address: formData.location || (coords ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : ''),
          coordinates: coords || {
            // Fallback India coordinates (near Mumbai)
            lat: 19.0760 + (Math.random() - 0.5) * 0.1,
            lng: 72.8777 + (Math.random() - 0.5) * 0.1
          }
        },
        description: formData.description,
  image: capturedImage || undefined,
  aiSummary: aiSummary || undefined,
        reportedAt: new Date(),
        reporterInfo: {
          name: formData.reporterName,
          phone: formData.reporterPhone,
          email: formData.reporterEmail
        },
        status: 'reported',
        assignedTeams: []
      }
      onReportSubmitted(emergency)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader className="bg-red-50 border-b border-red-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <CardTitle className="text-red-800">Emergency Report</CardTitle>
              <p className="text-sm text-red-600">Please provide accurate information</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Emergency Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Emergency Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            >
              <option value="fire">Fire Emergency</option>
              <option value="medical">Medical Emergency</option>
              <option value="accident">Accident</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Severity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Severity Level
            </label>
            <select
              value={formData.severity}
              onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            >
              <option value="low">Low - Minor incident</option>
              <option value="medium">Medium - Moderate emergency</option>
              <option value="high">High - Serious emergency</option>
              <option value="critical">Critical - Life-threatening</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="h-4 w-4 inline mr-1" />
              Location
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Enter the exact location or address"
                className="flex-1 p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                required
              />
              <Button
                type="button"
                variant={locStatus === 'granted' ? 'default' : 'outline'}
                onClick={async () => {
                  if (!('geolocation' in navigator)) {
                    setLocStatus('error')
                    return
                  }
                  setLocStatus('fetching')
                  try {
                    navigator.geolocation.getCurrentPosition((position) => {
                      const got = { lat: position.coords.latitude, lng: position.coords.longitude }
                      setCoords(got)
                      setFormData((f) => ({ ...f, location: `${got.lat.toFixed(5)}, ${got.lng.toFixed(5)}` }))
                      setLocStatus('granted')
                    }, (err) => {
                      console.warn('Geolocation denied or error', err)
                      setLocStatus('denied')
                    }, { enableHighAccuracy: true, timeout: 10000 })
                  } catch (err) {
                    console.error('Error requesting geolocation', err)
                    setLocStatus('error')
                  }
                }}
                className="whitespace-nowrap"
              >
                {locStatus === 'fetching' ? 'Locating...' : locStatus === 'granted' ? 'Using my location' : 'Use my location'}
              </Button>
            </div>
            {locStatus === 'denied' && (
              <p className="text-xs text-yellow-700 mt-2">Location permission denied. You can still enter the address manually.</p>
            )}
            {locStatus === 'error' && (
              <p className="text-xs text-red-700 mt-2">Unable to access location. Please enter the address manually.</p>
            )}
            {coords && (
              <p className="text-xs text-gray-500 mt-2">Detected coordinates: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}</p>
            )}
          </div>

          {/* Camera / Photo capture */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2" aria-required>Photo Evidence</label>
            <div className="flex gap-2 items-start">
              <div className="flex-1">
                {!capturedImage ? (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Button type="button" onClick={startCamera} variant="outline">Open Camera</Button>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onImageFileSelected(e.target.files?.[0] || null)}
                        className="text-xs"
                      />
                    </div>
                    {cameraOn && (
                      <div className="mt-2">
                        <div className="w-full overflow-hidden rounded bg-black">
                          <video ref={videoRef} className="w-full rounded aspect-video object-cover" autoPlay muted playsInline />
                        </div>
                        <div className="flex gap-2 mt-2 flex-col sm:flex-row">
                          <Button type="button" onClick={capturePhoto} className="w-full sm:w-auto">Capture</Button>
                          <Button type="button" variant="outline" onClick={stopCamera} className="w-full sm:w-auto">Close Camera</Button>
                        </div>
                      </div>
                    )}
                  </div>
                  ) : (
                  <div className="space-y-2">
                    <img src={capturedImage} alt="captured" className="w-full rounded object-cover max-h-72 sm:max-h-96" />
                    <div className="flex gap-2 flex-col sm:flex-row">
                      <Button type="button" onClick={() => { setCapturedImage(null); setAiSummary(null) }} variant="outline" className="w-full sm:w-auto">Retake</Button>
                      <Button type="button" onClick={() => { if (capturedImage) setFormData(f => ({ ...f, description: f.description ? f.description + '\n\n' + (aiSummary || '') : (aiSummary || '') })) }} className="w-full sm:w-auto">Use Image Summary</Button>
                    </div>
                    {aiSummary && (
                      <div className="mt-2 p-2 bg-gray-50 border rounded text-sm text-gray-700">
                        <strong>AI Summary:</strong>
                        <p className="text-xs mt-1">{aiSummary}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              placeholder="Describe what you see, smell, or hear..."
              rows={4}
              className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            />
            {detectedKeywords.length > 0 && (
              <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-800 mb-1">Detected keywords:</p>
                <div className="flex flex-wrap gap-1">
                  {detectedKeywords.map((keyword, index) => (
                    <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reporter Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <User className="h-5 w-5" />
              Your Information
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.reporterName}
                onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                placeholder="Your full name"
                className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-1" />
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.reporterPhone}
                onChange={(e) => setFormData({ ...formData, reporterPhone: e.target.value })}
                placeholder="Your phone number"
                className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                value={formData.reporterEmail}
                onChange={(e) => setFormData({ ...formData, reporterEmail: e.target.value })}
                placeholder="Your email address"
                className="w-full p-4 text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4 flex-col sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="w-full sm:flex-1"
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:flex-1 bg-red-600 hover:bg-red-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2 justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Submitting...
                </div>
              ) : (
                'Submit Emergency Report'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
