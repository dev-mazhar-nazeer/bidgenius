import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users').select('id').eq('clerk_id', userId).single()
    if (!user) return NextResponse.json({ brandVoice: null })

    const { data } = await supabaseAdmin
      .from('brand_voices').select('*').eq('user_id', user.id).single()

    return NextResponse.json({ brandVoice: data ?? null })
  } catch {
    return NextResponse.json({ brandVoice: null })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { samples, tone, customInstructions } = await req.json()

    const { data: user } = await supabaseAdmin
      .from('users').select('id').eq('clerk_id', userId).single()
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const { text: voiceSummary } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `
Analyze these freelancer proposal samples and describe their writing style in 3-4 sentences.
Focus on: tone, vocabulary level, sentence structure, how they open proposals, how they close, unique patterns.
${tone ? `Their preferred tone: ${tone}` : ''}
${customInstructions ? `Custom instructions: ${customInstructions}` : ''}

SAMPLES:
${samples.map((s: string, i: number) => `--- Sample ${i + 1} ---\n${s}`).join('\n\n')}

Write a concise voice profile that can guide future proposal generation. Be specific, not generic.
      `.trim(),
      maxOutputTokens: 300,
    })

    await supabaseAdmin.from('brand_voices').upsert({
      user_id:          user.id,
      sample_proposals: samples,
      voice_summary:    voiceSummary,
      updated_at:       new Date().toISOString(),
    }, { onConflict: 'user_id' })

    return NextResponse.json({ voiceSummary })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed' },
      { status: 500 }
    )
  }
}