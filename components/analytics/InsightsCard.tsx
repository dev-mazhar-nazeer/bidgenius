interface Insight {
  type: 'win' | 'warning' | 'tip'
  text: string
}

interface AIInsights {
  headline: string
  score: number
  scoreLabel: string
  topPattern: string
  insights: Insight[]
  bestServiceType: string | null
  bestPlatform: string | null
  optimalBidRange: string | null
  nextAction: string
}

const INSIGHT_CONFIG = {
  win:     { icon: '✓', bg: '#E6FAF2', color: '#00C07A', label: 'Strength' },
  warning: { icon: '!', bg: '#FEF3C7', color: '#92400e', label: 'Watch out' },
  tip:     { icon: '→', bg: '#EEF2FF', color: '#1B3FE8', label: 'Action'   },
}

function ScoreRing({ score }: { score: number }) {
  const r   = 36
  const c   = 2 * Math.PI * r
  const off = c - (score / 100) * c
  const col = score >= 60 ? '#00C07A' : score >= 30 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative w-[88px] h-[88px] shrink-0">
      <svg width="88" height="88" viewBox="0 0 88 88" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="44" cy="44" r={r} fill="none" stroke="#F1F3FC" strokeWidth="8"/>
        <circle cx="44" cy="44" r={r} fill="none"
          stroke={col} strokeWidth="8"
          strokeDasharray={c} strokeDashoffset={off}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-[--font-poppins] text-[20px] font-bold leading-none" style={{ color: col }}>
          {score}
        </span>
        <span className="text-[9px] text-[#9BA5CC] font-semibold uppercase tracking-wide">
          Score
        </span>
      </div>
    </div>
  )
}

export default function InsightsCard({ insights }: { insights: AIInsights }) {
  return (
    <div className="flex flex-col gap-4">

      {/* Headline card */}
      <div
        className="rounded-2xl p-5 flex items-center gap-5"
        style={{ background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)' }}
      >
        <ScoreRing score={insights.score} />
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/40 mb-1">
            AI Assessment · {insights.scoreLabel}
          </p>
          <p className="font-[--font-poppins] text-[16px] font-bold text-white leading-snug">
            {insights.headline}
          </p>
          {insights.topPattern && (
            <p className="text-[12.5px] text-white/60 mt-1.5 leading-relaxed">
              {insights.topPattern}
            </p>
          )}
        </div>
      </div>

      {/* Insights list */}
      {insights.insights.length > 0 && (
        <div className="card">
          <div className="card-header">
            <p className="card-title">AI Insights</p>
            <span className="text-[11px] text-[#9BA5CC]">{insights.insights.length} findings</span>
          </div>
          <div className="p-4 flex flex-col gap-2.5">
            {insights.insights.map((ins, i) => {
              const cfg = INSIGHT_CONFIG[ins.type]
              return (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3.5 rounded-xl"
                  style={{ background: cfg.bg }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold text-white"
                    style={{ background: cfg.color }}
                  >
                    {cfg.icon}
                  </div>
                  <div className="flex-1">
                    <span
                      className="text-[10px] font-bold uppercase tracking-wide"
                      style={{ color: cfg.color }}
                    >
                      {cfg.label}
                    </span>
                    <p className="text-[13px] text-[#0A0F2E] mt-0.5 leading-relaxed">
                      {ins.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Quick stats */}
      {(insights.bestServiceType || insights.bestPlatform || insights.optimalBidRange) && (
        <div className="card">
          <div className="card-header">
            <p className="card-title">Your Sweet Spot</p>
          </div>
          <div className="p-4 flex flex-col gap-3">
            {insights.bestServiceType && (
              <div className="flex items-center justify-between py-2 border-b border-[#E4E8F8]">
                <span className="text-[13px] text-[#9BA5CC]">Best service</span>
                <span className="text-[13px] font-semibold text-[#0A0F2E] capitalize">
                  {insights.bestServiceType.replace('-', ' ')}
                </span>
              </div>
            )}
            {insights.bestPlatform && (
              <div className="flex items-center justify-between py-2 border-b border-[#E4E8F8]">
                <span className="text-[13px] text-[#9BA5CC]">Best platform</span>
                <span className="text-[13px] font-semibold text-[#0A0F2E] capitalize">
                  {insights.bestPlatform}
                </span>
              </div>
            )}
            {insights.optimalBidRange && (
              <div className="flex items-center justify-between py-2">
                <span className="text-[13px] text-[#9BA5CC]">Optimal bid range</span>
                <span className="text-[13px] font-semibold text-[#1B3FE8]">
                  {insights.optimalBidRange}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Next action */}
      {insights.nextAction && (
        <div className="flex items-start gap-3 p-4 bg-[#EEF2FF] border border-[#1B3FE8]/20 rounded-xl">
          <div className="w-7 h-7 rounded-lg bg-[#1B3FE8] flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#1B3FE8] mb-0.5">
              Next action
            </p>
            <p className="text-[13.5px] font-semibold text-[#0A0F2E] leading-relaxed">
              {insights.nextAction}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}