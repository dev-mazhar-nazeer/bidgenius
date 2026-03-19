const activities = [
  { color: '#00C07A', text: 'Proposal won!',         detail: 'React Dashboard — $850', time: '2h ago' },
  { color: '#1B3FE8', text: 'New proposal sent',     detail: 'UI/UX client',           time: '5h ago' },
  { color: '#00D4AA', text: 'Brand voice trained',   detail: 'Updated successfully',   time: '1d ago' },
]

export default function ActivityFeed() {
  return (
    <div className="card">
      <div className="card-header">
        <p className="card-title">Activity</p>
      </div>
      <ul>
        {activities.map((a, i) => (
          <li key={i} className="activity-item">
            <div
              className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              style={{ background: a.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#0A0F2E] leading-tight">{a.text}</p>
              <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">{a.detail}</p>
            </div>
            <span className="text-[11px] text-[#9BA5CC] shrink-0">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}