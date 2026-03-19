'use client'

import { useState } from 'react'

interface ChangeOrder {
  title: string
  newScope: string
  estimatedHours: string
  suggestedPrice: string
  deliverables: string[]
  notes?: string
}

interface ResponseOption {
  tone: string
  message: string
}

interface ScopeCreepData {
  isCreep: boolean
  severity: 'high' | 'medium' | 'low' | 'none'
  creepType: string
  estimatedHours: string | null
  summary: string
  warning?: string
  responses: ResponseOption[]
  changeOrder: ChangeOrder
}

interface Props {
  data: ScopeCreepData
}

const SEVERITY_CONFIG = {
  high:   { bg: '#FEE2E2', text: '#EF4444', border: '#FCA5A5', label: 'High Risk',   icon: '🚨' },
  medium: { bg: '#FEF3C7', text: '#92400e', border: '#FCD34D', label: 'Medium Risk', icon: '⚠️' },
  low:    { bg: '#FEF3C7', text: '#92400e', border: '#FCD34D', label: 'Low Risk',    icon: '💛' },
  none:   { bg: '#E6FAF2', text: '#00856e', border: '#6EE7B7', label: 'No Creep',   icon: '✅' },
}

const TONE_CONFIG: Record<string, { bg: string; text: string }> = {
  'Firm & Professional':      { bg: '#EEF2FF', text: '#1B3FE8' },
  'Collaborative & Flexible': { bg: '#E6FAF2', text: '#00856e' },
  'Strategic Upsell':         { bg: '#FEF3C7', text: '#92400e' },
}

const CREEP_TYPE_LABELS: Record<string, string> = {
  feature_addition:     'New Feature Request',
  revision_expansion:   'Revision Expansion',
  deadline_pressure:    'Deadline Pressure',
  deliverable_expansion:'Deliverable Expansion',
  ongoing_support:      'Free Support Request',
  not_creep:            'Within Scope',
}

export default function ScopeCreepResult({ data }: Props) {
  const [copiedIdx,         setCopiedIdx]         = useState<number | null>(null)
  const [showChangeOrder,   setShowChangeOrder]   = useState(false)
  const [copiedChangeOrder, setCopiedChangeOrder] = useState(false)

  const sev = SEVERITY_CONFIG[data.severity] ?? SEVERITY_CONFIG.none

  async function handleCopy(text: string, idx: number) {
    await navigator.clipboard.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  function buildChangeOrderText(co: ChangeOrder): string {
    return `CHANGE ORDER
${co.title}
${'─'.repeat(50)}

NEW SCOPE:
${co.newScope}

DELIVERABLES:
${co.deliverables.map((d, i) => `${i + 1}. ${d}`).join('\n')}

ESTIMATED ADDITIONAL WORK: ${co.estimatedHours}
SUGGESTED ADDITIONAL FEE: ${co.suggestedPrice}
${co.notes ? `\nNOTES:\n${co.notes}` : ''}

${'─'.repeat(50)}
Please confirm approval of this change order before work begins.`
  }

  async function handleCopyChangeOrder() {
    await navigator.clipboard.writeText(buildChangeOrderText(data.changeOrder))
    setCopiedChangeOrder(true)
    setTimeout(() => setCopiedChangeOrder(false), 2000)
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Detection result card */}
      <div
        className="rounded-2xl p-5 border"
        style={{ background: sev.bg, borderColor: sev.border }}
      >
        <div className="flex items-start gap-4">
          <span className="text-[28px] shrink-0 leading-none mt-0.5">{sev.icon}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <span
                className="text-[12px] font-bold px-3 py-1 rounded-full"
                style={{ background: sev.text + '20', color: sev.text }}
              >
                {sev.label}
              </span>
              {data.creepType && data.creepType !== 'not_creep' && (
                <span
                  className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full border"
                  style={{ color: sev.text, borderColor: sev.border + '80' }}
                >
                  {CREEP_TYPE_LABELS[data.creepType] ?? data.creepType}
                </span>
              )}
              {data.estimatedHours && (
                <span
                  className="text-[11.5px] font-semibold"
                  style={{ color: sev.text }}
                >
                  ~{data.estimatedHours} extra
                </span>
              )}
            </div>
            <p
              className="text-[14px] font-semibold leading-snug"
              style={{ color: sev.text }}
            >
              {data.summary}
            </p>
            {data.warning && (
              <p
                className="text-[12.5px] mt-1.5 leading-relaxed opacity-80"
                style={{ color: sev.text }}
              >
                {data.warning}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Response options */}
      {data.responses?.length > 0 && (
        <div className="card">
          <div className="card-header">
            <div>
              <p className="card-title">Ready-to-Send Responses</p>
              <p className="card-subtitle">Pick a tone — copy and send directly</p>
            </div>
          </div>
          <div className="divide-y divide-[#E4E8F8]">
            {data.responses.map((opt, i) => {
              const tc = TONE_CONFIG[opt.tone] ?? { bg: '#EEF2FF', text: '#1B3FE8' }
              return (
                <div key={i} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[11.5px] font-bold px-3 py-1 rounded-full"
                      style={{ background: tc.bg, color: tc.text }}
                    >
                      Option {i + 1} — {opt.tone}
                    </span>
                    <button
                      onClick={() => handleCopy(opt.message, i)}
                      className="flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors"
                      style={{ color: copiedIdx === i ? '#00C07A' : '#1B3FE8' }}
                    >
                      {copiedIdx === i ? (
                        <>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="9" y="9" width="13" height="13" rx="2"/>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                          </svg>
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div
                    className="p-4 rounded-xl text-[13.5px] text-[#0A0F2E] leading-relaxed
                      whitespace-pre-wrap cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ background: tc.bg }}
                    onClick={() => handleCopy(opt.message, i)}
                  >
                    {opt.message}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Change Order */}
      {data.isCreep && data.changeOrder && (
        <div className="card">
          <button
            onClick={() => setShowChangeOrder(!showChangeOrder)}
            className="w-full card-header hover:bg-[#F8F9FF] transition-colors rounded-t-2xl text-left"
          >
            <div>
              <p className="card-title">Change Order Document</p>
              <p className="card-subtitle">One-click to generate a professional change order</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#1B3FE8]">
                {data.changeOrder.suggestedPrice}
              </span>
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round"
                style={{ transform: showChangeOrder ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </button>

          {showChangeOrder && (
            <div className="border-t border-[#E4E8F8]">
              <div className="p-5">

                {/* Change order preview */}
                <div className="bg-[#F8F9FF] border border-[#E4E8F8] rounded-xl p-5 font-mono text-[12.5px] text-[#374151] leading-relaxed whitespace-pre-wrap mb-4">
                  {buildChangeOrderText(data.changeOrder)}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: 'Additional Hours', value: data.changeOrder.estimatedHours },
                    { label: 'Suggested Price',  value: data.changeOrder.suggestedPrice },
                    { label: 'Deliverables',     value: `${data.changeOrder.deliverables?.length ?? 0} items` },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-3 bg-[#EEF2FF] rounded-xl">
                      <p className="font-[--font-poppins] text-[15px] font-bold text-[#1B3FE8]">{s.value}</p>
                      <p className="text-[10.5px] text-[#9BA5CC] mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleCopyChangeOrder}
                  className="w-full h-11 rounded-xl text-[13.5px] font-semibold
                    flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: copiedChangeOrder ? '#E6FAF2' : '#EEF2FF',
                    color:      copiedChangeOrder ? '#00C07A' : '#1B3FE8',
                  }}
                >
                  {copiedChangeOrder ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Change Order Copied!
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2"/>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                      </svg>
                      Copy Change Order
                    </>
                  )}
                </button>

                <p className="text-[11px] text-[#9BA5CC] text-center mt-2.5">
                  Paste into email or document — send to client for approval before starting work
                </p>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  )
}