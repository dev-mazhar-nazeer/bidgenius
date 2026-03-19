'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// ── Types ──────────────────────────────────────────────────────────────────
interface AutoPilotSettings {
  active:            boolean
  min_fit_score:     number
  auto_send:         boolean
  max_per_day:       number
  tone:              string
  review_window_hrs: number
  notify_email:      boolean
}

interface Draft {
  id:              string
  job_title:       string
  job_platform:    string
  job_budget:      string
  job_description: string
  job_skills:      string[]
  job_client_info: string
  job_url:         string
  fit_score:       number
  proposal_text:   string
  status:          'pending_review' | 'approved' | 'rejected' | 'edited'
  review_deadline: string
  created_at:      string
}

// ── Tone options ──────────────────────────────────────────────────────────
const TONES = [
  { value: 'professional', label: 'Professional',  desc: 'Formal, polished'   },
  { value: 'friendly',     label: 'Friendly',      desc: 'Warm, conversational'},
  { value: 'direct',       label: 'Direct',        desc: 'Short, punchy'      },
  { value: 'expert',       label: 'Expert',        desc: 'Technical authority' },
]

const PLATFORM_COLORS: Record<string, { bg: string; text: string }> = {
  upwork:     { bg: '#E6FAF2', text: '#00856e' },
  fiverr:     { bg: '#E6FAF2', text: '#007550' },
  freelancer: { bg: '#EEF2FF', text: '#1B3FE8' },
  default:    { bg: '#F1F3FC', text: '#5A6490' },
}

const STATUS_CONFIG = {
  pending_review: { bg: '#FEF3C7', text: '#92400e', label: 'Review needed' },
  approved:       { bg: '#E6FAF2', text: '#00856e', label: 'Approved'       },
  rejected:       { bg: '#FEE2E2', text: '#EF4444', label: 'Rejected'       },
  edited:         { bg: '#EEF2FF', text: '#1B3FE8', label: 'Edited'         },
}

// ── Draft Card ────────────────────────────────────────────────────────────
function DraftCard({
  draft,
  onAction,
}: {
  draft: Draft
  onAction: (id: string, action: 'approve' | 'reject' | 'edit', text?: string) => Promise<void>
}) {
  const [expanded,  setExpanded]  = useState(false)
  const [editing,   setEditing]   = useState(false)
  const [editText,  setEditText]  = useState(draft.proposal_text)
  const [loading,   setLoading]   = useState<string | null>(null)
  const [copied,    setCopied]    = useState(false)

  const plt = PLATFORM_COLORS[draft.job_platform] ?? PLATFORM_COLORS.default
  const sc  = STATUS_CONFIG[draft.status]

  const deadline     = new Date(draft.review_deadline)
  const now          = new Date()
  const hoursLeft    = Math.max(0, Math.round((deadline.getTime() - now.getTime()) / 3600000))
  const isPending    = draft.status === 'pending_review'
  const isExpired    = deadline < now && isPending

  async function act(action: 'approve' | 'reject' | 'edit') {
    setLoading(action)
    await onAction(draft.id, action, action === 'edit' ? editText : undefined)
    if (action === 'edit') setEditing(false)
    setLoading(null)
  }

  async function copyProposal() {
    await navigator.clipboard.writeText(editText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`card transition-all ${isPending && !isExpired ? 'ring-1 ring-[#F59E0B]/30' : ''}`}>

      {/* Expiry banner */}
      {isPending && !isExpired && hoursLeft <= 3 && (
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FEF3C7] border-b border-[#FCD34D]/40 rounded-t-2xl">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse shrink-0"/>
          <span className="text-[11px] font-bold text-[#92400e]">
            {hoursLeft}h left to review — expires {deadline.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      )}
      {isExpired && (
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FEE2E2] border-b border-[#FCA5A5]/40 rounded-t-2xl">
          <span className="text-[11px] font-bold text-[#EF4444]">Review window expired</span>
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap mb-1">
              <h3 className="text-[13.5px] font-semibold text-[#0A0F2E] leading-snug flex-1">
                {draft.job_title}
              </h3>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: sc.bg, color: sc.text }}
              >
                {sc.label}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: plt.bg, color: plt.text }}
              >
                {draft.job_platform}
              </span>
              <span className="text-[12px] font-bold text-[#1B3FE8]">{draft.job_budget}</span>
              <span className="text-[#E4E8F8]">·</span>
              <span className="text-[11px] text-[#9BA5CC]">Fit: {draft.fit_score}%</span>
            </div>
          </div>
        </div>

        {/* Proposal preview / edit */}
        {editing ? (
          <div className="mb-3">
            <div className="border border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08 rounded-xl">
              <textarea
                value={editText}
                onChange={e => setEditText(e.target.value)}
                rows={7}
                className="w-full px-4 py-3 text-[13px] text-[#0A0F2E] outline-none bg-transparent
                  resize-none leading-relaxed rounded-t-xl"
              />
              <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
                <span className="text-[11px] text-[#9BA5CC]">{editText.split(/\s+/).filter(Boolean).length} words</span>
                <button onClick={() => setEditing(false)} className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444]">Cancel</button>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`relative mb-3 ${!expanded ? 'max-h-[80px] overflow-hidden' : ''}`}
          >
            <p className="text-[13px] text-[#5A6490] leading-relaxed whitespace-pre-wrap">
              {draft.proposal_text}
            </p>
            {!expanded && (
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-gray-900 to-transparent"/>
            )}
          </div>
        )}

        {!editing && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[12px] text-[#1B3FE8] font-medium hover:underline mb-3 block"
          >
            {expanded ? 'Show less' : 'Read full proposal'}
          </button>
        )}

        {/* Actions */}
        {isPending && !isExpired ? (
          <div className="flex items-center gap-2 pt-3 border-t border-[#E4E8F8]">
            <button
              onClick={() => act('approve')}
              disabled={loading !== null}
              className="flex-1 h-9 rounded-xl bg-[#00C07A] text-white text-[12.5px] font-semibold
                flex items-center justify-center gap-1.5 hover:bg-[#009e65] transition-colors
                disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === 'approve' ? (
                <svg className="animate-spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
              Approve
            </button>

            <button
              onClick={() => setEditing(true)}
              disabled={loading !== null}
              className="h-9 px-3 rounded-xl border border-[#1B3FE8] text-[#1B3FE8] text-[12.5px]
                font-semibold hover:bg-[#EEF2FF] transition-colors disabled:opacity-60"
            >
              Edit
            </button>

            {editing && (
              <button
                onClick={() => act('edit')}
                disabled={loading !== null}
                className="h-9 px-3 rounded-xl bg-[#1B3FE8] text-white text-[12.5px] font-semibold
                  hover:bg-[#1635d0] transition-colors disabled:opacity-60"
              >
                {loading === 'edit' ? '...' : 'Save edit'}
              </button>
            )}

            <button
              onClick={copyProposal}
              className="h-9 px-3 rounded-xl border border-[#E4E8F8] text-[12.5px]
                transition-all hover:border-[#C7D4FB]"
              style={{ color: copied ? '#00C07A' : '#9BA5CC' }}
              title="Copy proposal text"
            >
              {copied ? '✓' : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              )}
            </button>

            <button
              onClick={() => act('reject')}
              disabled={loading !== null}
              className="h-9 px-3 rounded-xl border border-[#E4E8F8] text-[#EF4444] text-[12.5px]
                hover:bg-[#FEE2E2] hover:border-[#EF4444]/40 transition-colors disabled:opacity-60"
              title="Reject this draft"
            >
              {loading === 'reject' ? '...' : '✕'}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 pt-3 border-t border-[#E4E8F8]">
            <button
              onClick={copyProposal}
              className="h-8 px-3 rounded-lg border border-[#E4E8F8] text-[12px] flex items-center gap-1.5
                transition-all hover:border-[#C7D4FB]"
              style={{ color: copied ? '#00C07A' : '#9BA5CC' }}
            >
              {copied ? '✓ Copied' : 'Copy proposal'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function AutoPilotPage() {
  const router = useRouter()

  // Settings state
  const [active,          setActive]          = useState(true)
  const [minFitScore,     setMinFitScore]      = useState(70)
  const [autoSend,        setAutoSend]         = useState(false)
  const [maxPerDay,       setMaxPerDay]        = useState(5)
  const [tone,            setTone]             = useState('professional')
  const [reviewWindowHrs, setReviewWindowHrs]  = useState(12)
  const [notifyEmail,     setNotifyEmail]      = useState(true)

  // Data state
  const [drafts,     setDrafts]     = useState<Draft[]>([])
  const [isLoading,  setIsLoading]  = useState(true)
  const [isSaving,   setIsSaving]   = useState(false)
  const [isRunning,  setIsRunning]  = useState(false)
  const [saveMsg,    setSaveMsg]    = useState('')
  const [error,      setError]      = useState('')
  const [userId,     setUserId]     = useState<string | null>(null)

  // Load settings + drafts
  useEffect(() => {
    async function load() {
      try {
        const res  = await fetch('/api/autopilot')
        const json = await res.json()

        if (json.settings) {
          setActive(json.settings.active ?? true)
          setMinFitScore(json.settings.min_fit_score ?? 70)
          setAutoSend(json.settings.auto_send ?? false)
          setMaxPerDay(json.settings.max_per_day ?? 5)
          setTone(json.settings.tone ?? 'professional')
          setReviewWindowHrs(json.settings.review_window_hrs ?? 12)
          setNotifyEmail(json.settings.notify_email ?? true)
        }
        if (json.drafts) setDrafts(json.drafts)
        if (json.userId)  setUserId(json.userId)
      } catch { /* silent */ }
      finally { setIsLoading(false) }
    }
    load()
  }, [])

  async function handleSave() {
    setIsSaving(true)
    setError('')
    try {
      const res = await fetch('/api/autopilot', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          active, minFitScore, autoSend, maxPerDay,
          tone, reviewWindowHrs, notifyEmail,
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

  async function handleRunNow() {
    // Save first, then run
    await handleSave()
    if (!userId) { setError('User session error — refresh the page'); return }

    setIsRunning(true)
    setError('')
    try {
      const res  = await fetch('/api/autopilot/run', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ userId }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Run failed')

      // Reload drafts
      const refresh = await fetch('/api/autopilot')
      const data    = await refresh.json()
      if (data.drafts) setDrafts(data.drafts)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Run failed')
    } finally {
      setIsRunning(false)
    }
  }

  async function handleDraftAction(id: string, action: 'approve' | 'reject' | 'edit', text?: string) {
    const res  = await fetch('/api/autopilot', {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ draftId: id, action, editedText: text }),
    })
    const json = await res.json()
    if (json.draft) {
      setDrafts(prev => prev.map(d => d.id === id ? { ...d, ...json.draft } : d))
    }
  }

  const pending  = drafts.filter(d => d.status === 'pending_review')
  const reviewed = drafts.filter(d => d.status !== 'pending_review')

  return (
    <div className="max-w-[1100px]">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-9 h-9 rounded-xl bg-[#A855F7] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
              AutoPilot
            </h2>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              active ? 'bg-[#F3E8FF] text-[#7C3AED]' : 'bg-[#F1F3FC] text-[#9BA5CC]'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-[#A855F7] animate-pulse' : 'bg-[#9BA5CC]'}`}/>
              {active ? 'Running nightly' : 'Paused'}
            </div>
          </div>
          <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
            AI drafts proposals overnight · You review in the morning · Send with one click
          </p>
        </div>

        <button
          onClick={handleRunNow}
          disabled={isRunning || isSaving}
          className={`h-10 px-5 rounded-xl text-[13.5px] font-semibold flex items-center gap-2
            transition-all border-none cursor-pointer disabled:cursor-not-allowed
            ${!isRunning
              ? 'bg-[#A855F7] text-white shadow-[0_4px_16px_rgba(168,85,247,0.3)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.4)] hover:-translate-y-0.5'
              : 'bg-[#E4E8F8] text-[#9BA5CC]'
            }`}
        >
          {isRunning ? (
            <>
              <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Running...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Run Now
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 mb-5 bg-red-50 border border-red-100 rounded-xl">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[13px] text-red-600 font-medium">{error}</p>
        </div>
      )}

      {/* ── MAIN 50/50 GRID ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── LEFT: Settings ──────────────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* On/Off + How it works */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[14px] font-semibold text-[#0A0F2E]">AutoPilot active</p>
                <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">Runs every night at 11 PM UTC</p>
              </div>
              <button
                onClick={() => setActive(!active)}
                className={`relative w-12 h-6 rounded-full transition-colors ${active ? 'bg-[#A855F7]' : 'bg-[#E4E8F8]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${active ? 'left-7' : 'left-1'}`}/>
              </button>
            </div>

            {/* How it works */}
            <div className="p-3.5 bg-[#F8F9FF] rounded-xl border border-[#E4E8F8]">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#9BA5CC] mb-2">How it works</p>
              {[
                { icon: '🌙', text: 'Every night: scans Job Alert matches' },
                { icon: '✍️', text: 'AI drafts proposals for best fits' },
                { icon: '📱', text: 'Morning: you get a review queue' },
                { icon: '⚡', text: 'Approve → copy → send in 15 min' },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-2 mb-1.5 last:mb-0">
                  <span className="text-[13px]">{s.icon}</span>
                  <span className="text-[12px] text-[#5A6490]">{s.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Min fit score */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[14px] font-semibold text-[#0A0F2E]">Minimum fit score</p>
              <span className="text-[16px] font-bold text-[#A855F7]">{minFitScore}%</span>
            </div>
            <p className="text-[11.5px] text-[#9BA5CC] mb-3">
              Only draft proposals for jobs above this fit score
            </p>
            <input
              type="range" min="50" max="95" step="5"
              value={minFitScore}
              onChange={e => setMinFitScore(parseInt(e.target.value))}
              className="w-full accent-[#A855F7]"
            />
            <div className="flex justify-between text-[11px] text-[#9BA5CC] mt-1">
              <span>50% — more drafts</span>
              <span>95% — fewer, higher quality</span>
            </div>
          </div>

          {/* Max per day + review window */}
          <div className="card p-5 flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <p className="text-[14px] font-semibold text-[#0A0F2E]">Max drafts per day</p>
                <span className="text-[15px] font-bold text-[#1B3FE8]">{maxPerDay}</span>
              </div>
              <input
                type="range" min="1" max="10"
                value={maxPerDay}
                onChange={e => setMaxPerDay(parseInt(e.target.value))}
                className="w-full accent-[#1B3FE8]"
              />
              <div className="flex justify-between text-[11px] text-[#9BA5CC] mt-1">
                <span>1</span><span>10</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[14px] font-semibold text-[#0A0F2E]">Review window</p>
                  <p className="text-[11.5px] text-[#9BA5CC]">Drafts expire after this time</p>
                </div>
                <span className="text-[15px] font-bold text-[#0A0F2E]">{reviewWindowHrs}h</span>
              </div>
              <div className="flex gap-2">
                {[6, 12, 24, 48].map(h => (
                  <button
                    key={h}
                    onClick={() => setReviewWindowHrs(h)}
                    className={`flex-1 h-9 rounded-xl border text-[12.5px] font-medium transition-all
                      ${reviewWindowHrs === h
                        ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                        : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#C7D4FB]'
                      }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tone + Auto-send */}
          <div className="card p-5 flex flex-col gap-4">
            <div>
              <p className="text-[14px] font-semibold text-[#0A0F2E] mb-3">Writing tone</p>
              <div className="grid grid-cols-2 gap-2">
                {TONES.map(t => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    className={`flex flex-col items-start px-3 py-2.5 rounded-xl border text-left transition-all
                      ${tone === t.value
                        ? 'bg-[#EEF2FF] border-[#1B3FE8]'
                        : 'bg-white border-[#E4E8F8] hover:border-[#C7D4FB]'
                      }`}
                  >
                    <span className={`text-[12.5px] font-semibold ${tone === t.value ? 'text-[#1B3FE8]' : 'text-[#0A0F2E]'}`}>
                      {t.label}
                    </span>
                    <span className="text-[11px] text-[#9BA5CC] mt-0.5">{t.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Auto-send toggle — with caution note */}
            <div className="p-3.5 rounded-xl border border-[#E4E8F8]">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Auto-send approved drafts</p>
                  <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">Skip review — send automatically</p>
                </div>
                <button
                  onClick={() => setAutoSend(!autoSend)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${autoSend ? 'bg-[#EF4444]' : 'bg-[#E4E8F8]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${autoSend ? 'left-6' : 'left-1'}`}/>
                </button>
              </div>
              {autoSend && (
                <p className="text-[11.5px] text-[#EF4444] font-medium">
                  ⚠️ Proposals send without review — use with caution
                </p>
              )}
            </div>

            {/* Email notify */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[13.5px] font-semibold text-[#0A0F2E]">Email notification</p>
                <p className="text-[11.5px] text-[#9BA5CC]">Get notified when drafts are ready</p>
              </div>
              <button
                onClick={() => setNotifyEmail(!notifyEmail)}
                className={`relative w-11 h-6 rounded-full transition-colors ${notifyEmail ? 'bg-[#00C07A]' : 'bg-[#E4E8F8]'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${notifyEmail ? 'left-6' : 'left-1'}`}/>
              </button>
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`w-full h-11 rounded-xl text-[13.5px] font-semibold flex items-center
              justify-center gap-2 transition-all border-none cursor-pointer disabled:cursor-not-allowed
              ${saveMsg ? 'bg-[#E6FAF2] text-[#00856e]' : 'bg-[#1B3FE8] text-white hover:bg-[#1635d0]'}`}
          >
            {isSaving ? (
              <>
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Saving...
              </>
            ) : saveMsg ? (
              <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg> {saveMsg}</>
            ) : 'Save Settings'}
          </button>
        </div>

        {/* ── RIGHT: Draft Review Queue ────────────────────────────────── */}
        <div className="flex flex-col gap-4">

          {/* Queue header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-semibold text-[#0A0F2E]">
                Review Queue
                {pending.length > 0 && (
                  <span className="ml-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400e]">
                    {pending.length} pending
                  </span>
                )}
              </p>
              <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">
                {drafts.length === 0 ? 'No drafts yet' : `${drafts.length} total drafts`}
              </p>
            </div>
          </div>

          {/* Empty state */}
          {!isLoading && drafts.length === 0 && (
            <div className="card p-10 flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#F3E8FF] flex items-center justify-center text-[28px]">
                🤖
              </div>
              <div>
                <p className="font-[--font-poppins] text-[16px] font-bold text-[#0A0F2E]">No drafts yet</p>
                <p className="text-[13px] text-[#9BA5CC] mt-1.5 max-w-[260px] leading-relaxed">
                  Set up your Job Alert criteria first, then hit <strong>Run Now</strong> to generate your first batch
                </p>
              </div>
              <div className="flex flex-col gap-2 text-left w-full max-w-[240px]">
                {[
                  '🌙 Auto-runs nightly at 11 PM',
                  '⚡ 15-min morning review session',
                  '📈 Sends more proposals = more wins',
                ].map(f => (
                  <p key={f} className="text-[12.5px] text-[#5A6490]">{f}</p>
                ))}
              </div>
            </div>
          )}

          {/* Pending drafts */}
          {pending.length > 0 && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-[#E4E8F8]"/>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#92400e] shrink-0">
                  ⏰ Needs review ({pending.length})
                </span>
                <div className="h-px flex-1 bg-[#E4E8F8]"/>
              </div>
              {pending.map(d => (
                <DraftCard key={d.id} draft={d} onAction={handleDraftAction} />
              ))}
            </div>
          )}

          {/* Reviewed drafts */}
          {reviewed.length > 0 && (
            <div className="flex flex-col gap-3">
              {pending.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1 bg-[#E4E8F8]"/>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9BA5CC] shrink-0">
                    Reviewed ({reviewed.length})
                  </span>
                  <div className="h-px flex-1 bg-[#E4E8F8]"/>
                </div>
              )}
              {reviewed.map(d => (
                <DraftCard key={d.id} draft={d} onAction={handleDraftAction} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}