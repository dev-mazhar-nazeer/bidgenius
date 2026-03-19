'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

// ── Types ──────────────────────────────────────────────────────────────────
interface AlertSettings {
  keywords:       string[]
  platforms:      string[]
  min_budget:     number | null
  max_budget:     number | null
  job_type:       string
  skills:         string[]
  active:         boolean
  last_scanned_at?: string
}

interface MatchedJob {
  id:           string
  title:        string
  platform:     string
  budget:       string
  job_type:     string
  description:  string
  skills:       string[]
  client_info:  string
  posted_at:    string
  proposals:    string
  fit_score:    number
  fit_label:    string
  match_reason: string
  urgency:      string
  url:          string
  matched_at:   string
  status:       string
}

// ── Constants ──────────────────────────────────────────────────────────────
const PLATFORMS = [
  { value: 'upwork',     label: 'Upwork',      icon: '🔷' },
  { value: 'fiverr',     label: 'Fiverr',      icon: '🟢' },
  { value: 'freelancer', label: 'Freelancer',   icon: '🔵' },
  { value: 'toptal',     label: 'Toptal',       icon: '⚫' },
]

const JOB_TYPES = [
  { value: 'any',    label: 'Any type'   },
  { value: 'fixed',  label: 'Fixed price' },
  { value: 'hourly', label: 'Hourly'     },
]

const QUICK_KEYWORDS = [
  'React', 'Next.js', 'Node.js', 'Python', 'WordPress',
  'Shopify', 'UI/UX', 'Mobile App', 'AI/ML', 'TypeScript',
]

const URGENCY_CONFIG = {
  high:   { bg: '#FEE2E2', text: '#EF4444', dot: '#EF4444', label: 'Urgent' },
  medium: { bg: '#FEF3C7', text: '#92400e', dot: '#F59E0B', label: 'Active' },
  low:    { bg: '#F1F3FC', text: '#9BA5CC', dot: '#9BA5CC', label: 'Normal' },
}

const FIT_CONFIG: Record<string, { bg: string; text: string }> = {
  'Perfect Fit': { bg: '#E6FAF2', text: '#00856e' },
  'Good Fit':    { bg: '#EEF2FF', text: '#1B3FE8' },
  'Fair Fit':    { bg: '#FEF3C7', text: '#92400e' },
}

const PLATFORM_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  upwork:     { bg: '#E6FAF2', text: '#00856e', label: 'Upwork'     },
  fiverr:     { bg: '#E6FAF2', text: '#00856e', label: 'Fiverr'     },
  freelancer: { bg: '#EEF2FF', text: '#1B3FE8', label: 'Freelancer' },
  toptal:     { bg: '#F1F3FC', text: '#5A6490', label: 'Toptal'     },
}

// ── Score ring ─────────────────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const r   = 16
  const c   = 2 * Math.PI * r
  const off = c - (score / 100) * c
  const col = score >= 75 ? '#00C07A' : score >= 50 ? '#F59E0B' : '#EF4444'
  return (
    <div className="relative w-10 h-10 shrink-0">
      <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="20" cy="20" r={r} fill="none" stroke="#F1F3FC" strokeWidth="4"/>
        <circle cx="20" cy="20" r={r} fill="none"
          stroke={col} strokeWidth="4"
          strokeDasharray={c} strokeDashoffset={off}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold" style={{ color: col }}>{score}</span>
      </div>
    </div>
  )
}

// ── Job Card ───────────────────────────────────────────────────────────────
function JobCard({ job, onWriteProposal }: { job: MatchedJob; onWriteProposal: (job: MatchedJob) => void }) {
  const [expanded, setExpanded] = useState(false)
  const urg = URGENCY_CONFIG[job.urgency as keyof typeof URGENCY_CONFIG] ?? URGENCY_CONFIG.low
  const fit = FIT_CONFIG[job.fit_label] ?? FIT_CONFIG['Fair Fit']
  const plt = PLATFORM_CONFIG[job.platform] ?? PLATFORM_CONFIG.upwork

  return (
    <div className={`card transition-all duration-200 ${job.urgency === 'high' ? 'ring-1 ring-[#EF4444]/30' : ''}`}>

      {/* Urgency banner */}
      {job.urgency === 'high' && (
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FFF5F5] border-b border-[#FCA5A5]/30 rounded-t-2xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse shrink-0"/>
          <span className="text-[11px] font-bold text-[#EF4444] uppercase tracking-wide">
            New · Posted recently · Act fast
          </span>
        </div>
      )}

      {/* Main content */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <ScoreRing score={job.fit_score} />

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h3 className="text-[13.5px] font-semibold text-[#0A0F2E] leading-snug line-clamp-2 flex-1">
                {job.title}
              </h3>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: fit.bg, color: fit.text }}
              >
                {job.fit_label}
              </span>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span
                className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: plt.bg, color: plt.text }}
              >
                {plt.label}
              </span>
              <span className="text-[12px] font-bold text-[#1B3FE8]">{job.budget}</span>
              <span className="text-[#E4E8F8]">·</span>
              <span className="text-[11px] text-[#9BA5CC]">{job.posted_at}</span>
              <span className="text-[#E4E8F8]">·</span>
              <span className="text-[11px] text-[#9BA5CC]">{job.proposals} bids</span>
            </div>

            {/* Match reason */}
            <div className="flex items-start gap-1.5 mb-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <p className="text-[11.5px] text-[#5A6490] leading-relaxed">{job.match_reason}</p>
            </div>

            {/* Skills */}
            {job.skills?.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {job.skills.slice(0, 4).map((s) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 bg-[#F1F3FC] text-[#5A6490] rounded-full">
                    {s}
                  </span>
                ))}
                {job.skills.length > 4 && (
                  <span className="text-[10px] px-2 py-0.5 bg-[#F1F3FC] text-[#9BA5CC] rounded-full">
                    +{job.skills.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Expanded description */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-[#E4E8F8]">
            <p className="text-[13px] text-[#5A6490] leading-relaxed mb-3">{job.description}</p>
            <div className="flex items-center gap-2 text-[11.5px] text-[#9BA5CC]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span>Client: {job.client_info}</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#E4E8F8]">
          <button
            onClick={() => onWriteProposal(job)}
            className="flex-1 h-8 rounded-lg bg-[#1B3FE8] text-white text-[12px] font-semibold
              flex items-center justify-center gap-1.5 hover:bg-[#1635d0] transition-colors"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Write Proposal
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="h-8 px-3 rounded-lg border border-[#E4E8F8] text-[12px] text-[#5A6490]
              hover:border-[#1B3FE8] hover:text-[#1B3FE8] transition-all"
          >
            {expanded ? 'Less' : 'More'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function JobAlertPage() {
  const router = useRouter()

  // Alert settings state
  const [keywordInput, setKeywordInput] = useState('')
  const [keywords,     setKeywords]     = useState<string[]>([])
  const [platforms,    setPlatforms]    = useState<string[]>(['upwork'])
  const [minBudget,    setMinBudget]    = useState('')
  const [maxBudget,    setMaxBudget]    = useState('')
  const [jobType,      setJobType]      = useState('any')
  const [skillInput,   setSkillInput]   = useState('')
  const [skills,       setSkills]       = useState<string[]>([])
  const [alertActive,  setAlertActive]  = useState(true)
  const [lastScanned,  setLastScanned]  = useState<string | null>(null)

  // UI state
  const [jobs,       setJobs]       = useState<MatchedJob[]>([])
  const [isSaving,   setIsSaving]   = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [isLoading,  setIsLoading]  = useState(true)
  const [saveMsg,    setSaveMsg]    = useState('')
  const [error,      setError]      = useState('')
  const [scanStats,  setScanStats]  = useState<{ total: number; duration: string } | null>(null)

  // Load existing settings
  useEffect(() => {
    async function load() {
      try {
        const res  = await fetch('/api/job-alert')
        const json = await res.json()
        if (json.alert) {
          setKeywords(json.alert.keywords    ?? [])
          setPlatforms(json.alert.platforms  ?? ['upwork'])
          setMinBudget(json.alert.min_budget?.toString() ?? '')
          setMaxBudget(json.alert.max_budget?.toString() ?? '')
          setJobType(json.alert.job_type     ?? 'any')
          setSkills(json.alert.skills        ?? [])
          setAlertActive(json.alert.active   ?? true)
          setLastScanned(json.alert.last_scanned_at ?? null)
        }
        if (json.jobs?.length > 0) setJobs(json.jobs)
      } catch { /* silent */ }
      finally { setIsLoading(false) }
    }
    load()
  }, [])

  // ── Keyword helpers ──────────────────────────────────────────────────
  function addKeyword(kw: string) {
    const trimmed = kw.trim()
    if (trimmed && !keywords.includes(trimmed)) {
      setKeywords(prev => [...prev, trimmed])
    }
    setKeywordInput('')
  }

  function handleKeywordKeyDown(e: React.KeyboardEvent) {
    if ((e.key === 'Enter' || e.key === ',') && keywordInput.trim()) {
      e.preventDefault()
      addKeyword(keywordInput)
    }
  }

  function removeKeyword(kw: string) {
    setKeywords(prev => prev.filter(k => k !== kw))
  }

  function addSkill(sk: string) {
    const trimmed = sk.trim()
    if (trimmed && !skills.includes(trimmed)) setSkills(prev => [...prev, trimmed])
    setSkillInput('')
  }

  function removeSkill(sk: string) {
    setSkills(prev => prev.filter(s => s !== sk))
  }

  function togglePlatform(p: string) {
    setPlatforms(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    )
  }

  // ── Save settings ──────────────────────────────────────────────────
  async function handleSave() {
    if (keywords.length === 0) {
      setError('Add at least one keyword')
      return
    }
    setIsSaving(true)
    setError('')
    try {
      const res = await fetch('/api/job-alert', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          keywords, platforms,
          minBudget: minBudget ? parseInt(minBudget) : null,
          maxBudget: maxBudget ? parseInt(maxBudget) : null,
          jobType, skills, active: alertActive,
        }),
      })
      if (!res.ok) throw new Error('Save failed')
      setSaveMsg('Saved!')
      setTimeout(() => setSaveMsg(''), 2500)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setIsSaving(false)
    }
  }

  // ── Manual scan ────────────────────────────────────────────────────
  async function handleScan() {
    if (keywords.length === 0) {
      setError('Save your keywords first, then scan')
      return
    }
    // Auto-save first
    await handleSave()

    setIsScanning(true)
    setError('')
    try {
      const res  = await fetch('/api/job-alert/scan', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Scan failed')
      setJobs(json.jobs ?? [])
      setLastScanned(json.scannedAt)
      setScanStats({ total: json.totalScanned, duration: json.scanDuration })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scan failed')
    } finally {
      setIsScanning(false)
    }
  }

  function handleWriteProposal(job: MatchedJob) {
    const brief = `${job.title}\n\nBudget: ${job.budget}\nPlatform: ${job.platform}\n\n${job.description}`
    router.push(`/new-proposal?brief=${encodeURIComponent(brief)}`)
  }

  const highFit = jobs.filter(j => j.fit_score >= 75)
  const otherFit = jobs.filter(j => j.fit_score < 75)

  // ── Render ─────────────────────────────────────────────────────────
  return (
    <div className="max-w-[1100px]">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-9 h-9 rounded-xl bg-[#00C07A] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                <line x1="6" y1="1" x2="6" y2="4"/>
                <line x1="10" y1="1" x2="10" y2="4"/>
                <line x1="14" y1="1" x2="14" y2="4"/>
              </svg>
            </div>
            <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
              Job Alert
            </h2>
            {/* Active badge */}
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              alertActive ? 'bg-[#E6FAF2] text-[#00856e]' : 'bg-[#F1F3FC] text-[#9BA5CC]'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${alertActive ? 'bg-[#00C07A] animate-pulse' : 'bg-[#9BA5CC]'}`}/>
              {alertActive ? 'Active' : 'Paused'}
            </div>
          </div>
          <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
            Set your criteria — AI scans platforms and alerts you to matching jobs
          </p>
        </div>

        {/* Scan button */}
        <button
          onClick={handleScan}
          disabled={isScanning || isSaving || keywords.length === 0}
          className={`
            h-10 px-5 rounded-xl text-[13.5px] font-semibold flex items-center gap-2
            transition-all duration-200 border-none cursor-pointer disabled:cursor-not-allowed
            ${!isScanning && keywords.length > 0
              ? 'bg-[#00C07A] text-white shadow-[0_4px_16px_rgba(0,192,122,0.3)] hover:shadow-[0_6px_20px_rgba(0,192,122,0.4)] hover:-translate-y-0.5'
              : 'bg-[#E4E8F8] text-[#9BA5CC]'
            }
          `}
        >
          {isScanning ? (
            <>
              <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Scanning...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Scan Now
            </>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 mb-5 bg-red-50 border border-red-100 rounded-xl">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[13px] text-red-600 font-medium">{error}</p>
        </div>
      )}

      {/* ── MAIN 50/50 GRID ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── LEFT: Alert Settings ──────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Keywords */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[14px] font-semibold text-[#0A0F2E]">Keywords</p>
              <span className="text-[11px] text-[#9BA5CC]">Press Enter to add</span>
            </div>

            {/* Tag input */}
            <div className={`flex flex-wrap gap-1.5 min-h-[44px] p-2.5 border rounded-xl transition-all cursor-text
              ${keywordInput ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08' : 'border-[#E4E8F8] hover:border-[#C7D4FB]'}`}
              onClick={() => document.getElementById('kw-input')?.focus()}
            >
              {keywords.map(kw => (
                <span key={kw} className="flex items-center gap-1 text-[12px] font-medium
                  px-2.5 py-1 bg-[#1B3FE8] text-white rounded-full">
                  {kw}
                  <button onClick={() => removeKeyword(kw)}
                    className="text-white/70 hover:text-white ml-0.5 leading-none">×</button>
                </span>
              ))}
              <input
                id="kw-input"
                type="text"
                value={keywordInput}
                onChange={e => setKeywordInput(e.target.value)}
                onKeyDown={handleKeywordKeyDown}
                onBlur={() => keywordInput.trim() && addKeyword(keywordInput)}
                placeholder={keywords.length === 0 ? 'e.g. React developer, Next.js, web design...' : ''}
                className="flex-1 min-w-[120px] text-[13px] text-[#0A0F2E]
                  placeholder:text-[#9BA5CC] outline-none bg-transparent"
              />
            </div>

            {/* Quick add */}
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {QUICK_KEYWORDS.filter(k => !keywords.includes(k)).slice(0, 6).map(k => (
                <button key={k} onClick={() => addKeyword(k)}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-[#E4E8F8]
                    text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8] hover:bg-[#EEF2FF] transition-all">
                  + {k}
                </button>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div className="card p-5">
            <p className="text-[14px] font-semibold text-[#0A0F2E] mb-3">Platforms</p>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map(p => (
                <button
                  key={p.value}
                  onClick={() => togglePlatform(p.value)}
                  className={`flex items-center gap-2.5 h-11 px-3.5 rounded-xl border
                    transition-all text-left
                    ${platforms.includes(p.value)
                      ? 'bg-[#EEF2FF] border-[#1B3FE8] text-[#1B3FE8]'
                      : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#C7D4FB]'
                    }`}
                >
                  <span className="text-[15px]">{p.icon}</span>
                  <span className="text-[13px] font-medium">{p.label}</span>
                  {platforms.includes(p.value) && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="ml-auto">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Budget + Job Type */}
          <div className="card p-5 flex flex-col gap-4">
            <div>
              <p className="text-[14px] font-semibold text-[#0A0F2E] mb-3">Budget Range</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-[#9BA5CC] font-semibold uppercase tracking-wide block mb-1.5">Min ($)</label>
                  <input
                    type="number"
                    value={minBudget}
                    onChange={e => setMinBudget(e.target.value)}
                    placeholder="100"
                    className="w-full h-10 px-3.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8]
                      rounded-xl outline-none focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08
                      transition-all placeholder:text-[#9BA5CC]"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-[#9BA5CC] font-semibold uppercase tracking-wide block mb-1.5">Max ($)</label>
                  <input
                    type="number"
                    value={maxBudget}
                    onChange={e => setMaxBudget(e.target.value)}
                    placeholder="5000"
                    className="w-full h-10 px-3.5 text-[13px] text-[#0A0F2E] border border-[#E4E8F8]
                      rounded-xl outline-none focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08
                      transition-all placeholder:text-[#9BA5CC]"
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold text-[#0A0F2E] mb-3">Job Type</p>
              <div className="flex gap-2">
                {JOB_TYPES.map(t => (
                  <button
                    key={t.value}
                    onClick={() => setJobType(t.value)}
                    className={`flex-1 h-9 rounded-xl border text-[12.5px] font-medium transition-all
                      ${jobType === t.value
                        ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                        : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#C7D4FB]'
                      }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="card p-5">
            <p className="text-[14px] font-semibold text-[#0A0F2E] mb-1">Your Skills</p>
            <p className="text-[11.5px] text-[#9BA5CC] mb-3">Helps AI prioritize best-fit jobs</p>

            <div className={`flex flex-wrap gap-1.5 min-h-[40px] p-2.5 border rounded-xl transition-all cursor-text
              ${skillInput ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08' : 'border-[#E4E8F8]'}`}
              onClick={() => document.getElementById('skill-input')?.focus()}
            >
              {skills.map(sk => (
                <span key={sk} className="flex items-center gap-1 text-[12px] font-medium
                  px-2.5 py-1 bg-[#F1F3FC] text-[#5A6490] rounded-full">
                  {sk}
                  <button onClick={() => removeSkill(sk)}
                    className="text-[#9BA5CC] hover:text-[#EF4444] ml-0.5">×</button>
                </span>
              ))}
              <input
                id="skill-input"
                type="text"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if ((e.key === 'Enter' || e.key === ',') && skillInput.trim()) { e.preventDefault(); addSkill(skillInput) } }}
                onBlur={() => skillInput.trim() && addSkill(skillInput)}
                placeholder={skills.length === 0 ? 'Add your skills...' : ''}
                className="flex-1 min-w-[100px] text-[13px] text-[#0A0F2E]
                  placeholder:text-[#9BA5CC] outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Alert toggle + Save */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[14px] font-semibold text-[#0A0F2E]">Auto-scan daily</p>
                <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">Vercel Cron runs at 9 AM UTC</p>
              </div>
              <button
                onClick={() => setAlertActive(!alertActive)}
                className={`relative w-11 h-6 rounded-full transition-colors ${alertActive ? 'bg-[#00C07A]' : 'bg-[#E4E8F8]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${alertActive ? 'left-6' : 'left-1'}`}/>
              </button>
            </div>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`w-full h-11 rounded-xl text-[13.5px] font-semibold flex items-center
                justify-center gap-2 transition-all border-none cursor-pointer disabled:cursor-not-allowed
                ${saveMsg
                  ? 'bg-[#E6FAF2] text-[#00856e]'
                  : 'bg-[#1B3FE8] text-white hover:bg-[#1635d0]'
                }
              `}
            >
              {isSaving ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Saving...
                </>
              ) : saveMsg ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {saveMsg}
                </>
              ) : (
                'Save Alert Settings'
              )}
            </button>
          </div>

        </div>

        {/* ── RIGHT: Matched Jobs ───────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Jobs header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-[#0A0F2E]">
                {jobs.length > 0 ? `${jobs.length} Jobs Found` : 'Matched Jobs'}
              </p>
              {lastScanned && (
                <p className="text-[11px] text-[#9BA5CC] mt-0.5">
                  Last scanned {new Date(lastScanned).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              )}
            </div>
            {scanStats && (
              <div className="text-right">
                <p className="text-[11px] text-[#9BA5CC]">
                  {scanStats.total} listings scanned · {scanStats.duration}
                </p>
              </div>
            )}
          </div>

          {/* Loading scan */}
          {isScanning && (
            <div className="card p-10 flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-[#E6FAF2] flex items-center justify-center">
                  <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
                    fill="none" stroke="#00C07A" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF4444] rounded-full
                  flex items-center justify-center animate-pulse">
                  <span className="text-[8px] text-white font-bold">!</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[15px] font-semibold text-[#0A0F2E]">Scanning platforms...</p>
                <p className="text-[12px] text-[#9BA5CC] mt-1">
                  Checking Upwork, Fiverr, and more for your keywords
                </p>
              </div>
              <div className="flex gap-1.5">
                {[0, 0.15, 0.3].map((delay, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#00C07A] animate-bounce"
                    style={{ animationDelay: `${delay}s` }}/>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!isScanning && !isLoading && jobs.length === 0 && (
            <div className="card p-10 flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#E6FAF2] flex items-center justify-center text-[28px]">
                📡
              </div>
              <div>
                <p className="font-[--font-poppins] text-[16px] font-bold text-[#0A0F2E]">
                  No jobs yet
                </p>
                <p className="text-[13px] text-[#9BA5CC] mt-1.5 max-w-[280px] leading-relaxed">
                  Set your keywords, save your alert, then hit <strong>Scan Now</strong> to find matching jobs
                </p>
              </div>
              <div className="flex flex-col gap-2 text-left w-full max-w-[260px]">
                {[
                  '✓ Auto-scans daily at 9 AM',
                  '✓ AI scores each job for fit',
                  '✓ One-click to write proposal',
                ].map(f => (
                  <p key={f} className="text-[12.5px] text-[#5A6490]">{f}</p>
                ))}
              </div>
            </div>
          )}

          {/* Job cards */}
          {!isScanning && jobs.length > 0 && (
            <>
              {/* High fit section */}
              {highFit.length > 0 && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-[#E4E8F8]"/>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#00C07A] shrink-0">
                      🎯 Best Matches ({highFit.length})
                    </span>
                    <div className="h-px flex-1 bg-[#E4E8F8]"/>
                  </div>
                  {highFit.map(job => (
                    <JobCard key={job.id} job={job} onWriteProposal={handleWriteProposal} />
                  ))}
                </div>
              )}

              {/* Other matches */}
              {otherFit.length > 0 && (
                <div className="flex flex-col gap-3">
                  {highFit.length > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-[#E4E8F8]"/>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9BA5CC] shrink-0">
                        Other Matches ({otherFit.length})
                      </span>
                      <div className="h-px flex-1 bg-[#E4E8F8]"/>
                    </div>
                  )}
                  {otherFit.map(job => (
                    <JobCard key={job.id} job={job} onWriteProposal={handleWriteProposal} />
                  ))}
                </div>
              )}
            </>
          )}

        </div>
      </div>

    </div>
  )
}