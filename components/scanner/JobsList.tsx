'use client'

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
}

interface ScanResult {
  jobs: Job[]
  topPick: string
  summary: string
  total: number
}

import JobCard from './JobCard'

export default function JobsList({ result }: { result: ScanResult }) {
  const priorityJobs = result.jobs.filter(j => j.bidRecommendation !== 'Skip')
  const skipJobs     = result.jobs.filter(j => j.bidRecommendation === 'Skip')

  return (
    <div className="flex flex-col gap-4">

      {/* Summary bar */}
      <div
        className="flex items-center justify-between px-5 py-4 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)' }}
      >
        <div>
          <p className="font-[--font-poppins] text-[15px] font-bold text-white">
            {result.total} jobs scanned
          </p>
          <p className="text-[12.5px] text-white/60 mt-0.5">{result.summary}</p>
        </div>
        <div className="flex gap-3">
          {[
            { label: 'Bid Now',  count: result.jobs.filter(j => j.bidRecommendation === 'Priority Bid' || j.bidRecommendation === 'Bid Now').length, color: '#00C07A' },
            { label: 'Consider', count: result.jobs.filter(j => j.bidRecommendation === 'Consider').length, color: '#F59E0B' },
            { label: 'Skip',     count: skipJobs.length, color: '#EF4444' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-[--font-poppins] text-[20px] font-bold" style={{ color: s.color }}>
                {s.count}
              </p>
              <p className="text-[10px] text-white/40 uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Priority jobs */}
      {priorityJobs.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC] px-1">
            Recommended bids ({priorityJobs.length})
          </p>
          {priorityJobs.map((job, i) => (
            <JobCard
              key={job.id}
              job={{ ...job, isTopPick: job.id === result.topPick }}
              rank={i + 1}
            />
          ))}
        </div>
      )}

      {/* Skip jobs — collapsed by default */}
      {skipJobs.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC] px-1">
            Not recommended ({skipJobs.length})
          </p>
          {skipJobs.map((job, i) => (
            <JobCard
              key={job.id}
              job={job}
              rank={priorityJobs.length + i + 1}
            />
          ))}
        </div>
      )}

    </div>
  )
}