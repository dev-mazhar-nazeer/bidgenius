import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'
import { JOB_SCORER_PROMPT } from '@/lib/ai/prompts'
import { scrapeUpworkJobs, type UpworkJob } from '@/lib/scraper/scrape-client'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchUrl, manualJobs, freelancerProfile } = await req.json()

    let jobs: UpworkJob[] = []
    let scraped = false

    // Option 1: Scrape from URL
    if (searchUrl) {
      try {
        jobs   = await scrapeUpworkJobs(searchUrl)
        scraped = true
      } catch {
        // Fallback to manual if scraping fails
        return NextResponse.json({
          error:        'scraping_blocked',
          message:      'Upwork blocked scraping. Please paste job descriptions manually.',
          fallback:     true,
        }, { status: 422 })
      }
    }

    // Option 2: Manual job entries
    if (manualJobs && manualJobs.length > 0) {
      jobs = manualJobs.map((j: Partial<UpworkJob>, i: number) => ({
        id:          `job_${i}`,
        title:       j.title       || 'Untitled',
        description: j.description || '',
        budget:      j.budget      || 'Not specified',
        jobType:     'fixed',
        skills:      j.skills      || [],
        clientInfo:  '',
        postedAt:    'Recently',
        proposals:   'Unknown',
        url:         '',
      }))
    }

    if (jobs.length === 0) {
      return NextResponse.json({ error: 'No jobs found' }, { status: 400 })
    }

    // Build job summary for AI
    const jobsSummary = jobs.map((job, i) =>
      `JOB ${i + 1} (id: job_${i}):
Title: ${job.title}
Description: ${job.description.slice(0, 300)}
Budget: ${job.budget}
Skills wanted: ${job.skills.join(', ') || 'Not specified'}
Proposals so far: ${job.proposals}
Client: ${job.clientInfo}`
    ).join('\n\n---\n\n')

    const profileContext = freelancerProfile
      ? `FREELANCER PROFILE:\n${freelancerProfile}`
      : 'FREELANCER PROFILE: General web developer / designer / writer (no specific profile provided)'

    const { text } = await generateText({
      model: groq(MODEL),
      system: JOB_SCORER_PROMPT,
      prompt: `
${profileContext}

JOBS TO EVALUATE:
${jobsSummary}

Score all ${jobs.length} jobs and identify the best opportunity.
      `.trim(),
      maxOutputTokens: 1500,
    })

    let scores
    try {
      scores = JSON.parse(text.replace(/```json|```/g, '').trim())
    } catch {
      return NextResponse.json({ error: 'AI parsing failed' }, { status: 500 })
    }

    // Merge scraped jobs with AI scores
    const enrichedJobs = jobs.map(job => {
      const score = scores.jobs?.find((s: { id: string }) => s.id === job.id) ?? {}
      return { ...job, ...score }
    }).sort((a, b) => (b.fitScore ?? 0) - (a.fitScore ?? 0))

    return NextResponse.json({
      jobs:    enrichedJobs,
      topPick: scores.topPick,
      summary: scores.summary,
      scraped,
      total:   jobs.length,
    })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Scanner failed' },
      { status: 500 }
    )
  }
}