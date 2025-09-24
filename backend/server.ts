import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import http from 'http'
import { WebSocketServer } from 'ws'
import type { Request, Response } from 'express'
import { GoogleAuth } from 'google-auth-library'
import fetch from 'node-fetch'

type EmergencyReport = {
  id: string
  type: 'fire' | 'medical' | 'accident' | 'other'
  severity: 'low' | 'medium' | 'high' | 'critical'
  location: { address: string; coordinates: { lat: number; lng: number } }
  description: string
  // Optional base64 data URL of an image attached by reporter
  image?: string
  // Optional human-readable AI summary generated from the image
  aiSummary?: string
  reportedAt: string
  reporterInfo: { name: string; phone: string; email?: string }
  status: 'reported' | 'dispatched' | 'en-route' | 'on-scene' | 'resolved'
  assignedTeams: string[]
}

const app = express()
app.use(cors())
app.use(bodyParser.json())

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000

// In-memory store
let emergencies: EmergencyReport[] = []

// Create HTTP server and attach WebSocket server
const server = http.createServer(app)
const wss = new WebSocketServer({ server, path: '/ws' })

wss.on('connection', (socket) => {
  console.log('WebSocket client connected')
  socket.on('close', () => console.log('WebSocket client disconnected'))
})

function broadcast(type: string, data: any) {
  const msg = JSON.stringify({ type, data })
  wss.clients.forEach((client) => {
    try {
      // readyState 1 === OPEN
      if ((client as any).readyState === 1) {
        (client as any).send(msg)
      }
    } catch (err) {
      // ignore send errors
    }
  })
}

app.get('/emergencies', (req: Request, res: Response) => {
  res.json(emergencies)
})

app.post('/emergencies', (req: Request, res: Response) => {
  try {
    const body = req.body
    const id = `EMERGENCY-${Date.now()}`
    const now = new Date().toISOString()
    const emergency: EmergencyReport = {
      id,
      type: body.type || 'other',
      severity: body.severity || 'low',
      location: body.location || { address: body.location?.address || '', coordinates: body.location?.coordinates || { lat: 0, lng: 0 } },
      description: body.description || '',
      image: body.image,
      aiSummary: body.aiSummary,
      reportedAt: now,
      reporterInfo: body.reporterInfo || { name: 'Anonymous', phone: '' },
      status: 'reported',
      assignedTeams: []
    }

    emergencies.push(emergency)

    // Broadcast to connected WebSocket clients
    broadcast('new-emergency', emergency)

    return res.status(201).json(emergency)
  } catch (err) {
    console.error('Error handling /emergencies POST', err)
    return res.status(500).json({ error: 'internal' })
  }
})

// NOTE: image analysis endpoint removed. The app now expects the client to call
// the Google Generative Language API (Gemini) directly from the browser when
// client-side analysis is desired, or to enable Vertex by running this server
// with GEMINI_PROVIDER=vertex and a dedicated endpoint implementation.

server.listen(PORT, () => {
  console.log(`Backend WebSocket server listening on http://localhost:${PORT}`)
})
