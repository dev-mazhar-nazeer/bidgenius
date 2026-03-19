'use client'

import { useState } from 'react'
import { useCompletion } from '@ai-sdk/react'
import MessageInput from '@/components/coach/MessageInput'
import CoachResponse from '@/components/coach/CoachResponse'

const TIPS = [
  { icon: '🎯', text: 'Paste verbatim — exact words matter for accurate analysis' },
  { icon: '💡', text: 'Add context for situation-specific advice' },
  { icon: '⚡', text: 'Use ready-to-send options directly — no editing needed' },
]

export default function CoachPage() {
  const [hasAnalyzed, setHasAnalyzed] = useState(false)

  const { completion, isLoading, complete } = useCompletion({
    api: '/api/coach',
    streamProtocol: 'text',
  })

  async function handleAnalyze(message: string, context: string) {
    setHasAnalyzed(true)
    await complete('', {
      body: { clientMessage: message, context },
    })
  }

  return (
    <div style={{ maxWidth: '100%' }}>

      {/* ── Page header ── */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#1B3FE8] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Message Coach
          </h2>
        </div>
        <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
          Paste any client message — get instant strategy + ready-to-send replies
        </p>
      </div>

      {/* ── Tips row — only before first analysis ── */}
      {!hasAnalyzed && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {TIPS.map((tip, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3.5 bg-white border border-[#E4E8F8] rounded-xl">
              <span className="text-[16px] shrink-0 mt-0.5">{tip.icon}</span>
              <p className="text-[12px] text-[#5A6490] leading-relaxed">{tip.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Main 2-column layout ── */}
      {/*
          KEY FIX:
          - Before analysis: single centered column (max 560px)
          - After analysis: grid-cols-2 with EQUAL columns
          - Both columns use flex flex-col so they stretch to same height
          - items-start so cards don't artificially stretch
      */}
      <div className={
        hasAnalyzed
          ? 'grid grid-cols-2 gap-6 items-start'
          : 'grid grid-cols-1 max-w-[560px]'
      }>

        {/* ── LEFT — Input form ── */}
        <div className="card p-5 min-w-0">
          <MessageInput
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </div>

        {/* ── RIGHT — AI Response ── */}
        {hasAnalyzed && (
          <div className="min-w-0">
            <CoachResponse
              response={completion}
              isStreaming={isLoading}
            />
          </div>
        )}
      </div>

      {/* ── Responsive: stack on mobile ── */}
      <style>{`
        @media (max-width: 900px) {
          .grid-cols-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}