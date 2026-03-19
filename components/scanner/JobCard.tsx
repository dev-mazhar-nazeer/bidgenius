'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Job {
  id: string
  title: string
  description: string
  budget: string
  skills: string[]
  url: string
  postedAt: string
  proposals: string
  fitScore: number
  fitLabel: string
  bidRecommendation: string
  competitionLevel: string
  winProbability: number
  keyStrengths: string[]
  redFlags: string[]
  suggestedBid: string
  quickTip: string
  isTopPick?: boolean
}

const REC_CONFIG: Record<string, { bg: string; color: string; border: string }> = {
  'Priority Bid': { bg: '#E6FAF2', color: '#00C07A', border: '#00C07A' },
  'Bid Now':      { bg: '#EEF2FF', color: '#1B3FE8', border: '#1B3FE8' },
  'Consider':     { bg: '#FEF3C7', color: '#92400e', border: '#F59E0B' },
  'Skip':         { bg: '#FEE2E2', color: '#EF4444', border: '#EF4444' },
}

const COMP_CONFIG: Record<string, { color: string; label: string }> = {
  'Low':    { color: '#00C07A', label: 'Low competition' },
  'Medium': { color: '#F59E0B', label: 'Medium competition' },
  'High':   { color: '#EF4444', label: 'High competition' },
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? '#00C07A' : score >= 50 ? '#F59E0B' : '#EF4444'
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-2 bg-[#F1F3FC] rounded-full overflow-hidden">
        <div
          className="h-2 rounded-full transition-all duration-700"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
      <span
        className="font-[--font-poppins] text-[16px] font-bold w-10 text-right"
        style={{ color }}
      >
        {score}
      </span>
    </div>
  )
}

export default function JobCard({ job, rank }: { job: Job; rank: number }) {
  const [expanded, setExpanded] = useState(job.isTopPick ?? false)
  const router = useRouter()
  const recConfig  = REC_CONFIG[job.bidRecommendation]  ?? REC_CONFIG['Consider']
  const compConfig = COMP_CONFIG[job.competitionLevel] ?? COMP_CONFIG['Medium']
  const isSkip     = job.bidRecommendation === 'Skip'

  return (
    <div
      className={`
        card transition-all duration-200
        ${job.isTopPick ? 'ring-2 ring-[#00C07A]' : ''}
        ${isSkip ? 'opacity-60' : ''}
      `}
    >
      {/* Top pick banner */}
      {job.isTopPick && (
        <div className="flex items-center gap-2 px-5 py-2.5 bg-[#E6FAF2] border-b border-[#00C07A]/20">
          <span className="text-[13px]">🏆</span>
          <span className="text-[12px] font-bold text-[#00C07A] uppercase tracking-wide">
            Top Pick — Best opportunity in this batch
          </span>
        </div>
      )}

      {/* Main row */}
      <div
        className="flex items-start gap-4 p-5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Rank */}
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 mt-0.5
          ${rank === 1 ? 'bg-[#1B3FE8] text-white' : 'bg-[#F1F3FC] text-[#9BA5CC]'}
        `}>
          #{rank}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[14px] font-semibold text-[#0A0F2E] leading-snug line-clamp-2">
              {job.title}
            </h3>
            <span
              className="text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0"
              style={{ background: recConfig.bg, color: recConfig.color }}
            >
              {job.bidRecommendation}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className="text-[12px] font-semibold text-[#1B3FE8]">{job.budget}</span>
            <span className="text-[#E4E8F8]">·</span>
            <span className="text-[12px] text-[#9BA5CC]">{job.postedAt}</span>
            {job.competitionLevel && (
              <>
                <span className="text-[#E4E8F8]">·</span>
                <span
                  className="text-[11.5px] font-medium"
                  style={{ color: compConfig.color }}
                >
                  {compConfig.label}
                </span>
              </>
            )}
          </div>

          {/* Fit score bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-[#9BA5CC] uppercase tracking-wide">
                Fit Score
              </span>
              <span className="text-[11px] text-[#9BA5CC]">{job.fitLabel}</span>
            </div>
            <ScoreBar score={job.fitScore ?? 0} />
          </div>

          {/* Skills */}
          {job.skills?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.skills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="text-[11px] px-2.5 py-1 bg-[#F1F3FC] text-[#5A6490] rounded-full"
                >
                  {skill}
                </span>
              ))}
              {job.skills.length > 5 && (
                <span className="text-[11px] px-2.5 py-1 bg-[#F1F3FC] text-[#9BA5CC] rounded-full">
                  +{job.skills.length - 5} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Expand icon */}
        <div className="shrink-0 mt-1">
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform .2s' }}
          >
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-[#E4E8F8]">

          {/* Quick tip */}
          {job.quickTip && (
            <div className="flex items-start gap-3 mx-5 mt-4 p-3.5 bg-[#EEF2FF] rounded-xl">
              <span className="text-[14px] shrink-0">💡</span>
              <p className="text-[12.5px] text-[#1B3FE8] font-medium leading-relaxed">
                <strong>Proposal tip:</strong> {job.quickTip}
              </p>
            </div>
          )}

          {/* Strengths + Red flags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
            {job.keyStrengths?.length > 0 && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#00C07A] mb-2">
                  Why it fits
                </p>
                <div className="flex flex-col gap-1.5">
                  {job.keyStrengths.map((s, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <p className="text-[12.5px] text-[#0A0F2E] leading-relaxed">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {job.redFlags?.length > 0 && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#EF4444] mb-2">
                  Red flags
                </p>
                <div className="flex flex-col gap-1.5">
                  {job.redFlags.map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                      </svg>
                      <p className="text-[12.5px] text-[#0A0F2E] leading-relaxed">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bid info + actions */}
          <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#F8F9FF] border-t border-[#E4E8F8]">
            <div className="flex items-center gap-4">
              {job.suggestedBid && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#9BA5CC]">Suggested bid</p>
                  <p className="text-[14px] font-bold text-[#1B3FE8]">{job.suggestedBid}</p>
                </div>
              )}
              {job.winProbability !== undefined && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#9BA5CC]">Win probability</p>
                  <p className="text-[14px] font-bold text-[#0A0F2E]">{job.winProbability}%</p>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {job.url && (
                <a href={job.url} target="_blank" rel="noopener noreferrer">
                  <button className="btn-secondary h-9 px-3.5 text-[12.5px]">
                    View on Upwork ↗
                  </button>
                </a>
              )}
              {!isSkip && (
                <button
                  onClick={() => router.push(`/new-proposal?brief=${encodeURIComponent(job.title + '\n\n' + job.description)}`)}
                  className="btn-primary h-9 px-3.5 text-[12.5px]"
                >
                  Write Proposal →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}