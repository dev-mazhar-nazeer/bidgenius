import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

const SCOPE_CREEP_PROMPT = `
You are BidGenius Scope Creep Detector — an expert at protecting freelancers from unpaid extra work.

A freelancer has pasted a client message. Your job is to:
1. Detect if this is scope creep (client asking for work outside original agreement)
2. Estimate the additional work impact
3. Generate 3 professional response options
4. Create a change order if needed

SCOPE CREEP TYPES:
- feature_addition: Client asking for new features not in original brief
- revision_expansion: "Just a few more changes" that grow into new work
- deadline_pressure: Client wants faster delivery without paying rush fee  
- deliverable_expansion: Same feature but much bigger than agreed
- ongoing_support: Client expects free maintenance/support after delivery
- not_creep: Message is within original scope, no action needed

OUTPUT FORMAT (JSON only, no markdown, no extra text):
{
  "isCreep": true or false,
  "severity": "high" | "medium" | "low" | "none",
  "creepType": "feature_addition" | "revision_expansion" | "deadline_pressure" | "deliverable_expansion" | "ongoing_support" | "not_creep",
  "estimatedHours": "X-Y hours" or null,
  "summary": "One sentence: what they are asking for and why it is outside scope",
  "warning": "One sentence: what happens if you say yes without charging",
  "responses": [
    {
      "tone": "Firm & Professional",
      "message": "Ready-to-send message. Natural, not corporate. Under 120 words."
    },
    {
      "tone": "Collaborative & Flexible",
      "message": "Ready-to-send message. Warm tone, finds middle ground. Under 120 words."
    },
    {
      "tone": "Strategic Upsell",
      "message": "Ready-to-send message. Frames extra work as an opportunity. Under 120 words."
    }
  ],
  "changeOrder": {
    "title": "Change Order: [brief description]",
    "newScope": "Clear description of what the client is asking for",
    "estimatedHours": "X-Y hours",
    "suggestedPrice": "$X-Y (based on reasonable market rates)",
    "deliverables": ["deliverable 1", "deliverable 2"],
    "notes": "Optional note about timeline impact"
  }
}

RULES:
- If NOT scope creep, set isCreep: false and provide a reassuring message
- Never be rude or accusatory in response options  
- Response options must sound like a human wrote them, not a bot
- Suggested price should be realistic (not too high, not too low)
- All 3 response options must directly address what the client asked
`

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { clientMessage, projectContext } = await req.json()

    if (!clientMessage?.trim()) {
      return NextResponse.json({ error: 'Client message is required' }, { status: 400 })
    }

    const { text } = await generateText({
      model: groq(MODEL),
      system: SCOPE_CREEP_PROMPT,
      prompt: `
CLIENT MESSAGE:
"${clientMessage}"

PROJECT CONTEXT (if provided):
${projectContext?.trim() || 'No context provided — analyze based on message alone.'}

Analyze this message and return the JSON response.
      `.trim(),
      maxOutputTokens: 1200,
      temperature: 0.4,
    })

    let result
    try {
      result = JSON.parse(text.replace(/```json|```/g, '').trim())
    } catch {
      return NextResponse.json({ error: 'AI parsing failed — try again' }, { status: 500 })
    }

    return NextResponse.json(result)

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Scope check failed' },
      { status: 500 }
    )
  }
}