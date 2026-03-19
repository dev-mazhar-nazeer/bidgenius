const services = [
  { name: 'Web Dev',   pct: 75, color: '#1B3FE8' },
  { name: 'Design',    pct: 50, color: '#00D4AA' },
  { name: 'Writing',   pct: 30, color: '#F59E0B' },
  { name: 'Marketing', pct: 20, color: '#00C07A' },
  { name: 'Mobile',    pct: 15, color: '#A855F7' },
]

export default function ServiceBreakdown() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="card-title">By Service</p>
          <p className="card-subtitle">Proposal breakdown</p>
        </div>
      </div>
      <div className="p-5 flex flex-col gap-4">
        {services.map((s) => (
          <div key={s.name} className="flex items-center gap-3">
            <span className="text-[12.5px] font-semibold text-[#5A6490] w-[72px] shrink-0">{s.name}</span>
            <div className="flex-1 h-[6px] bg-[#F1F3FC] rounded-full">
              <div
                className="h-[6px] rounded-full transition-all duration-500"
                style={{ width: `${s.pct}%`, background: s.color }}
              />
            </div>
            <span className="text-[12px] font-semibold text-[#0A0F2E] w-8 text-right shrink-0">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}