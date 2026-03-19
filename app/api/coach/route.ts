import { NextRequest } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createGroq } from '@ai-sdk/groq'
import { streamText } from 'ai'
import { COACH_SYSTEM_PROMPT } from '@/lib/ai/prompts'

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return new Response('Unauthorized', { status: 401 })

    const { clientMessage, context } = await req.json()

    if (!clientMessage) {
      return new Response('clientMessage is required', { status: 400 })
    }

    const result = await streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: COACH_SYSTEM_PROMPT,
      prompt: `
CLIENT'S MESSAGE:
"${clientMessage}"

CONTEXT (if provided):
${context || 'No additional context provided.'}

Analyze this message and provide your coaching response.
      `.trim(),
      maxOutputTokens: 1000,
      temperature: 0.7,
    })

    return result.toTextStreamResponse()

  } catch (error) {
    return new Response(
      error instanceof Error ? error.message : 'Coach failed',
      { status: 500 }
    )
  }
}