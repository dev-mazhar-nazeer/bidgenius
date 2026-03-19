'use client'

import { useState } from 'react'
import type { ClientAnalysis, ServiceType } from '@/types'

const SERVICE_TYPES: { value: ServiceType; label: string; emoji: string }[] = [
  { value: 'web-dev',    label: 'Web Dev',   emoji: '💻' },
  { value: 'mobile-dev', label: 'Mobile',    emoji: '📱' },
  { value: 'design',     label: 'UI/UX',     emoji: '🎨' },
  { value: 'writing',    label: 'Writing',   emoji: '✍️' },
  { value: 'marketing',  label: 'Marketing', emoji: '📣' },
  { value: 'other',      label: 'Other',     emoji: '⚡' },
]

type TargetType = 'freelance' | 'direct_client' | 'agency'

const TARGET_TYPES: { value: TargetType; label: string; emoji: string; desc: string }[] = [
  { value: 'freelance',    label: 'Freelance Platform', emoji: '🌐', desc: 'Upwork, Fiverr, etc.' },
  { value: 'direct_client', label: 'Direct Client',    emoji: '🏢', desc: 'Business or startup' },
  { value: 'agency',       label: 'Agency',            emoji: '🏦', desc: 'Agency or enterprise' },
]

const PLATFORM_GROUPS = [
  {
    label: 'Major Platforms',
    platforms: [
      { value: 'upwork',        label: 'Upwork',          chars: 5000 },
      { value: 'freelancer',    label: 'Freelancer.com',  chars: 1500 },
      { value: 'fiverr',        label: 'Fiverr',          chars: 2500 },
      { value: 'guru',          label: 'Guru',            chars: 4000 },
      { value: 'toptal',        label: 'Toptal',          chars: 3000 },
      { value: 'peopleperhour', label: 'PeoplePerHour',   chars: 1000 },
    ],
  },
  {
    label: 'Mid-Size',
    platforms: [
      { value: 'workana',    label: 'Workana',       chars: 3000 },
      { value: 'truelancer', label: 'Truelancer',    chars: 2000 },
      { value: 'contra',     label: 'Contra',        chars: 3000 },
      { value: 'hubstaff',   label: 'Hubstaff',      chars: 1500 },
      { value: 'angellist',  label: 'AngelList',     chars: 3000 },
    ],
  },
  {
    label: 'Tech & Design',
    platforms: [
      { value: 'arcdev',     label: 'Arc.dev',    chars: 2000 },
      { value: 'lemon',      label: 'Lemon.io',   chars: 2000 },
      { value: '99designs',  label: '99Designs',  chars: 1500 },
      { value: 'legiit',     label: 'Legiit',     chars: 1500 },
    ],
  },
]

interface ProposalFormProps {
  onGenerate: (data: {
    brief: string
    serviceType: ServiceType
    clientAnalysis: ClientAnalysis | null
    clientUrl: string
    platform: string
    targetType: TargetType
      clientEmail: string  

  }) => void
  isGenerating: boolean
   initialBrief? : string
}

export default function ProposalForm({ onGenerate, isGenerating,   initialBrief }: ProposalFormProps) {
const [brief, setBrief] = useState(initialBrief ?? '')
  const [serviceType, setServiceType]   = useState<ServiceType>('web-dev')
  const [clientUrl, setClientUrl]       = useState('')
  const [isScraping, setIsScraping]     = useState(false)
  const [clientAnalysis, setClientAnalysis] = useState<ClientAnalysis | null>(null)
  const [scrapeError, setScrapeError]   = useState('')
  const [targetType, setTargetType]     = useState<TargetType>('freelance')
  const [platform, setPlatform]         = useState('upwork')
  const [showAllPlatforms, setShowAllPlatforms] = useState(false)
  const [clientEmail, setClientEmail] = useState('')



  const selectedPlatform = PLATFORM_GROUPS
    .flatMap(g => g.platforms)
    .find(p => p.value === platform)

  const charLimit = targetType === 'freelance' ? (selectedPlatform?.chars ?? 5000) : null
  const isGoodLength = brief.length >= 200
  const wordCount = brief.trim() ? brief.trim().split(/\s+/).length : 0

  async function handleScrape() {
    if (!clientUrl) return
    setIsScraping(true)
    setScrapeError('')
    setClientAnalysis(null)
    try {
      const res = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clientUrl }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Scraping failed')
      setClientAnalysis(data.analysis)
    } catch (err) {
      setScrapeError(err instanceof Error ? err.message : 'Failed to analyze URL')
    } finally {
      setIsScraping(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!brief.trim()) return
    onGenerate({ brief, serviceType, clientAnalysis, clientUrl, platform, targetType, clientEmail  })
  }

  return (
    <form onSubmit={handleSubmit}>

      {/* Step 1 — Target Type */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">1</span>
          </div>
          <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Who are you pitching to?</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {TARGET_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTargetType(t.value)}
              className={`
                flex flex-col items-center gap-1 px-3 py-3 rounded-xl border text-center
                transition-all duration-150 cursor-pointer
                ${targetType === t.value
                  ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white shadow-[0_4px_12px_rgba(27,63,232,0.25)]'
                  : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:bg-[#EEF2FF]'
                }
              `}
            >
              <span className="text-[18px]">{t.emoji}</span>
              <span className="text-[12.5px] font-semibold leading-tight">{t.label}</span>
              <span className={`text-[10.5px] leading-tight ${targetType === t.value ? 'text-white/70' : 'text-[#9BA5CC]'}`}>
                {t.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2 — Platform (only for freelance) */}
      {targetType === 'freelance' && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
                <span className="text-white text-[10px] font-bold">2</span>
              </div>
              <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Select platform</p>
            </div>
            {selectedPlatform && (
              <span className="text-[11px] font-semibold text-[#1B3FE8] bg-[#EEF2FF] px-2.5 py-1 rounded-full">
                Limit: {selectedPlatform.chars.toLocaleString()} chars
              </span>
            )}
          </div>

          {/* Quick select — top 4 */}
          <div className="grid grid-cols-4 gap-2 mb-2">
            {['upwork', 'fiverr', 'freelancer', 'peopleperhour'].map((p) => {
              const info = PLATFORM_GROUPS.flatMap(g => g.platforms).find(x => x.value === p)!
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`
                    px-2 py-2 rounded-lg border text-[12px] font-medium transition-all
                    ${platform === p
                      ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                      : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8]'
                    }
                  `}
                >
                  {info.label}
                </button>
              )
            })}
          </div>

          {/* More platforms toggle */}
          <button
            type="button"
            onClick={() => setShowAllPlatforms(!showAllPlatforms)}
            className="text-[12px] font-semibold text-[#1B3FE8] flex items-center gap-1 hover:underline"
          >
            {showAllPlatforms ? '▲ Hide platforms' : '▼ More platforms'}
          </button>

          {showAllPlatforms && (
            <div className="mt-3 flex flex-col gap-3">
              {PLATFORM_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#9BA5CC] mb-1.5">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.platforms.map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() => { setPlatform(p.value); setShowAllPlatforms(false) }}
                        className={`
                          px-2.5 py-1.5 rounded-lg border text-[12px] font-medium transition-all
                          ${platform === p.value
                            ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                            : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8]'
                          }
                        `}
                      >
                        {p.label}
                        <span className={`ml-1 text-[10px] ${platform === p.value ? 'text-white/60' : 'text-[#9BA5CC]'}`}>
                          {p.chars >= 4000 ? '●●●' : p.chars >= 2000 ? '●●' : '●'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 3 — Service Type */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">{targetType === 'freelance' ? '3' : '2'}</span>
          </div>
          <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Service type</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {SERVICE_TYPES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setServiceType(s.value)}
              className={`
                flex items-center gap-2 px-3 py-2.5 rounded-xl border text-[12.5px] font-medium
                transition-all duration-150 cursor-pointer
                ${serviceType === s.value
                  ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white shadow-[0_4px_12px_rgba(27,63,232,0.2)]'
                  : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:bg-[#EEF2FF]'
                }
              `}
            >
              <span className="text-[14px]">{s.emoji}</span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step 4 — Client URL */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">{targetType === 'freelance' ? '4' : '3'}</span>
          </div>
          <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Client website</p>
          <span className="text-[11px] text-[#9BA5CC]">optional — 3x better results</span>
        </div>

        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 px-3.5 h-[42px] bg-white border border-[#E4E8F8] rounded-xl focus-within:border-[#1B3FE8] focus-within:ring-[3px] focus-within:ring-[#1B3FE8]/10 transition-all">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <input
              type="url"
              value={clientUrl}
              onChange={(e) => { setClientUrl(e.target.value); setClientAnalysis(null); setScrapeError('') }}
              placeholder="https://client-website.com"
              className="flex-1 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent"
            />
            {clientUrl && (
              <button type="button" onClick={() => { setClientUrl(''); setClientAnalysis(null) }}
                className="text-[#9BA5CC] hover:text-[#EF4444] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleScrape}
            disabled={!clientUrl || isScraping}
            className="btn-primary h-[42px] px-4 text-[13px] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isScraping
              ? <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            }
            {isScraping ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {scrapeError && (
          <div className="flex items-center gap-2 mt-2 px-3 py-2 bg-red-50 border border-red-100 rounded-lg">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <p className="text-[12px] text-red-500">{scrapeError}</p>
          </div>
        )}

        {clientAnalysis && (
          <div className="flex items-center gap-2.5 mt-2 px-3.5 py-2.5 bg-[#E6FBF7] border border-[#00D4AA]/20 rounded-xl">
            <div className="w-6 h-6 rounded-full bg-[#00D4AA] flex items-center justify-center shrink-0">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#0A0F2E] truncate">{clientAnalysis.business_name || 'Website analyzed'}</p>
              <p className="text-[11.5px] text-[#5A6490]">{clientAnalysis.industry} · {clientAnalysis.pain_points?.length || 0} pain points found</p>
            </div>
            <span className="text-[11px] font-semibold text-[#00D4AA] shrink-0">+3x boost</span>
          </div>
        )}
      </div>

      {/* Step 5 — Brief */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
              <span className="text-white text-[10px] font-bold">{targetType === 'freelance' ? '5' : '4'}</span>
            </div>
            <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Project brief</p>
            <span className="text-[#EF4444]">*</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-medium ${isGoodLength ? 'text-[#00C07A]' : 'text-[#9BA5CC]'}`}>
              {brief.length} chars
            </span>
            {charLimit && (
              <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${brief.length > charLimit * 0.9 ? 'bg-red-50 text-red-500' : 'bg-[#F1F3FC] text-[#9BA5CC]'}`}>
                {charLimit.toLocaleString()} limit
              </span>
            )}
          </div>
        </div>

        {/* Char limit progress bar */}
        {charLimit && brief.length > 0 && (
          <div className="h-1 bg-[#F1F3FC] rounded-full mb-3 overflow-hidden">
            <div
              className={`h-1 rounded-full transition-all ${brief.length > charLimit * 0.9 ? 'bg-[#EF4444]' : brief.length > charLimit * 0.7 ? 'bg-[#F59E0B]' : 'bg-[#1B3FE8]'}`}
              style={{ width: `${Math.min(100, (brief.length / charLimit) * 100)}%` }}
            />
          </div>
        )}

        <div className={`border rounded-xl transition-all duration-150 ${brief.length > 0 ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08' : 'border-[#E4E8F8]'}`}>
          <textarea
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder={
              targetType === 'direct_client'
                ? "Describe the client's business, what they need, and their goals...\n\nThe more context you provide, the more consultative and detailed the proposal will be."
                : targetType === 'agency'
                ? "Describe the project scope, technical requirements, and expected deliverables...\n\nAgency proposals need detailed specs — include as much as possible."
                : "Paste the client's Upwork/Fiverr job description here...\n\nThe more detail you provide, the more personalized your proposal will be."
            }
            rows={7}
            required
            className="w-full px-4 py-3.5 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent resize-none leading-relaxed rounded-xl"
          />
          <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#9BA5CC]">{wordCount} words</span>
              <span className="text-[#E4E8F8]">·</span>
              <span className={`text-[11px] font-medium ${isGoodLength ? 'text-[#00C07A]' : 'text-[#9BA5CC]'}`}>
                {isGoodLength ? '✓ Good length' : `${Math.max(0, 200 - brief.length)} more chars recommended`}
              </span>
            </div>
            {brief.length > 0 && (
              <button type="button" onClick={() => setBrief('')}
                className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444] transition-colors">
                Clear
              </button>
            )}
          </div>
        </div>

        {brief.length === 0 && (
          <div className="flex items-start gap-2 mt-2.5 px-3 py-2 bg-[#EEF2FF] rounded-lg">
            <span className="text-[13px] mt-px">💡</span>
            <p className="text-[11.5px] text-[#5A6490] leading-relaxed">
              <strong className="text-[#1B3FE8]">Tip:</strong>{' '}
              {targetType === 'direct_client'
                ? 'Include their business goals, current challenges, and target audience for best results'
                : targetType === 'agency'
                ? 'Include technical stack, team size expectations, and project timeline for a comprehensive agency proposal'
                : 'Copy the full job description from the platform for the most personalized proposal'
              }
            </p>
          </div>
        )}
      </div>
      {/* Client Email — follow-up scheduling ke liye */}

<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <div className="w-5 h-5 rounded-full bg-[#1B3FE8] flex items-center justify-center shrink-0">
      <span className="text-white text-[10px] font-bold">{targetType === 'freelance' ? '5' : '4'}</span>
    </div>
    <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Client email</p>
    <span className="text-[11px] text-[#9BA5CC]">for auto follow-ups</span>
  </div>

  <div className="flex items-center gap-2 px-3.5 h-[42px] bg-white border border-[#E4E8F8] rounded-xl focus-within:border-[#1B3FE8] focus-within:ring-[3px] focus-within:ring-[#1B3FE8]/10 transition-all">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
    <input
      type="email"
      value={clientEmail}
      onChange={(e) => setClientEmail(e.target.value)}
      placeholder="client@company.com"
      className="flex-1 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent"
    />
  </div>

  {clientEmail && (
    <div className="flex items-center gap-2 mt-2 px-3 py-2 bg-[#EEF2FF] rounded-lg">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
      <p className="text-[11.5px] text-[#1B3FE8] font-medium">
        3 follow-up emails will auto-send on Day 2, 5, and 10 after saving
      </p>
    </div>
  )}
</div>

      {/* Generate Button */}
      <button
        type="submit"
        disabled={!brief.trim() || isGenerating}
        className={`
          w-full h-[52px] rounded-xl text-[15px] font-semibold
          flex items-center justify-center gap-2.5
          transition-all duration-200 border-none cursor-pointer
          disabled:cursor-not-allowed
          ${brief.trim() && !isGenerating
            ? 'bg-[#1B3FE8] text-white shadow-[0_4px_20px_rgba(27,63,232,0.3)] hover:shadow-[0_6px_24px_rgba(27,63,232,0.4)] hover:-translate-y-0.5'
            : 'bg-[#E4E8F8] text-[#9BA5CC]'
          }
        `}
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Generating your proposal...
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            {targetType === 'direct_client' ? 'Generate Client Proposal' :
             targetType === 'agency'        ? 'Generate Agency Proposal' :
             'Generate Winning Proposal'}
          </>
        )}
      </button>

      <p className="text-center text-[11.5px] text-[#9BA5CC] mt-3">
        {targetType === 'freelance'
          ? `⚡ Optimized for ${selectedPlatform?.label ?? 'platform'} · ${(selectedPlatform?.chars ?? 5000).toLocaleString()} char limit`
          : targetType === 'direct_client'
          ? '📋 Detailed consultative proposal · 500-700 words'
          : '🏦 Comprehensive agency proposal · 600-800 words'
        }
      </p>
    </form>
  )
}