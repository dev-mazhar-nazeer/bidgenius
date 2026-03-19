import { getWinRateStats, generateWinRateInsights } from '@/actions/analytics'
import WinRateCard from '@/components/analytics/WinRateCard'
import InsightsCard from '@/components/analytics/InsightsCard'
import Link from 'next/link'

export default async function AnalyticsPage() {
  const [{ stats, hasData }, insights] = await Promise.all([
    getWinRateStats(),
    generateWinRateInsights(),
  ])

  // No data state
  if (!hasData || !stats) {
    return (
      <div className="max-w-[700px]">
        <div className="mb-6">
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Win Rate Intelligence
          </h2>
          <p className="text-[13.5px] text-[#9BA5CC] mt-1">
            AI-powered analysis of your proposal performance
          </p>
        </div>

        <div className="card flex flex-col items-center py-16 px-8 text-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[28px]">
            📊
          </div>
          <div>
            <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">
              No data yet
            </p>
            <p className="text-[13.5px] text-[#9BA5CC] mt-1.5 max-w-[360px] leading-relaxed">
              Generate and save at least 3 proposals, then update their status (won/lost/sent) to unlock AI insights
            </p>
          </div>
          <div className="flex flex-col gap-3 w-full max-w-[280px]">
            <Link href="/new-proposal">
              <button className="btn-primary w-full justify-center">
                Generate First Proposal
              </button>
            </Link>
            <Link href="/proposals">
              <button className="btn-secondary w-full justify-center">
                Update Proposal Statuses
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '100%' }}>

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
            Win Rate Intelligence
          </h2>
          <p className="text-[13.5px] text-[#9BA5CC] mt-1">
            Based on {stats.total} proposals · Updates as you track more
          </p>
        </div>
        <Link href="/proposals">
          <button className="btn-secondary h-9 px-4 text-[13px]">
            Update Statuses →
          </button>
        </Link>
      </div>

      {/* ── 2 equal columns ──
           OLD: grid-cols-1 xl:grid-cols-[1fr_360px]   ← fixed 360px right = gap
           NEW: grid-cols-2 equal 50/50                 ← no gap            */}
      <div className="grid grid-cols-2 gap-6 items-start">
        <div className="min-w-0">
          <WinRateCard stats={stats} />
        </div>
        <div className="min-w-0">
          <InsightsCard insights={insights} />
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