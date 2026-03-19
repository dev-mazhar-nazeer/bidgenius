import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createGroq } from '@ai-sdk/groq'
import { generateText } from 'ai'

const groq  = createGroq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'llama-3.3-70b-versatile'

const CONTRACT_ANALYZER_PROMPT = `
You are BidGenius Contract Analyzer — an expert at protecting freelancers from bad contract clauses.

A freelancer has pasted or uploaded a client contract. Your job is to:
1. Identify risky or unfair clauses for the freelancer
2. Explain each risk in plain English (not legal jargon)
3. Suggest counter-clauses they can negotiate
4. Give an overall risk score

CLAUSE TYPES TO FLAG:
- unlimited_revisions: "revisions until satisfied", "unlimited changes", "until client is happy"
- ip_overreach: "full IP assignment globally in perpetuity", "work for hire", "all rights reserved forever"
- payment_delay: "net-60", "net-90", "payment within 90 days"  
- no_kill_fee: No mention of payment if project is cancelled mid-way
- one_sided_penalties: Penalties for freelancer delays but nothing for client delays
- non_compete: Client restricting freelancer from working with competitors
- liability_overreach: Unlimited liability, indemnification beyond reasonable scope
- portfolio_restriction: Cannot use work in portfolio
- auto_renewal: Contract auto-renews without clear opt-out
- vague_deliverables: Scope is so vague client can demand anything

OUTPUT FORMAT (JSON only, no markdown):
{
  "overallRisk": "Low" | "Medium" | "High" | "Very High",
  "riskScore": 0-100,
  "summary": "2 sentences summarizing the contract quality",
  "clauses": [
    {
      "type": "unlimited_revisions",
      "severity": "high" | "medium" | "low",
      "title": "Short title (5 words max)",
      "originalText": "The exact quote from contract (under 100 chars)",
      "plainEnglish": "What this actually means for you in plain English",
      "impact": "Specific financial or practical impact",
      "counterClause": "Suggested replacement clause to negotiate",
      "lineHint": "e.g. Section 3.2 or Paragraph 4"
    }
  ],
  "missingClauses": [
    {
      "title": "Missing: Kill Fee",
      "why": "No clause for payment if client cancels mid-project",
      "suggestion": "Add: If client terminates, freelancer retains all payments made plus 50% of remaining balance"
    }
  ],
  "positives": [
    "Something good about this contract (if any)"
  ],
  "negotiationPriority": ["List the top 3 most important things to negotiate, in order"]
}

RULES:
- Only flag clauses that genuinely affect the freelancer negatively
- Plain English must be direct and concrete — no vague warnings
- Counter-clauses must be professional and fair (not adversarial)
- If contract is actually fair, say so and give a Low risk score
- Extract actual quotes from the contract text when possible
- Flag NO MORE than 8 clauses to avoid overwhelming the user
`

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { contractText } = await req.json()

    if (!contractText?.trim()) {
      return NextResponse.json({ error: 'Contract text is required' }, { status: 400 })
    }

    if (contractText.length < 100) {
      return NextResponse.json({ error: 'Contract text is too short — paste more content' }, { status: 400 })
    }

    const { text } = await generateText({
      model: groq(MODEL),
      system: CONTRACT_ANALYZER_PROMPT,
      prompt: `
Analyze this freelance contract for risks:

CONTRACT TEXT:
${contractText.slice(0, 6000)}
${contractText.length > 6000 ? '\n[Contract truncated for analysis — first 6000 characters analyzed]' : ''}

Return the JSON analysis.
      `.trim(),
      maxTokens: 2000,
      temperature: 0.2,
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
      { error: error instanceof Error ? error.message : 'Analysis failed' },
      { status: 500 }
    )
  }
}