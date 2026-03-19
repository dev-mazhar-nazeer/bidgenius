import { createGroq } from '@ai-sdk/groq'
import { generateText, streamText } from 'ai'
import {
  PROPOSAL_SYSTEM_PROMPT,
  DIRECT_CLIENT_SYSTEM_PROMPT,
  AGENCY_SYSTEM_PROMPT,
  CONTRACT_SYSTEM_PROMPT,
  FOLLOWUP_SYSTEM_PROMPT,
  SCRAPER_ANALYSIS_PROMPT,
  PLATFORM_LIMITS,
} from './prompts'
import type { ScrapedData } from '../scraper/scrape-client'
import type { ClientAnalysis, FollowupEmail } from '@/types'

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

export async function analyzeClientWebsite(scraped: ScrapedData): Promise<ClientAnalysis> {
  const { text } = await generateText({
    model: groq(MODEL),
    system: SCRAPER_ANALYSIS_PROMPT,
    prompt: `
Website URL: ${scraped.url}
Title: ${scraped.title}
Description: ${scraped.description}
Headings: ${scraped.headings.join(' | ')}
Content: ${scraped.bodyText}
    `.trim(),
    maxOutputTokens: 500,
  })
  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim()) as ClientAnalysis
  } catch {
    return { business_name: scraped.title, summary: scraped.description }
  }
}

export async function streamProposal({
  brief,
  serviceType,
  clientAnalysis,
  brandVoice,
  platform = 'upwork',
  targetType = 'freelance',
}: {
  brief: string
  serviceType: string
  clientAnalysis?: ClientAnalysis | null
  brandVoice?: string | null
  platform?: string
  targetType?: 'freelance' | 'direct_client' | 'agency'
}) {
  const platformInfo = PLATFORM_LIMITS[platform]
  const wordLimit    = platformInfo?.words ?? 400
  const charLimit    = platformInfo?.chars ?? 5000
  const platformName = platformInfo?.label ?? platform

  // Pick correct system prompt based on target type
  const systemPrompt =
    targetType === 'direct_client' ? DIRECT_CLIENT_SYSTEM_PROMPT :
    targetType === 'agency'        ? AGENCY_SYSTEM_PROMPT :
    PROPOSAL_SYSTEM_PROMPT

  const voiceContext = brandVoice ? `\nFREELANCER WRITING STYLE: ${brandVoice}` : ''

  const clientContext = clientAnalysis ? `
CLIENT BUSINESS: ${clientAnalysis.business_name || 'Unknown'}
INDUSTRY: ${clientAnalysis.industry || 'Unknown'}
WHAT THEY DO: ${clientAnalysis.summary || ''}
THEIR PAIN POINTS: ${clientAnalysis.pain_points?.join(', ') || 'Not available'}
KEYWORDS THEY USE: ${clientAnalysis.keywords?.join(', ') || ''}
THEIR TONE: ${clientAnalysis.tone || 'professional'}
  `.trim() : 'No client website analyzed.'

  const platformContext =
    targetType === 'freelance'
      ? `PLATFORM: ${platformName} — STRICT LIMIT: ${wordLimit} words MAX (${charLimit} characters). Stay under this limit.`
      : targetType === 'direct_client'
      ? `TARGET: Direct Business Client — Write a detailed consultative proposal (500-700 words).`
      : `TARGET: Agency/Enterprise — Write a comprehensive agency proposal (600-800 words).`

  return streamText({
    model: groq(MODEL),
    system: systemPrompt + voiceContext,
    prompt: `
${platformContext}

SERVICE I OFFER: ${serviceType}

PROJECT BRIEF:
${brief}

CLIENT CONTEXT:
${clientContext}

IMPORTANT:
- Reference specific details from their project — no generic statements
- Deliverables must match exactly what THIS client needs
- Timeline should reflect the actual project complexity
- ${targetType === 'freelance' ? `HARD LIMIT: Do NOT exceed ${wordLimit} words` : 'Be thorough and detailed'}
    `.trim(),
    maxOutputTokens:
      targetType === 'agency'        ? 1200 :
      targetType === 'direct_client' ? 1000 : 900,
    temperature: 0.75,
  })
}

export async function generateContract({
  brief, serviceType, proposalText,
}: {
  brief: string
  serviceType: string
  proposalText: string
}) {
  const { text } = await generateText({
    model: groq(MODEL),
    system: CONTRACT_SYSTEM_PROMPT,
    prompt: `
SERVICE: ${serviceType}
PROJECT: ${brief}
PROPOSAL SUMMARY: ${proposalText.slice(0, 500)}
    `.trim(),
    maxOutputTokens: 1000,
  })
  return text
}

export async function generateFollowupEmails({
  brief, serviceType, clientAnalysis,
}: {
  brief: string
  serviceType: string
  clientAnalysis?: ClientAnalysis | null
}): Promise<FollowupEmail[]> {
  const { text } = await generateText({
    model: groq(MODEL),
    system: FOLLOWUP_SYSTEM_PROMPT,
    prompt: `
SERVICE: ${serviceType}
PROJECT: ${brief}
CLIENT: ${clientAnalysis?.business_name || 'the client'}
INDUSTRY: ${clientAnalysis?.industry || 'their industry'}
    `.trim(),
    maxOutputTokens: 800,
  })
  try {
    return JSON.parse(text.replace(/```json|```/g, '').trim()) as FollowupEmail[]
  } catch {
    return [{
      subject: 'Following up on my proposal',
      body: 'Hi, I wanted to follow up on the proposal I sent. Would love to discuss further.',
      send_after_days: 2,
    }]
  }
}