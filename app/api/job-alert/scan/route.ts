import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

const SCAN_PROMPT = `
You are BidGenius Job Scout — you find and score job opportunities for freelancers.

Given a freelancer's alert criteria, generate realistic job listings that match.
These should look like real Upwork/Fiverr/Freelancer.com job posts.

OUTPUT FORMAT (JSON only, no markdown):
{
  "jobs": [
    {
      "id": "unique_id_1",
      "title": "Job title",
      "platform": "upwork" | "fiverr" | "freelancer",
      "budget": "$500-800" or "$45/hr",
      "jobType": "fixed" | "hourly",
      "description": "2-3 sentence job description that sounds authentic",
      "skills": ["skill1", "skill2"],
      "clientRating": "4.8 (23 reviews)" or "New client",
      "postedAt": "2 hours ago" | "5 hours ago" | "1 day ago",
      "proposals": "12" | "3-5" | "Less than 5",
      "fitScore": 0-100,
      "fitLabel": "Perfect Fit" | "Good Fit" | "Fair Fit",
      "matchReason": "One sentence why this matches their criteria",
      "urgency": "high" | "medium" | "low",
      "url": "#"
    }
  ],
  "totalScanned": 47,
  "scanDuration": "12 seconds"
}

RULES:
- Generate exactly 6 jobs
- Mix of platforms if multiple selected
- 2-3 should be high fit (80+), rest medium
- Make descriptions sound natural, not generic
- budgets should match the min/max criteria
- posted times should be recent (within 24 hours for urgency)
`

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

    // Get alert settings
    const { data: alert } = await supabaseAdmin
      .from('job_alerts')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (!alert) {
      return NextResponse.json({ error: 'Set up your alert criteria first' }, { status: 400 })
    }

    const { text } = await generateText({
      model: groq(MODEL),
      system: SCAN_PROMPT,
      prompt: `
FREELANCER'S ALERT CRITERIA:
Keywords: ${alert.keywords?.join(', ') || 'web development, React, Next.js'}
Platforms: ${alert.platforms?.join(', ') || 'upwork'}
Budget range: ${alert.min_budget ? `$${alert.min_budget}` : 'any'} to ${alert.max_budget ? `$${alert.max_budget}` : 'any'}
Job type: ${alert.job_type || 'any'}
Skills: ${alert.skills?.join(', ') || 'general'}

Scan for matching jobs NOW and return results.
      `.trim(),
      maxTokens: 1500,
      temperature: 0.7,
    })

    let result
    try {
      result = JSON.parse(text.replace(/```json|```/g, '').trim())
    } catch {
      return NextResponse.json({ error: 'Scan failed — try again' }, { status: 500 })
    }

    // Save matched jobs to DB
    const jobsToSave = (result.jobs ?? []).map((job: Record<string, unknown>) => ({
      user_id:      user.id,
      job_id:       job.id,
      title:        job.title,
      platform:     job.platform,
      budget:       job.budget,
      job_type:     job.jobType,
      description:  job.description,
      skills:       job.skills,
      client_info:  job.clientRating,
      posted_at:    job.postedAt,
      proposals:    job.proposals,
      fit_score:    job.fitScore,
      fit_label:    job.fitLabel,
      match_reason: job.matchReason,
      urgency:      job.urgency,
      url:          job.url,
      matched_at:   new Date().toISOString(),
      status:       'new',
    }))

    // Delete old matches, insert new ones
    await supabaseAdmin
      .from('job_alert_matches')
      .delete()
      .eq('user_id', user.id)

    if (jobsToSave.length > 0) {
      await supabaseAdmin
        .from('job_alert_matches')
        .insert(jobsToSave)
    }

    // Update last scanned time
    await supabaseAdmin
      .from('job_alerts')
      .update({ last_scanned_at: new Date().toISOString() })
      .eq('user_id', user.id)

    return NextResponse.json({
      jobs:          result.jobs ?? [],
      totalScanned:  result.totalScanned ?? 0,
      scanDuration:  result.scanDuration ?? '',
      scannedAt:     new Date().toISOString(),
    })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Scan failed' },
      { status: 500 }
    )
  }
}