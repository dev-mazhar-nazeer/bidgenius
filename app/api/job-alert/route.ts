import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

// ── GET: fetch user's alert settings + recent matched jobs ────────────────
export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('clerk_id', userId)
      .single()

    if (!user) return NextResponse.json({ alert: null, jobs: [] })

    // Get alert settings
    const { data: alert } = await supabaseAdmin
      .from('job_alerts')
      .select('*')
      .eq('user_id', user.id)
      .single()

    // Get recent matched jobs (last 20)
    const { data: jobs } = await supabaseAdmin
      .from('job_alert_matches')
      .select('*')
      .eq('user_id', user.id)
      .order('matched_at', { ascending: false })
      .limit(20)

    return NextResponse.json({ alert: alert ?? null, jobs: jobs ?? [] })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed' },
      { status: 500 }
    )
  }
}

// ── POST: save/update alert settings ─────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('clerk_id', userId)
      .single()

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const body = await req.json()
    const { keywords, platforms, minBudget, maxBudget, jobType, skills, active } = body

    // Upsert alert settings
    const { data: alert, error } = await supabaseAdmin
      .from('job_alerts')
      .upsert({
        user_id:    user.id,
        keywords:   keywords   ?? [],
        platforms:  platforms  ?? ['upwork'],
        min_budget: minBudget  ?? null,
        max_budget: maxBudget  ?? null,
        job_type:   jobType    ?? 'any',
        skills:     skills     ?? [],
        active:     active     ?? true,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id' })
      .select()
      .single()

    if (error) throw new Error(error.message)

    return NextResponse.json({ alert })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Save failed' },
      { status: 500 }
    )
  }
}

// ── DELETE: clear all matched jobs ────────────────────────────────────────
export async function DELETE() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('clerk_id', userId)
      .single()

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    await supabaseAdmin
      .from('job_alert_matches')
      .delete()
      .eq('user_id', user.id)

    return NextResponse.json({ success: true })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed' },
      { status: 500 }
    )
  }
}