'use client'

import { useState } from 'react'

// ── Types ──────────────────────────────────────────────────────────────────
interface Clause {
  type:          string
  severity:      'high' | 'medium' | 'low'
  title:         string
  originalText:  string
  plainEnglish:  string
  impact:        string
  counterClause: string
  lineHint?:     string
}

interface MissingClause {
  title:      string
  why:        string
  suggestion: string
}

interface ContractData {
  overallRisk:          string
  riskScore:            number
  summary:              string
  clauses:              Clause[]
  missingClauses:       MissingClause[]
  positives:            string[]
  negotiationPriority:  string[]
}

// ── Config ─────────────────────────────────────────────────────────────────
const RISK_CONFIG: Record<string, { bg: string; text: string; border: string; ring: string }> = {
  'Low':      { bg: '#E6FAF2', text: '#00856e', border: '#6EE7B7', ring: '#00C07A' },
  'Medium':   { bg: '#FEF3C7', text: '#92400e', border: '#FCD34D', ring: '#F59E0B' },
  'High':     { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5', ring: '#EF4444' },
  'Very High':{ bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5', ring: '#DC2626' },
}

const SEVERITY_CONFIG = {
  high:   { bg: '#FEE2E2', text: '#EF4444', label: '🚨 High Risk'   },
  medium: { bg: '#FEF3C7', text: '#92400e', label: '⚠️ Medium Risk' },
  low:    { bg: '#F1F3FC', text: '#9BA5CC', label: '💛 Low Risk'    },
}

const SAMPLE_CONTRACT = `SERVICE AGREEMENT

This agreement is between Client ("Company") and Freelancer ("Contractor").

1. SERVICES
Contractor will design and develop a website as requested by Company. Company may request additional features, revisions, or changes at any time during the project.

2. PAYMENT
Total fee: $3,500. Payment terms: Net-60 from project completion. Company reserves the right to withhold payment if deliverables are not satisfactory.

3. INTELLECTUAL PROPERTY
All work product, designs, code, and materials created under this agreement shall be the exclusive property of Company in perpetuity, worldwide, for any purpose. Contractor waives all moral rights. Contractor may not use any work product in their portfolio without written permission from Company.

4. REVISIONS
Contractor shall make all revisions requested by Company until Company is fully satisfied with the deliverables. No additional charge for revisions.

5. LIABILITY
Contractor shall indemnify Company against any and all claims, damages, losses, costs, and expenses arising from Contractor's services. Contractor's liability is unlimited.

6. TERMINATION
Company may terminate this agreement at any time. Upon termination, Contractor shall not be entitled to any compensation for work completed but not yet paid.

7. NON-COMPETE
For 2 years following completion, Contractor shall not perform similar services for any company in the same industry as Company without prior written consent.`

// ── Main Page ──────────────────────────────────────────────────────────────
export default function ContractRiskPage() {
  const [contractText, setContractText] = useState('')
  const [result,       setResult]       = useState<ContractData | null>(null)
  const [isLoading,    setIsLoading]    = useState(false)
  const [error,        setError]        = useState('')
  const [expandedIdx,  setExpandedIdx]  = useState<number | null>(null)
  const [copiedIdx,    setCopiedIdx]    = useState<number | null>(null)

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault()
    if (!contractText.trim()) return

    setIsLoading(true)
    setError('')
    setResult(null)
    setExpandedIdx(null)

    try {
      const res = await fetch('/api/contract-risk', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ contractText }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Analysis failed')
      setResult(json)
      if (json.clauses?.length > 0) setExpandedIdx(0)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleCopyCounter(text: string, idx: number) {
    await navigator.clipboard.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  const rc = result ? RISK_CONFIG[result.overallRisk] ?? RISK_CONFIG.Medium : null

  return (
    <div className="max-w-[1000px]">

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#F59E0B] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Contract Risk Analyzer
          </h2>
        </div>
        <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
          Paste your client&apos;s contract — AI flags bad clauses in plain English and writes counter-clauses
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 mb-5 bg-red-50 border border-red-100 rounded-xl">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[13px] text-red-600 font-medium">{error}</p>
        </div>
      )}

      <div className={`grid gap-6 ${result ? 'grid-cols-1 lg:grid-cols-[420px_1fr]' : 'grid-cols-1 max-w-[600px]'}`}>

        {/* Input */}
        <div className="card p-5">
          <form onSubmit={handleAnalyze} className="flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[13.5px] font-semibold text-[#0A0F2E]">
                  Contract text
                  <span className="text-[#EF4444] ml-0.5">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setContractText(SAMPLE_CONTRACT)}
                  className="text-[12px] font-semibold text-[#1B3FE8] hover:underline"
                >
                  Load sample
                </button>
              </div>
              <div className={`border rounded-xl transition-all ${contractText ? 'border-[#F59E0B] ring-[3px] ring-[#F59E0B]/08' : 'border-[#E4E8F8]'}`}>
                <textarea
                  value={contractText}
                  onChange={(e) => setContractText(e.target.value)}
                  placeholder={`Paste your client's contract here...

You can paste:
• The full contract text
• Specific sections you're worried about  
• Terms from an email or PDF (copy-paste the text)

Try the "Load sample" button to see an example.`}
                  rows={12}
                  required
                  className="w-full px-4 py-3.5 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
                    outline-none bg-transparent resize-none leading-relaxed rounded-t-xl"
                />
                <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
                  <span className="text-[11px] text-[#9BA5CC]">
                    {contractText.length.toLocaleString()} characters
                  </span>
                  {contractText && (
                    <button type="button" onClick={() => setContractText('')}
                      className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444] transition-colors">
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 bg-[#FEF3C7] rounded-xl">
              <span className="text-[13px] shrink-0">⚠️</span>
              <p className="text-[11.5px] text-[#92400e] leading-relaxed">
                <strong>Not legal advice.</strong> This analysis highlights common freelancing risks. Consult a lawyer for high-value contracts.
              </p>
            </div>

            <button
              type="submit"
              disabled={!contractText.trim() || isLoading}
              className={`
                w-full h-[52px] rounded-xl text-[15px] font-semibold
                flex items-center justify-center gap-2.5
                transition-all duration-200 border-none cursor-pointer disabled:cursor-not-allowed
                ${contractText.trim() && !isLoading
                  ? 'bg-[#F59E0B] text-white shadow-[0_4px_20px_rgba(245,158,11,0.35)] hover:-translate-y-0.5'
                  : 'bg-[#E4E8F8] text-[#9BA5CC]'
                }
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Analyzing contract...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  Analyze Contract
                </>
              )}
            </button>
          </form>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="card p-10 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FEF3C7] flex items-center justify-center">
              <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="#F59E0B" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="text-[15px] font-semibold text-[#0A0F2E]">Reading the fine print...</p>
              <p className="text-[12.5px] text-[#9BA5CC] mt-1">Scanning for risky clauses, calculating risk score</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isLoading && rc && (
          <div className="flex flex-col gap-4">

            {/* Risk score card */}
            <div
              className="rounded-2xl p-5 border"
              style={{ background: rc.bg, borderColor: rc.border }}
            >
              <div className="flex items-center gap-5">
                {/* Score ring */}
                <div className="relative w-[80px] h-[80px] shrink-0">
                  <svg width="80" height="80" viewBox="0 0 80 80"
                    style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="8"/>
                    <circle cx="40" cy="40" r="32" fill="none"
                      stroke={rc.ring} strokeWidth="8"
                      strokeDasharray={`${2 * Math.PI * 32}`}
                      strokeDashoffset={`${2 * Math.PI * 32 * (1 - result.riskScore / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-[--font-poppins] text-[20px] font-bold leading-none"
                      style={{ color: rc.text }}>
                      {result.riskScore}
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-wide"
                      style={{ color: rc.text, opacity: 0.7 }}>
                      Risk
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="text-[12px] font-bold px-3 py-1 rounded-full"
                      style={{ background: rc.text + '20', color: rc.text }}
                    >
                      {result.overallRisk} Risk
                    </span>
                    <span className="text-[12px]" style={{ color: rc.text, opacity: 0.7 }}>
                      {result.clauses?.length ?? 0} issues found
                    </span>
                  </div>
                  <p className="text-[13.5px] font-medium leading-relaxed" style={{ color: rc.text }}>
                    {result.summary}
                  </p>
                </div>
              </div>

              {/* Negotiation priority */}
              {result.negotiationPriority?.length > 0 && (
                <div className="mt-4 pt-4 border-t" style={{ borderColor: rc.border }}>
                  <p className="text-[11px] font-bold uppercase tracking-wide mb-2"
                    style={{ color: rc.text, opacity: 0.6 }}>
                    Top priorities to negotiate
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {result.negotiationPriority.map((p, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-[11px] font-bold shrink-0 mt-0.5"
                          style={{ color: rc.text }}>
                          {i + 1}.
                        </span>
                        <span className="text-[12.5px]" style={{ color: rc.text }}>
                          {p}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Positives */}
            {result.positives?.length > 0 && (
              <div className="flex flex-col gap-2 p-4 bg-[#E6FAF2] border border-[#6EE7B7] rounded-xl">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#00856e]">
                  ✓ What this contract gets right
                </p>
                {result.positives.map((p, i) => (
                  <p key={i} className="text-[13px] text-[#065F46]">{p}</p>
                ))}
              </div>
            )}

            {/* Risky clauses */}
            {result.clauses?.length > 0 && (
              <div className="card">
                <div className="card-header">
                  <p className="card-title">Risky Clauses</p>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#EF4444]">
                    {result.clauses.length} found
                  </span>
                </div>
                <div className="divide-y divide-[#E4E8F8]">
                  {result.clauses.map((clause, i) => {
                    const sc   = SEVERITY_CONFIG[clause.severity]
                    const open = expandedIdx === i
                    return (
                      <div key={i}>
                        <button
                          onClick={() => setExpandedIdx(open ? null : i)}
                          className="w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-[#F8F9FF] transition-colors"
                        >
                          <span
                            className="text-[10px] font-bold px-2 py-1 rounded-full shrink-0 mt-0.5 whitespace-nowrap"
                            style={{ background: sc.bg, color: sc.text }}
                          >
                            {sc.label}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13.5px] font-semibold text-[#0A0F2E]">{clause.title}</p>
                            {clause.lineHint && (
                              <p className="text-[11px] text-[#9BA5CC] mt-0.5">{clause.lineHint}</p>
                            )}
                          </div>
                          <svg
                            width="14" height="14" viewBox="0 0 24 24" fill="none"
                            stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round"
                            style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s', shrink: 0, marginTop: 4 }}
                          >
                            <polyline points="6 9 12 15 18 9"/>
                          </svg>
                        </button>

                        {open && (
                          <div className="px-5 pb-5 border-t border-[#E4E8F8] pt-4 flex flex-col gap-3">
                            {/* Original text */}
                            {clause.originalText && (
                              <div className="p-3 bg-[#FFF7F7] border border-[#FCA5A5] rounded-lg">
                                <p className="text-[10px] font-bold uppercase tracking-wide text-[#EF4444] mb-1">
                                  Contract says:
                                </p>
                                <p className="text-[12.5px] text-[#7F1D1D] font-mono leading-relaxed italic">
                                  &ldquo;{clause.originalText}&rdquo;
                                </p>
                              </div>
                            )}

                            {/* Plain English */}
                            <div className="flex items-start gap-2.5">
                              <div className="w-6 h-6 rounded-full bg-[#FEE2E2] flex items-center justify-center shrink-0 text-[11px] font-bold text-[#EF4444]">!</div>
                              <div>
                                <p className="text-[11px] font-bold text-[#9BA5CC] uppercase tracking-wide mb-0.5">What this means</p>
                                <p className="text-[13px] text-[#0A0F2E] leading-relaxed">{clause.plainEnglish}</p>
                              </div>
                            </div>

                            {/* Impact */}
                            <div className="flex items-start gap-2.5">
                              <div className="w-6 h-6 rounded-full bg-[#FEF3C7] flex items-center justify-center shrink-0 text-[11px] font-bold text-[#92400e]">$</div>
                              <div>
                                <p className="text-[11px] font-bold text-[#9BA5CC] uppercase tracking-wide mb-0.5">Impact</p>
                                <p className="text-[13px] text-[#0A0F2E] leading-relaxed">{clause.impact}</p>
                              </div>
                            </div>

                            {/* Counter clause */}
                            <div className="p-3.5 bg-[#E6FAF2] border border-[#6EE7B7] rounded-xl">
                              <div className="flex items-center justify-between mb-2">
                                <p className="text-[11px] font-bold uppercase tracking-wide text-[#00856e]">
                                  Suggested counter-clause
                                </p>
                                <button
                                  onClick={() => handleCopyCounter(clause.counterClause, i)}
                                  className="text-[11.5px] font-semibold flex items-center gap-1"
                                  style={{ color: copiedIdx === i ? '#00C07A' : '#1B3FE8' }}
                                >
                                  {copiedIdx === i ? '✓ Copied' : 'Copy'}
                                </button>
                              </div>
                              <p className="text-[13px] text-[#065F46] leading-relaxed font-medium">
                                {clause.counterClause}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Missing clauses */}
            {result.missingClauses?.length > 0 && (
              <div className="card">
                <div className="card-header">
                  <p className="card-title">Missing Protections</p>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400e]">
                    {result.missingClauses.length} missing
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  {result.missingClauses.map((m, i) => (
                    <div key={i} className="p-3.5 bg-[#FEF3C7] border border-[#FCD34D] rounded-xl">
                      <p className="text-[13px] font-semibold text-[#92400e] mb-1">{m.title}</p>
                      <p className="text-[12.5px] text-[#92400e] leading-relaxed mb-2">{m.why}</p>
                      <div className="p-2.5 bg-white rounded-lg border border-[#FCD34D]">
                        <p className="text-[11px] font-bold text-[#92400e] uppercase tracking-wide mb-1">Add this:</p>
                        <p className="text-[12px] text-[#374151] leading-relaxed">{m.suggestion}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  )
}