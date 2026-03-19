import StatCard from '@/components/shared/StatsCard'
import RecentProposals from '@/components/dashboard/RecentProposals'
import QuickActions from '@/components/dashboard/QuickActions'
import ActivityFeed from '@/components/dashboard/ActivityFeed'
import WinRate from '@/components/dashboard/WinRate'
import ServiceBreakdown from '@/components/dashboard/ServiceBreakdown'
import ProTips from '@/components/dashboard/ProTips'

const stats = [
  {
    label: 'Total Proposals', value: '12', change: '+24%', up: true, color: 'blue' as const,
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>,
  },
  {
    label: 'Win Rate', value: '34%', change: '+8%', up: true, color: 'teal' as const,
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  },
  {
    label: 'Revenue Won', value: '$2.4k', change: '+18%', up: true, color: 'green' as const,
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  },
  {
    label: 'Time Saved / Bid', value: '2.1h', change: '-5%', up: false, color: 'amber' as const,
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
]

export default function DashboardPage() {
  return (
    <div className="max-w-[1200px] flex flex-col gap-5">

 {/* Stats — 2 col mobile, 4 col desktop */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
  {stats.map((s) => <StatCard key={s.label} {...s} />)}
</div>

{/* Mid row */}
<div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-5">
  <RecentProposals />
  <div className="flex flex-col gap-4">
    <QuickActions />
    <ActivityFeed />
  </div>
</div>

{/* Bottom row */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
  <WinRate />
  <ServiceBreakdown />
  <ProTips />
</div>

    </div>
  )
}