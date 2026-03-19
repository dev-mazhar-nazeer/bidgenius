'use client'

import { useState } from 'react'

interface ScannerInputProps {
  onScan: (data: {
    searchUrl?: string
    manualJobs?: { title: string; description: string; budget: string }[]
    freelancerProfile: string
  }) => void
  isLoading: boolean
}

const PROFILE_PRESETS = [
  { label: 'Web Developer',    value: 'Full stack web developer, expert in React, Next.js, Node.js, TypeScript, PostgreSQL. 3+ years experience building SaaS products.' },
  { label: 'UI/UX Designer',   value: 'UI/UX designer specializing in Figma, web design, mobile app design, user research. Focus on conversion-optimized designs.' },
  { label: 'Content Writer',   value: 'Content writer and copywriter. Blog posts, landing pages, email sequences, SEO content. B2B SaaS focus.' },
  { label: 'WordPress Dev',    value: 'WordPress developer, custom themes and plugins, WooCommerce, page builders (Elementor, Divi), speed optimization.' },
  { label: 'Mobile Developer', value: 'React Native and Flutter mobile developer. iOS and Android apps, API integration, App Store deployment.' },
]

export default function ScannerInput({ onScan, isLoading }: ScannerInputProps) {
  const [mode, setMode]                     = useState<'url' | 'manual'>('url')
  const [searchUrl, setSearchUrl]           = useState('')
  const [freelancerProfile, setFreelancerProfile] = useState('')
  const [manualText, setManualText]         = useState('')
  const [showProfileTips, setShowProfileTips] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (mode === 'url') {
      onScan({ searchUrl, freelancerProfile })
    } else {
      // Parse manual jobs — split by "---" or numbered
      const jobs = manualText
        .split(/\n---\n|\n\d+\.\s/)
        .filter(j => j.trim().length > 20)
        .slice(0, 10)
        .map((j, i) => ({
          title:       j.split('\n')[0]?.trim() || `Job ${i + 1}`,
          description: j.trim(),
          budget:      j.match(/\$[\d,]+/)?.[0] || 'Not specified',
        }))

      onScan({ manualJobs: jobs, freelancerProfile })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Mode toggle */}
      <div className="flex gap-2 p-1 bg-[#F1F3FC] rounded-xl">
        {[
          { value: 'url',    label: '🔗 Scan URL',      desc: 'Paste Upwork search URL' },
          { value: 'manual', label: '📋 Manual Entry',   desc: 'Paste job descriptions' },
        ].map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => setMode(m.value as 'url' | 'manual')}
            className={`
              flex-1 py-2.5 px-3 rounded-lg text-[13px] font-semibold transition-all
              ${mode === m.value
                ? 'bg-white text-[#1B3FE8] shadow-sm'
                : 'text-[#9BA5CC] hover:text-[#5A6490]'
              }
            `}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* URL Mode */}
      {mode === 'url' && (
        <div className="flex flex-col gap-2">
          <label className="text-[13.5px] font-semibold text-[#0A0F2E]">
            Upwork search URL
          </label>
          <div className="flex items-center gap-2 px-3.5 h-[42px] bg-white border border-[#E4E8F8] rounded-xl focus-within:border-[#1B3FE8] focus-within:ring-[3px] focus-within:ring-[#1B3FE8]/10 transition-all">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <input
              type="url"
              value={searchUrl}
              onChange={(e) => setSearchUrl(e.target.value)}
              placeholder="https://www.upwork.com/nx/search/jobs?q=react+developer"
              className="flex-1 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent"
              required={mode === 'url'}
            />
          </div>
          <div className="flex items-start gap-2 p-3 bg-[#EEF2FF] rounded-lg">
            <span className="text-[13px] mt-0.5">💡</span>
            <div className="text-[11.5px] text-[#5A6490] leading-relaxed">
              <strong className="text-[#1B3FE8]">How to get URL:</strong> Upwork pe search karo → filters lagao → address bar se URL copy karo
            </div>
          </div>
        </div>
      )}

      {/* Manual Mode */}
      {mode === 'manual' && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-[13.5px] font-semibold text-[#0A0F2E]">
              Paste job descriptions
            </label>
            <span className="text-[11px] text-[#9BA5CC]">Max 10 jobs</span>
          </div>
          <div className={`border rounded-xl transition-all ${manualText ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08' : 'border-[#E4E8F8]'}`}>
            <textarea
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder={`Paste job descriptions here. Separate multiple jobs with ---

Example:
React Developer for E-commerce Site
Budget: $500-1000
We need a React developer to build a product listing page...

---

WordPress Developer Needed
Budget: $200
Looking for someone to fix our WooCommerce checkout...`}
              rows={10}
              required={mode === 'manual'}
              className="w-full px-4 py-3.5 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent resize-none leading-relaxed rounded-t-xl"
            />
            <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
              <span className="text-[11px] text-[#9BA5CC]">
                Separate jobs with --- on its own line
              </span>
              {manualText && (
                <button type="button" onClick={() => setManualText('')}
                  className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444]">
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Freelancer Profile */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="text-[13.5px] font-semibold text-[#0A0F2E]">
            Your profile
            <span className="text-[11px] text-[#9BA5CC] font-normal ml-1.5">for accurate scoring</span>
          </label>
          <button
            type="button"
            onClick={() => setShowProfileTips(!showProfileTips)}
            className="text-[12px] font-semibold text-[#1B3FE8] hover:underline"
          >
            {showProfileTips ? '▲ Hide presets' : '▼ Quick presets'}
          </button>
        </div>

        {showProfileTips && (
          <div className="flex flex-wrap gap-2 mb-1">
            {PROFILE_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => { setFreelancerProfile(p.value); setShowProfileTips(false) }}
                className={`
                  px-3 py-1.5 rounded-lg border text-[12px] font-medium transition-all
                  ${freelancerProfile === p.value
                    ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                    : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8]'
                  }
                `}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <textarea
          value={freelancerProfile}
          onChange={(e) => setFreelancerProfile(e.target.value)}
          placeholder="e.g. Full stack developer, 4 years experience in React and Node.js. Worked with SaaS startups. Strong in TypeScript and PostgreSQL..."
          rows={3}
          className="w-full px-4 py-3 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-white border border-[#E4E8F8] rounded-xl resize-none leading-relaxed focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || (mode === 'url' ? !searchUrl : !manualText)}
        className={`
          w-full h-[52px] rounded-xl text-[15px] font-semibold
          flex items-center justify-center gap-2.5
          transition-all duration-200 border-none cursor-pointer
          disabled:cursor-not-allowed
          ${(mode === 'url' ? searchUrl : manualText) && !isLoading
            ? 'bg-[#1B3FE8] text-white shadow-[0_4px_20px_rgba(27,63,232,0.3)] hover:shadow-[0_6px_24px_rgba(27,63,232,0.4)] hover:-translate-y-0.5'
            : 'bg-[#E4E8F8] text-[#9BA5CC]'
          }
        `}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Scanning {mode === 'url' ? 'jobs...' : 'descriptions...'}
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            Scan & Score Jobs
          </>
        )}
      </button>
    </form>
  )
}