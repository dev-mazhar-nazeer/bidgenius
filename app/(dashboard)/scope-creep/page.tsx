'use client'

import { useState } from 'react'
import ScopeCreepInput  from '@/components/scope-creep/ScopeCreepInput'
import ScopeCreepResult from '@/components/scope-creep/ScopeCreepResult'

interface ScopeCreepData {
  isCreep: boolean
  severity: 'high' | 'medium' | 'low' | 'none'
  creepType: string
  estimatedHours: string | null
  summary: string
  warning?: string
  responses: { tone: string; message: string }[]
  changeOrder: {
    title: string
    newScope: string
    estimatedHours: string
    suggestedPrice: string
    deliverables: string[]
    notes?: string
  }
}

const STATS = [
  { value: '15-30%', label: 'Revenue lost to scope creep', color: '#EF4444', bg: '#FEE2E2' },
  { value: '3×',     label: 'More common on fixed-price',  color: '#F59E0B', bg: '#FEF3C7' },
  { value: '68%',    label: 'Freelancers never charge',    color: '#1B3FE8', bg: '#EEF2FF' },
]

export default function ScopeCreepPage() {
  const [result,    setResult]    = useState<ScopeCreepData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error,     setError]     = useState('')

  async function handleCheck(message: string, context: string) {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/scope-creep', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ clientMessage: message, projectContext: context }),
      })

      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Check failed')
      setResult(json)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-[1000px]">

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#EF4444] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Scope Creep Interceptor
          </h2>
        </div>
        <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
          Paste any client message — AI detects scope creep and writes the response for you
        </p>
      </div>

      {/* Stats — only before first check */}
      {!result && !isLoading && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 p-4 rounded-xl border border-[#E4E8F8] bg-white"
            >
              <p
                className="font-[--font-poppins] text-[26px] font-bold leading-none"
                style={{ color: s.color }}
              >
                {s.value}
              </p>
              <p className="text-[12px] text-[#9BA5CC] leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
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

      {/* 2-col when results, centered single col otherwise */}
      <div className={`grid gap-6 ${result ? 'grid-cols-1 lg:grid-cols-[420px_1fr]' : 'grid-cols-1 max-w-[600px]'}`}>

        {/* Input */}
        <div className="card p-5">
          <ScopeCreepInput onCheck={handleCheck} isLoading={isLoading} />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="card p-10 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FEE2E2] flex items-center justify-center">
              <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="#EF4444" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="text-[15px] font-semibold text-[#0A0F2E]">Reading between the lines...</p>
              <p className="text-[12.5px] text-[#9BA5CC] mt-1">Detecting scope, estimating impact, drafting responses</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isLoading && (
          <ScopeCreepResult data={result} />
        )}
      </div>

    </div>
  )
}