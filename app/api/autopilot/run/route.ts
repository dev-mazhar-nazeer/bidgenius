import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

// Called by Vercel Cron every night at 11 PM UTC
// Also callable manually via POST from the UI
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  const isManual   = authHeader !== `Bearer ${process.env.CRON_SECRET}`

  try {
    // If manual call (from UI), restrict to current user
    // If cron call, process ALL active autopilot users
    let usersToProcess: { id: string; clerk_id: string }[] = []

    if (isManual) {
      // Manual run — get userId from body
      const body = await req.json().catch(() => ({}))
      if (!body.userId) {
        return NextResponse.json({ error: 'userId required for manual run' }, { status: 400 })
      }
      const { data: user } = await supabaseAdmin
        .from('users').select('id, clerk_id').eq('id', body.userId).single()
      if (user) usersToProcess = [user]
    } else {
      // Cron run — get all users with active autopilot
      const { data: settings } = await supabaseAdmin
        .from('autopilot_settings')
        .select('user_id')
        .eq('active', true)

      if (settings && settings.length > 0) {
        const userIds = settings.map(s => s.user_id)
        const { data: users } = await supabaseAdmin
          .from('users').select('id, clerk_id').in('id', userIds)
        usersToProcess = users ?? []
      }
    }

    const results: Record<string, unknown>[] = []

    for (const user of usersToProcess) {
      try {
        const result = await processUserAutoPilot(user.id)
        results.push({ userId: user.id, ...result })
      } catch (err) {
        results.push({ userId: user.id, error: err instanceof Error ? err.message : 'Failed' })
      }
    }

    return NextResponse.json({ processed: usersToProcess.length, results })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'AutoPilot run failed' },
      { status: 500 }
    )
  }
}

async function processUserAutoPilot(userId: string) {
  // 1. Get autopilot settings
  const { data: settings } = await supabaseAdmin
    .from('autopilot_settings')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (!settings?.active) return { skipped: true, reason: 'inactive' }

  // 2. Get job alert settings + recent matches above min_fit_score
  const { data: alertMatches } = await supabaseAdmin
    .from('job_alert_matches')
    .select('*')
    .eq('user_id', userId)
    .gte('fit_score', settings.min_fit_score)
    .eq('status', 'new')
    .order('fit_score', { ascending: false })
    .limit(settings.max_per_day ?? 5)

  if (!alertMatches || alertMatches.length === 0) {
    return { draftsCreated: 0, reason: 'no matching jobs above threshold' }
  }

  // 3. Get user's brand voice / past proposals for context
  const { data: recentProposals } = await supabaseAdmin
    .from('proposals')
    .select('proposal_text, service_type, status')
    .eq('user_id', userId)
    .eq('status', 'won')
    .limit(3)

  const brandContext = recentProposals && recentProposals.length > 0
    ? `Here are examples of this freelancer's winning proposals:\n${recentProposals.map((p, i) =>
        `Example ${i+1} (${p.service_type}):\n${p.proposal_text?.slice(0, 400)}...`
      ).join('\n\n')}`
    : 'No previous proposals available — write in a professional, conversational tone.'

  // 4. Get alert settings for profile context
  const { data: alertSettings } = await supabaseAdmin
    .from('job_alerts')
    .select('*')
    .eq('user_id', userId)
    .single()

  const tone = settings.tone ?? 'professional'

  // 5. Draft proposals for each job
  let draftsCreated = 0
  const reviewDeadline = new Date()
  reviewDeadline.setHours(reviewDeadline.getHours() + (settings.review_window_hrs ?? 12))

  for (const job of alertMatches) {
    try {
      const { text: proposalText } = await generateText({
        model: groq(MODEL),
        system: `You are BidGenius AutoPilot — you write winning freelance proposals automatically.

Write a proposal for the job below. Match the tone and style of the freelancer's winning examples.

RULES:
- Start with a specific hook about their project (never "I am interested")
- Show you understand their exact problem
- Propose your solution in 2-3 concrete steps
- State 3 specific deliverables
- End with ONE smart question (not "please hire me")
- Keep it 120-180 words — punchy, not essays
- Tone: ${tone}
- Sound like a human wrote it, not AI

${brandContext}`,
        prompt: `
JOB DETAILS:
Title: ${job.title}
Platform: ${job.platform}
Budget: ${job.budget}
Description: ${job.description}
Skills needed: ${(job.skills ?? []).join(', ')}
Client: ${job.client_info ?? 'Not specified'}

Freelancer skills: ${(alertSettings?.skills ?? []).join(', ') || 'Not specified'}

Write the proposal now.
        `.trim(),
        maxOutputTokens: 400,
        temperature: 0.7,
      })

      // Save draft
      await supabaseAdmin
        .from('autopilot_drafts')
        .insert({
          user_id:         userId,
          job_title:       job.title,
          job_platform:    job.platform,
          job_budget:      job.budget,
          job_description: job.description,
          job_skills:      job.skills,
          job_client_info: job.client_info,
          job_url:         job.url,
          fit_score:       job.fit_score,
          proposal_text:   proposalText.trim(),
          status:          'pending_review',
          review_deadline: reviewDeadline.toISOString(),
          created_at:      new Date().toISOString(),
          updated_at:      new Date().toISOString(),
        })

      // Mark job match as processed
      await supabaseAdmin
        .from('job_alert_matches')
        .update({ status: 'drafted' })
        .eq('id', job.id)

      draftsCreated++

    } catch (err) {
      console.error(`Draft failed for job ${job.title}:`, err)
    }
  }

  return { draftsCreated, reviewDeadline: reviewDeadline.toISOString() }
}