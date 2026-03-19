'use client'

import { useState } from 'react'

interface CoachResponseProps {
  response: string
  isStreaming: boolean
}

function parseResponse(text: string) {
  const situation  = text.match(/SITUATION:\s*(.+)/)?.[1]?.trim() ?? ''
  const intent     = text.match(/THEIR REAL INTENT:\s*(.+)/)?.[1]?.trim() ?? ''
  const power      = text.match(/YOUR POWER POSITION:\s*(.+)/)?.[1]?.trim() ?? ''
  const strategy   = text.match(/STRATEGY:\s*([\s\S]+?)(?=---RESPONSE OPTIONS---|$)/)?.[1]?.trim() ?? ''

  const optionsBlock = text.match(/---RESPONSE OPTIONS---([\s\S]+?)(?:---END---|$)/)?.[1] ?? ''
  const options: { tone: string; message: string }[] = []

  const optionMatches = [...optionsBlock.matchAll(/OPTION \d+ — ([^:]+):\s*([\s\S]+?)(?=OPTION \d+|$)/g)]
  for (const match of optionMatches) {
    const tone    = match[1].trim()
    const message = match[2].trim()
    if (tone && message) options.push({ tone, message })
  }

  return { situation, intent, power, strategy, options }
}

const toneColors: Record<string, { bg: string; text: string; border: string }> = {
  default: { bg: '#EEF2FF', text: '#1B3FE8', border: '#1B3FE8' },
  warm:    { bg: '#E6FBF7', text: '#00856e', border: '#00D4AA' },
  direct:  { bg: '#FEF3C7', text: '#92400e', border: '#F59E0B' },
}

function getToneColor(tone: string) {
  const t = tone.toLowerCase()
  if (t.includes('warm') || t.includes('friendly') || t.includes('collab')) return toneColors.warm
  if (t.includes('direct') || t.includes('firm') || t.includes('confident')) return toneColors.direct
  return toneColors.default
}

export default function CoachResponse({ response, isStreaming }: CoachResponseProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const parsed  = parseResponse(response)
  const hasData = parsed.situation || parsed.options.length > 0

  async function handleCopy(text: string, idx: number) {
    await navigator.clipboard.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  if (!response && !isStreaming) return null

  return (
    <div className="flex flex-col gap-4">

      {/* Analysis cards */}
      {(parsed.situation || parsed.intent || parsed.power || parsed.strategy) && (
        <div className="card">
          <div className="card-header">
            <div>
              <p className="card-title">Situation Analysis</p>
              <p className="card-subtitle">What is really happening</p>
            </div>
            {isStreaming && (
              <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#00D4AA]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D4AA] animate-pulse"/>
                Analyzing...
              </span>
            )}
          </div>
          <div className="p-5 flex flex-col gap-4">

            {parsed.situation && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] flex items-center justify-center shrink-0 text-[14px]">🎯</div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#9BA5CC] mb-0.5">Situation</p>
                  <p className="text-[13.5px] font-semibold text-[#0A0F2E]">{parsed.situation}</p>
                </div>
              </div>
            )}

            {parsed.intent && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E6FBF7] flex items-center justify-center shrink-0 text-[14px]">🧠</div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#9BA5CC] mb-0.5">Their real intent</p>
                  <p className="text-[13.5px] text-[#0A0F2E] leading-relaxed">{parsed.intent}</p>
                </div>
              </div>
            )}

            {parsed.power && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center shrink-0 text-[14px]">⚡</div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#9BA5CC] mb-0.5">Your power position</p>
                  <p className="text-[13.5px] text-[#0A0F2E] leading-relaxed">{parsed.power}</p>
                </div>
              </div>
            )}

            {parsed.strategy && (
              <div className="p-4 bg-[#0A0F2E] rounded-xl">
                <p className="text-[11px] font-bold uppercase tracking-wide text-white/40 mb-1.5">Strategy</p>
                <p className="text-[13.5px] text-white leading-relaxed">{parsed.strategy}</p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Response options */}
      {parsed.options.length > 0 && (
        <div className="card">
          <div className="card-header">
            <div>
              <p className="card-title">Ready-to-Send Responses</p>
              <p className="card-subtitle">Copy and send — no editing needed</p>
            </div>
          </div>
          <div className="divide-y divide-[#E4E8F8]">
            {parsed.options.map((opt, i) => {
              const color = getToneColor(opt.tone)
              return (
                <div key={i} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[11.5px] font-bold px-3 py-1 rounded-full"
                      style={{ background: color.bg, color: color.text }}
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
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div
                    className="p-4 rounded-xl text-[13.5px] text-[#0A0F2E] leading-relaxed whitespace-pre-wrap cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ background: color.bg, border: `1px solid ${color.border}20` }}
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

      {/* Streaming indicator — no content yet */}
      {isStreaming && !hasData && (
        <div className="card p-8 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#EEF2FF] flex items-center justify-center">
            <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
          </div>
          <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Reading between the lines...</p>
          <p className="text-[12px] text-[#9BA5CC]">Analyzing intent, power position, and best response strategy</p>
        </div>
      )}

    </div>
  )
}