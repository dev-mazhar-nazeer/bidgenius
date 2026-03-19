'use server'

import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'
import { WIN_RATE_INSIGHTS_PROMPT } from '@/lib/ai/prompts'
import type { Proposal } from '@/types'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

// ── Raw stats calculate karo ──
export async function getWinRateStats() {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')

  const { data: user } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('clerk_id', userId)
    .single()

  if (!user) throw new Error('User not found')

  const { data: proposals } = await supabaseAdmin
    .from('proposals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const all = (proposals ?? []) as Proposal[]

  if (all.length === 0) {
    return { stats: null, proposals: [], hasData: false }
  }

  // ── Calculate stats ──
  const total   = all.length
  const won     = all.filter(p => p.status === 'won').length
  const lost    = all.filter(p => p.status === 'lost').length
  const sent    = all.filter(p => p.status === 'sent').length
  const draft   = all.filter(p => p.status === 'draft').length
  const pending = sent // sent = awaiting response

  const winRate     = total > 0 ? Math.round((won / total) * 100) : 0
  const responseRate = total > 0 ? Math.round(((won + lost) / total) * 100) : 0

  // ── By service type ──
  const byService: Record<string, { total: number; won: number; rate: number }> = {}
  for (const p of all) {
    const s = p.service_type || 'other'
    if (!byService[s]) byService[s] = { total: 0, won: 0, rate: 0 }
    byService[s].total++
    if (p.status === 'won') byService[s].won++
  }
  for (const s of Object.keys(byService)) {
    byService[s].rate = Math.round((byService[s].won / byService[s].total) * 100)
  }

  // ── By platform ──
  const byPlatform: Record<string, { total: number; won: number; rate: number }> = {}
  for (const p of all) {
    const pl = (p as Proposal & { platform?: string }).platform || 'unknown'
    if (!byPlatform[pl]) byPlatform[pl] = { total: 0, won: 0, rate: 0 }
    byPlatform[pl].total++
    if (p.status === 'won') byPlatform[pl].won++
  }
  for (const pl of Object.keys(byPlatform)) {
    byPlatform[pl].rate = Math.round((byPlatform[pl].won / byPlatform[pl].total) * 100)
  }

  // ── Monthly trend (last 6 months) ──
  const monthlyTrend: Record<string, { total: number; won: number }> = {}
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  for (const p of all) {
    const date = new Date(p.created_at)
    if (date < sixMonthsAgo) continue
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    if (!monthlyTrend[key]) monthlyTrend[key] = { total: 0, won: 0 }
    monthlyTrend[key].total++
    if (p.status === 'won') monthlyTrend[key].won++
  }

  // ── Average response time ──
  const wonProposals = all.filter(p => p.status === 'won' && p.won_at)
  const avgDaysToWin = wonProposals.length > 0
    ? Math.round(wonProposals.reduce((acc, p) => {
        const created = new Date(p.created_at).getTime()
        const wonAt   = new Date((p as Proposal & { won_at?: string }).won_at!).getTime()
        return acc + (wonAt - created) / (1000 * 60 * 60 * 24)
      }, 0) / wonProposals.length)
    : null

  const stats = {
    total, won, lost, sent, draft, pending,
    winRate, responseRate, avgDaysToWin,
    byService, byPlatform, monthlyTrend,
  }

  return { stats, proposals: all, hasData: true }
}

// ── AI Insights generate karo ──
export async function generateWinRateInsights() {
  const { stats, proposals, hasData } = await getWinRateStats()

  if (!hasData || !stats) {
    return {
      headline:        'Start bidding to unlock insights',
      score:           0,
      scoreLabel:      'No Data',
      topPattern:      'Submit at least 5 proposals to see patterns',
      insights:        [],
      bestServiceType: null,
      bestPlatform:    null,
      optimalBidRange: null,
      nextAction:      'Generate your first proposal to get started',
    }
  }

  // ── Build data summary for AI ──
  const serviceBreakdown = Object.entries(stats.byService)
    .map(([s, d]) => `${s}: ${d.won}/${d.total} won (${d.rate}%)`)
    .join(', ')

  const platformBreakdown = Object.entries(stats.byPlatform)
    .filter(([k]) => k !== 'unknown')
    .map(([p, d]) => `${p}: ${d.won}/${d.total} won (${d.rate}%)`)
    .join(', ')

  const recentProposals = proposals.slice(0, 10)
    .map(p => `[${p.status}] ${p.service_type || 'general'} on ${(p as Proposal & { platform?: string }).platform || 'unknown'}`)
    .join(', ')

  const { text } = await generateText({
    model: groq(MODEL),
    system: WIN_RATE_INSIGHTS_PROMPT,
    prompt: `
FREELANCER DATA:
Total proposals: ${stats.total}
Won: ${stats.won} | Lost: ${stats.lost} | Pending: ${stats.pending} | Draft: ${stats.draft}
Overall win rate: ${stats.winRate}%
Response rate: ${stats.responseRate}%
Average days to win: ${stats.avgDaysToWin ?? 'unknown'}

By service type: ${serviceBreakdown || 'insufficient data'}
By platform: ${platformBreakdown || 'insufficient data'}

Recent 10 proposals: ${recentProposals}

Generate honest, specific insights based on this data.
    `.trim(),
    maxOutputTokens: 600,
  })

  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim())
  } catch {
    return {
      headline:    `${stats.winRate}% win rate across ${stats.total} proposals`,
      score:       stats.winRate,
      scoreLabel:  stats.winRate >= 30 ? 'Good' : 'Needs Work',
      topPattern:  'Keep tracking to unlock deeper patterns',
      insights:    [],
      nextAction:  'Update proposal statuses to get better insights',
    }
  }
}

// ── Update proposal status + log event ──
export async function updateProposalStatusWithEvent(
  proposalId: string,
  status: 'sent' | 'won' | 'lost',
  metadata?: { bidAmount?: number; reason?: string }
) {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')

  const { data: user } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('clerk_id', userId)
    .single()

  if (!user) throw new Error('User not found')

  const updateData: Record<string, unknown> = { status }
  if (status === 'won')  updateData.won_at  = new Date().toISOString()
  if (status === 'lost') updateData.lost_at = new Date().toISOString()

  await supabaseAdmin
    .from('proposals')
    .update(updateData)
    .eq('id', proposalId)
    .eq('user_id', user.id)

  // Log event
  await supabaseAdmin
    .from('proposal_events')
    .insert({
      user_id:     user.id,
      proposal_id: proposalId,
      event_type:  `status_${status}`,
      metadata:    metadata ?? {},
    })
}