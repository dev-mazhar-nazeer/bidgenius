import { NextRequest } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { streamProposal } from '@/lib/ai/generate'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return new Response('Unauthorized', { status: 401 })

    const { brief, serviceType, clientAnalysis, brandVoice, platform, targetType } = await req.json()

    if (!brief || !serviceType) {
      return new Response('brief and serviceType are required', { status: 400 })
    }

    const result = await streamProposal({
      brief,
      serviceType,
      clientAnalysis,
      brandVoice,
      platform:   platform   ?? 'upwork',
      targetType: targetType ?? 'freelance',
    })

    return result.toTextStreamResponse()
  } catch (error) {
    return new Response(
      error instanceof Error ? error.message : 'Generation failed',
      { status: 500 }
    )
  }
}