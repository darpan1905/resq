import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const image = body?.image
    if (!image) return NextResponse.json({ error: 'missing_image' }, { status: 400 })

    const GL_API_KEY = process.env.GENERATIVE_API_KEY || process.env.GEMINI_API_KEY
    const GL_MODEL = process.env.GENERATIVE_MODEL || 'gemini-2.0-flash'
    if (!GL_API_KEY) return NextResponse.json({ error: 'server_key_missing', message: 'Server generative API key not set' }, { status: 501 })

    const match = String(image).match(/data:(\w+\/\w+);base64,(.*)$/)
    const mime = match ? match[1] : 'image/png'
    const base64 = match ? match[2] : (String(image).startsWith('data:') ? '' : String(image))

    const prompt = `You are an assistant that inspects a user-supplied incident image and returns a single valid JSON object with the following keys exactly:\n` +
      `  - predictedType (one of: fire, medical, accident, other)\n` +
      `  - severity (one of: low, medium, high, critical)\n` +
      `  - confidence (number between 0 and 1)\n` +
      `  - summary (a short 1-2 sentence human-readable summary)\n\n` +
      `Respond ONLY with the JSON object; do not include any explanatory text.\n\n` +
      `Image (data URL): data:${mime};base64,${base64}`

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GL_MODEL}:generateContent`
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': GL_API_KEY
      },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    })

    if (!resp.ok) {
      const text = await resp.text().catch(() => '')
      return NextResponse.json({ error: 'upstream_error', status: resp.status, body: text }, { status: 502 })
    }

    const out = await resp.json().catch(() => null)
    // Return the raw model output to the client; client will parse it.
    return NextResponse.json({ raw: out })
  } catch (err) {
    console.error('API proxy error', err)
    return NextResponse.json({ error: 'internal' }, { status: 500 })
  }
}
