'use client'

import { useState } from 'react'
import ScannerInput from '@/components/scanner/ScannerInput'
import JobsList from '@/components/scanner/JobsList'

interface ScanResult {
  jobs: []
  topPick: string
  summary: string
  total: number
}

const HOW_IT_WORKS = [
  { icon: '🔗', title: 'Paste URL or jobs',  desc: 'Paste an Upwork search URL or job descriptions manually' },
  { icon: '🤖', title: 'AI scores each job', desc: 'Fit score, win probability, red flags — all analyzed'    },
  { icon: '🎯', title: 'Bid on best ones',   desc: 'Write proposals for top picks directly from results'     },
]

export default function ScannerPage() {
  const [result, setResult]             = useState<ScanResult | null>(null)
  const [isLoading, setIsLoading]       = useState(false)
  const [error, setError]               = useState('')
  const [showFallback, setShowFallback] = useState(false)
  const [hasScanned, setHasScanned]     = useState(false)

  async function handleScan(data: {
    searchUrl?: string
    manualJobs?: { title: string; description: string; budget: string }[]
    freelancerProfile: string
  }) {
    setIsLoading(true)
    setError('')
    setResult(null)
    setHasScanned(true)

    try {
      const res = await fetch('/api/scanner', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(data),
      })

      const json = await res.json()

      if (res.status === 422 && json.fallback) {
        setShowFallback(true)
        setIsLoading(false)
        return
      }

      if (!res.ok) throw new Error(json.error || 'Scan failed')

      setResult(json)
      setShowFallback(false)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '100%' }}>

      {/* ── Header ── */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#1B3FE8] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Job Scanner
          </h2>
        </div>
        <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
          Scan Upwork jobs — AI scores each one so you bid only on winning opportunities
        </p>
      </div>

      {/* ── How it works — only before first scan ── */}
      {!hasScanned && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {HOW_IT_WORKS.map((h, i) => (
            <div key={i} className="flex flex-col gap-2 p-4 bg-white border border-[#E4E8F8] rounded-xl">
              <span className="text-[22px]">{h.icon}</span>
              <p className="text-[13px] font-semibold text-[#0A0F2E]">{h.title}</p>
              <p className="text-[12px] text-[#9BA5CC] leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      )}

      {/* ── Fallback notice ── */}
      {showFallback && (
        <div className="flex items-start gap-3 p-4 mb-5 bg-[#FEF3C7] border border-[#F59E0B]/30 rounded-xl">
          <span className="text-[18px] shrink-0">⚠️</span>
          <div>
            <p className="text-[13.5px] font-semibold text-[#92400e]">
              Upwork blocked the URL scan
            </p>
            <p className="text-[12.5px] text-[#92400e]/80 mt-0.5 leading-relaxed">
              Upwork has bot protection. Switch to <strong>Manual Entry</strong> mode — copy-paste
              job descriptions from Upwork and scan them.
            </p>
          </div>
        </div>
      )}

      {/* ── Error ── */}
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

      {/* ── Main layout ──
           Before scan: single centered column (max 560px)
           After scan:  grid-cols-2 equal 50/50             */}
      <div className={
        hasScanned
          ? 'grid grid-cols-2 gap-6 items-start'
          : 'grid grid-cols-1 max-w-[560px]'
      }>

        {/* Left — input form */}
        <div className="card p-5 min-w-0">
          <ScannerInput onScan={handleScan} isLoading={isLoading} />
        </div>

        {/* Right — results */}
        {hasScanned && (
          <div className="min-w-0">
            {isLoading ? (
              <div className="card p-10 flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center">
                  <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
                    fill="none" stroke="#1B3FE8" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-[15px] font-semibold text-[#0A0F2E]">Analyzing jobs...</p>
                  <p className="text-[12.5px] text-[#9BA5CC] mt-1">
                    Scoring fit, checking red flags, ranking opportunities
                  </p>
                </div>
              </div>
            ) : result ? (
              <JobsList result={result} />
            ) : null}
          </div>
        )}
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 900px) {
          .grid-cols-2 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}