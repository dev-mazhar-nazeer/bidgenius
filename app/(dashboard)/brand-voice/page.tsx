'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface BrandVoice {
  id: string
  voice_summary: string
  sample_proposals: string[]
  updated_at: string
}

const TONE_PRESETS = [
  { label: 'Professional',   desc: 'Formal, confident, corporate'       },
  { label: 'Conversational', desc: 'Friendly, approachable, human'       },
  { label: 'Assertive',      desc: 'Direct, bold, results-focused'       },
  { label: 'Consultative',   desc: 'Expert, advisory, problem-solver'    },
]

export default function BrandVoicePage() {
  const [samples, setSamples]           = useState<string[]>(['', '', ''])
  const [isAnalyzing, setIsAnalyzing]   = useState(false)
  const [isSaved, setIsSaved]           = useState(false)
  const [voiceSummary, setVoiceSummary] = useState('')
  const [selectedTone, setSelectedTone] = useState('')
  const [customInstructions, setCustomInstructions] = useState('')
  const [existing, setExisting]         = useState<BrandVoice | null>(null)
  const [loading, setLoading]           = useState(true)
  const [hasAnalyzed, setHasAnalyzed]   = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/brand-voice')
        if (res.ok) {
          const data = await res.json()
          if (data.brandVoice) {
            setExisting(data.brandVoice)
            setVoiceSummary(data.brandVoice.voice_summary ?? '')
            const s = data.brandVoice.sample_proposals ?? []
            setSamples([s[0] ?? '', s[1] ?? '', s[2] ?? ''])
            setHasAnalyzed(true)
          }
        }
      } catch {}
      setLoading(false)
    }
    load()
  }, [])

  function updateSample(i: number, val: string) {
    setSamples(prev => prev.map((s, idx) => idx === i ? val : s))
  }

  async function handleAnalyze() {
    const filled = samples.filter(s => s.trim().length > 50)
    if (filled.length === 0) return
    setIsAnalyzing(true)
    try {
      const res = await fetch('/api/brand-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ samples: filled, tone: selectedTone, customInstructions }),
      })
      const data = await res.json()
      setVoiceSummary(data.voiceSummary ?? '')
      setIsSaved(true)
      setHasAnalyzed(true)
      setTimeout(() => setIsSaved(false), 3000)
    } catch (err) {
      console.error(err)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const filledCount = samples.filter(s => s.trim().length > 50).length

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
          fill="none" stroke="#1B3FE8" strokeWidth="2">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '100%' }}>

      {/* ── Header ── */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#1B3FE8] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
          </div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Brand Voice
          </h2>
          {existing && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E6FAF2] text-[#00C07A]">
              ✓ Trained
            </span>
          )}
        </div>
        <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
          Train AI to write proposals in your unique voice and style
        </p>
      </div>

      {/* ── How it works tip — only before first train ── */}
      {!hasAnalyzed && (
        <div className="flex gap-4 p-4 bg-[#EEF2FF] border border-[#1B3FE8]/20 rounded-xl mb-6">
          <span className="text-[20px] shrink-0">💡</span>
          <div>
            <p className="text-[13px] font-semibold text-[#1B3FE8] mb-1">How Brand Voice Works</p>
            <p className="text-[12.5px] text-[#5A6490] leading-relaxed">
              Paste 1–3 of your best winning proposals below. AI will analyze your writing style,
              tone, and patterns — then use them in every future proposal you generate.
            </p>
          </div>
        </div>
      )}

      {/* ── Main 2-column layout ──
           Before train: single centered column
           After train:  grid-cols-2 equal columns            */}
      <div className={
        hasAnalyzed
          ? 'grid grid-cols-2 gap-6 items-start'
          : 'grid grid-cols-1 max-w-[640px]'
      }>

        {/* ── LEFT — Sample inputs ── */}
        <div className="flex flex-col gap-5 min-w-0">

          {[0, 1, 2].map((i) => (
            <div key={i} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold
                    ${samples[i].trim().length > 50
                      ? 'bg-[#E6FAF2] text-[#00C07A]'
                      : 'bg-[#F1F3FC] text-[#9BA5CC]'
                    }`}>
                    {samples[i].trim().length > 50 ? '✓' : i + 1}
                  </div>
                  <p className="text-[13.5px] font-semibold text-[#0A0F2E]">
                    Sample Proposal {i + 1}
                    {i === 0 && <span className="text-[#EF4444] ml-0.5">*</span>}
                    {i > 0 && <span className="text-[11px] font-normal text-[#9BA5CC] ml-1.5">Optional</span>}
                  </p>
                </div>
                <span className="text-[11px] text-[#9BA5CC]">{samples[i].length} chars</span>
              </div>
              <div className={`border rounded-xl transition-all
                ${samples[i].trim().length > 50
                  ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08'
                  : 'border-[#E4E8F8]'
                }`}>
                <textarea
                  value={samples[i]}
                  onChange={(e) => updateSample(i, e.target.value)}
                  placeholder={`Paste your ${i === 0 ? 'best winning' : 'another'} proposal here (minimum 50 characters)...`}
                  rows={6}
                  className="w-full px-4 py-3.5 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
                    outline-none bg-transparent resize-none leading-relaxed rounded-t-xl"
                />
                <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8]
                  bg-[#F8F9FF] rounded-b-xl">
                  <span className="text-[11px] text-[#9BA5CC]">
                    {samples[i].trim().length < 50
                      ? `${50 - samples[i].trim().length} more characters needed`
                      : '✓ Long enough to analyze'
                    }
                  </span>
                  {samples[i] && (
                    <button type="button" onClick={() => updateSample(i, '')}
                      className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444] transition-colors">
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={filledCount === 0 || isAnalyzing}
            className={`
              w-full h-[52px] rounded-xl text-[15px] font-semibold
              flex items-center justify-center gap-2.5
              transition-all duration-200 border-none cursor-pointer
              disabled:cursor-not-allowed
              ${filledCount > 0 && !isAnalyzing
                ? 'bg-[#1B3FE8] text-white shadow-[0_4px_20px_rgba(27,63,232,0.3)] hover:shadow-[0_6px_24px_rgba(27,63,232,0.4)] hover:-translate-y-0.5'
                : 'bg-[#E4E8F8] text-[#9BA5CC]'
              }
            `}
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Analyzing your writing style...
              </>
            ) : isSaved ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Brand Voice Saved!
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                {existing ? 'Retrain Brand Voice' : 'Analyze & Train Brand Voice'}
                {filledCount > 0 && (
                  <span className="text-[13px] opacity-70">
                    ({filledCount} sample{filledCount > 1 ? 's' : ''})
                  </span>
                )}
              </>
            )}
          </button>
        </div>

        {/* ── RIGHT — Settings + Result ── */}
        <div className="flex flex-col gap-4 min-w-0">

          {/* Tone Preset */}
          <div className="card p-5">
            <p className="text-[13px] font-bold text-[#0A0F2E] mb-3">Tone Preference</p>
            <div className="grid grid-cols-2 gap-2">
              {TONE_PRESETS.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setSelectedTone(selectedTone === t.label ? '' : t.label)}
                  className={`
                    p-3 rounded-xl border text-left transition-all
                    ${selectedTone === t.label
                      ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                      : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:bg-[#EEF2FF]'
                    }
                  `}
                >
                  <p className={`text-[12px] font-bold mb-0.5 ${selectedTone === t.label ? 'text-white' : 'text-[#0A0F2E]'}`}>
                    {t.label}
                  </p>
                  <p className={`text-[10.5px] leading-tight ${selectedTone === t.label ? 'text-white/70' : 'text-[#9BA5CC]'}`}>
                    {t.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Instructions */}
          <div className="card p-5">
            <p className="text-[13px] font-bold text-[#0A0F2E] mb-1.5">Custom Instructions</p>
            <p className="text-[11.5px] text-[#9BA5CC] mb-3">Any specific rules for your proposals?</p>
            <textarea
              value={customInstructions}
              onChange={(e) => setCustomInstructions(e.target.value)}
              placeholder="e.g. Always mention ROI in first paragraph. Never use buzzwords. Keep under 300 words..."
              rows={4}
              className="w-full px-3.5 py-3 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
                outline-none bg-[#F8F9FF] border border-[#E4E8F8] rounded-xl resize-none
                focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all"
            />
          </div>

          {/* Voice Summary Result */}
          {voiceSummary && (
            <div className="card p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-[#E6FAF2] flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <p className="text-[13px] font-bold text-[#0A0F2E]">Your Voice Profile</p>
              </div>
              <p className="text-[13px] text-[#5A6490] leading-relaxed">{voiceSummary}</p>
              {existing?.updated_at && (
                <p className="text-[11px] text-[#9BA5CC] mt-3">
                  Last trained: {new Date(existing.updated_at).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric',
                  })}
                </p>
              )}
            </div>
          )}

          {/* Generate CTA */}
          <button onClick={() => router.push('/new-proposal')} className="btn-primary w-full justify-center">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Generate Proposal with This Voice
          </button>
        </div>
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