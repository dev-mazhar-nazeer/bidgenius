export default function WinRate() {
  const circumference = 2 * Math.PI * 44
  const offset = circumference - (34 / 100) * circumference

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Win Rate</p>
          <p className="card-subtitle">Last 30 days</p>
        </div>
      </div>

      <div className="flex flex-col items-center py-6 px-5 gap-5">
        {/* Donut */}
        <div className="relative w-[120px] h-[120px]">
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="60" cy="60" r="44" fill="none" stroke="#EEF2FF" strokeWidth="12"/>
            <circle
              cx="60" cy="60" r="44" fill="none"
              stroke="#1B3FE8" strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] leading-none">34%</span>
            <span className="text-[10px] font-semibold text-[#9BA5CC] uppercase tracking-wide mt-0.5">Win Rate</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 w-full">
          {[
            { val: '4', label: 'Won',     color: '#00C07A' },
            { val: '5', label: 'Pending', color: '#1B3FE8' },
            { val: '3', label: 'Lost',    color: '#EF4444' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center py-3 bg-[#F8F9FF] rounded-xl">
              <span className="font-[--font-poppins] text-[20px] font-bold leading-none" style={{ color: s.color }}>
                {s.val}
              </span>
              <span className="text-[11px] text-[#9BA5CC] mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}