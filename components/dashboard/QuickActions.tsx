import Link from 'next/link'

const actions = [
  {
    href: '/new-proposal', label: 'New Proposal', desc: 'Generate in 60 seconds',
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  },
  {
    href: '/brand-voice', label: 'Train Brand Voice', desc: 'Upload past proposals',
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  },
  {
    href: '/proposals', label: 'Export PDF', desc: 'Download latest proposal',
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  },
]

export default function QuickActions() {
  return (
    <div className="card">
      <div className="card-header">
        <p className="card-title">Quick Actions</p>
      </div>
      <div className="p-3 flex flex-col gap-2">
        {actions.map((a) => (
          <Link key={a.href} href={a.href}>
            <div className="action-item">
              <div className="action-icon">{a.icon}</div>
              <div>
                <p className="text-[13px] font-semibold text-[#0A0F2E]">{a.label}</p>
                <p className="text-[11px] text-[#9BA5CC] mt-0.5">{a.desc}</p>
              </div>
              <svg className="ml-auto text-[#9BA5CC]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}