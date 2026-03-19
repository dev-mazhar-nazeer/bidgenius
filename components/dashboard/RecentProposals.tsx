import Link from 'next/link'

const proposals = [
  { title: 'React Dashboard for FinTech Startup', platform: 'fiverr.com',  time: '2 hours ago', status: 'won'   },
  { title: 'UI/UX Design for Mobile App',          platform: 'upwork.com',  time: '5 hours ago', status: 'sent'  },
  { title: 'WordPress E-commerce Store Setup',     platform: 'upwork.com',  time: 'Yesterday',   status: 'draft' },
  { title: 'SEO Content Writing — 20 Articles',    platform: 'fiverr.com',  time: '2 days ago',  status: 'lost'  },
]

const statusLabel: Record<string, string> = {
  won: 'Won', sent: 'Sent', draft: 'Draft', lost: 'Lost',
}

export default function RecentProposals() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Recent Proposals</p>
          <p className="card-subtitle">Your latest AI-generated bids</p>
        </div>
        <Link href="/proposals">
          <button className="link-btn">View all →</button>
        </Link>
      </div>

      <ul className="proposal-list">
        {proposals.map((p, i) => (
          <li key={i} className="proposal-item">
            <div className="proposal-icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
              </svg>
            </div>
            <div className="proposal-info">
              <p className="proposal-title">{p.title}</p>
              <p className="proposal-meta">{p.platform} · {p.time}</p>
            </div>
            <span className={`badge badge-${p.status}`}>
              {statusLabel[p.status]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}