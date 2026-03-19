import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { generateContract, generateFollowupEmails } from '@/lib/ai/generate'
import type { ClientAnalysis } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { brief, serviceType, proposalText, clientAnalysis } = await req.json()

    const [contract, emails] = await Promise.all([
      generateContract({ brief, serviceType, proposalText }),
      generateFollowupEmails({ brief, serviceType, clientAnalysis }),
    ])

    return NextResponse.json({ contract, emails })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed' },
      { status: 500 }
    )
  }
}