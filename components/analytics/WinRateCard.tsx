'use client'

interface Stats {
  total: number
  won: number
  lost: number
  pending: number
  winRate: number
  responseRate: number
  byService: Record<string, { total: number; won: number; rate: number }>
  monthlyTrend: Record<string, { total: number; won: number }>
}

const SERVICE_COLORS: Record<string, string> = {
  'web-dev':    '#1B3FE8',
  'design':     '#00D4AA',
  'writing':    '#F59E0B',
  'marketing':  '#00C07A',
  'mobile-dev': '#A855F7',
  'other':      '#9BA5CC',
}

export default function WinRateCard({ stats }: { stats: Stats }) {
  const circumference = 2 * Math.PI * 44
  const offset = circumference - (stats.winRate / 100) * circumference
  const ringColor = stats.winRate >= 30 ? '#00C07A' : stats.winRate >= 15 ? '#F59E0B' : '#EF4444'

  const serviceEntries = Object.entries(stats.byService)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 5)

  const monthEntries = Object.entries(stats.monthlyTrend)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)

  const maxMonthTotal = Math.max(...monthEntries.map(([, d]) => d.total), 1)

  return (
    <div className="flex flex-col gap-5">

      {/* Top stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Proposals', value: stats.total,   color: '#1B3FE8', bg: '#EEF2FF' },
          { label: 'Won',             value: stats.won,     color: '#00C07A', bg: '#E6FAF2' },
          { label: 'Pending',         value: stats.pending, color: '#F59E0B', bg: '#FEF3C7' },
          { label: 'Lost',            value: stats.lost,    color: '#EF4444', bg: '#FEE2E2' },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
              style={{ background: s.bg }}>
              <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
            </div>
            <p className="font-[--font-poppins] text-[28px] font-bold leading-none"
              style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="text-[12.5px] text-[#9BA5CC] mt-1.5 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Win rate donut + by service */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Donut */}
        <div className="card">
          <div className="card-header">
            <p className="card-title">Overall Win Rate</p>
          </div>
          <div className="flex flex-col items-center py-6 gap-5">
            <div className="relative w-[140px] h-[140px]">
              <svg width="140" height="140" viewBox="0 0 140 140"
                style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="70" cy="70" r="44" fill="none" stroke="#F1F3FC" strokeWidth="14"/>
                <circle cx="70" cy="70" r="44" fill="none"
                  stroke={ringColor} strokeWidth="14"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-[--font-poppins] text-[30px] font-bold leading-none"
                  style={{ color: ringColor }}>
                  {stats.winRate}%
                </span>
                <span className="text-[11px] font-semibold text-[#9BA5CC] uppercase tracking-wide mt-1">
                  Win Rate
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full px-4">
              <div className="text-center p-3 bg-[#F8F9FF] rounded-xl">
                <p className="font-[--font-poppins] text-[20px] font-bold text-[#1B3FE8]">
                  {stats.responseRate}%
                </p>
                <p className="text-[11px] text-[#9BA5CC] mt-0.5">Response Rate</p>
              </div>
              <div className="text-center p-3 bg-[#F8F9FF] rounded-xl">
                <p className="font-[--font-poppins] text-[20px] font-bold text-[#0A0F2E]">
                  {stats.total > 0 ? (stats.won + stats.lost) : 0}
                </p>
                <p className="text-[11px] text-[#9BA5CC] mt-0.5">Decided</p>
              </div>
            </div>
          </div>
        </div>

        {/* By Service */}
        <div className="card">
          <div className="card-header">
            <p className="card-title">By Service Type</p>
            <p className="card-subtitle">{serviceEntries.length} categories</p>
          </div>
          <div className="p-5 flex flex-col gap-4">
            {serviceEntries.length === 0 ? (
              <p className="text-[13px] text-[#9BA5CC] text-center py-4">
                No service data yet
              </p>
            ) : (
              serviceEntries.map(([service, data]) => {
                const color = SERVICE_COLORS[service] ?? '#9BA5CC'
                return (
                  <div key={service}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] font-semibold text-[#0A0F2E] capitalize">
                        {service.replace('-', ' ')}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11.5px] text-[#9BA5CC]">
                          {data.won}/{data.total}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: data.rate >= 30 ? '#E6FAF2' : '#FEF3C7',
                            color:      data.rate >= 30 ? '#00C07A' : '#92400e',
                          }}>
                          {data.rate}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-[#F1F3FC] rounded-full overflow-hidden">
                      <div className="h-2 rounded-full transition-all duration-700"
                        style={{ width: `${data.rate}%`, background: color }} />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* ── Monthly trend ─────────────────────────────────────────────────────
           BUG FIX: The original code put month labels INSIDE the h-[100px]
           items-end flex container. When the tallest bar = 100px and labels
           add ~38px, the flex child total height > 100px. With items-end
           (bottom-align), the child overflowed UPWARD by ~38px, pushing the
           gray bar div into the card-header area — visually hiding the heading.

           FIX: Separate bars and labels into two independent rows so the
           bar area stays strictly within h-[120px] and never overflows up.
      ──────────────────────────────────────────────────────────────────────── */}
      {monthEntries.length > 0 && (
        <div className="card">
          {/* Card header — stays clean, never overlapped */}
          <div className="card-header">
            <p className="card-title">Monthly Trend</p>
            <p className="card-subtitle">Last 6 months</p>
          </div>

          <div className="px-5 pt-5 pb-6">

            {/* ── Row 1: Bars only (no labels inside) ── */}
            <div className="flex items-end gap-3 h-[120px]">
              {monthEntries.map(([month, data]) => {
                const heightPct     = (data.total / maxMonthTotal) * 100
                const wonHeightPct  = data.total > 0 ? (data.won / data.total) * 100 : 0
                const barPx         = Math.max((heightPct / 100) * 120, 8) // scale to 120px max

                return (
                  <div key={month} className="flex-1">
                    {/* Bar only — no labels here */}
                    <div
                      className="w-full rounded-t-lg overflow-hidden relative"
                      style={{ height: `${barPx}px`, background: '#F1F3FC' }}
                    >
                      <div
                        className="absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-700"
                        style={{ height: `${wonHeightPct}%`, background: '#1B3FE8' }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* ── Row 2: Labels below bars (separate row, never overflows up) ── */}
            <div className="flex gap-3 mt-2">
              {monthEntries.map(([month, data]) => {
                const label = new Date(month + '-01')
                  .toLocaleDateString('en-US', { month: 'short' })
                return (
                  <div key={month} className="flex-1 flex flex-col items-center gap-0.5">
                    <span className="text-[11px] text-[#9BA5CC] font-medium">{label}</span>
                    <span className="text-[10px] text-[#0A0F2E] font-bold">{data.total}</span>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#1B3FE8]" />
                <span className="text-[11px] text-[#9BA5CC]">Won</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#F1F3FC]" />
                <span className="text-[11px] text-[#9BA5CC]">Total</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}