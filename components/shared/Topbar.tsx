'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { UserButton } from '@clerk/nextjs'


const pageTitles: Record<string, string> = {
  '/dashboard':    'Dashboard',
  '/proposals':    'My Proposals',
  '/new-proposal': 'New Proposal',
  '/brand-voice':  'Brand Voice',
  '/settings':     'Settings',
  '/crm':          'Client CRM',
}

interface TopbarProps {
  onMenuClick: () => void
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname()
  const { user } = useUser()
  const title = pageTitles[pathname] ?? 'BidGenius'
  const firstName = user?.firstName ?? 'there'

  return (
    <header className="h-16 bg-white border-b border-[#E4E8F8] flex items-center px-5 gap-3 sticky top-0 z-50 shrink-0"
      style={{ boxShadow: '0 1px 3px rgba(27,63,232,0.06)' }}>

      {/* Hamburger — mobile only */}
      <button onClick={onMenuClick} className="icon-btn md:hidden">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* Title + greeting */}
      <div className="flex-1 min-w-0">
        <h1 className="font-[--font-poppins] text-[17px] font-bold text-[#0A0F2E] tracking-[-0.3px] leading-tight">
          {title}
        </h1>
        <p className="text-[12px] text-[#9BA5CC] leading-tight">
          Welcome back, <span className="text-[#1B3FE8] font-medium">{firstName}</span> 👋
        </p>
      </div>

   {/* Actions */}
<div className="flex items-center gap-2">
  <button className="icon-btn" title="Search">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  </button>

  <button className="icon-btn relative" title="Notifications">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
    <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-[#EF4444] rounded-full border-2 border-white" />
  </button>

  <Link href="/new-proposal">
    <button className="btn-primary h-9 px-4 text-[13px]">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      <span className="hidden sm:inline">New Proposal</span>
    </button>
  </Link>

  {/* ✅ Username click = Clerk profile modal */}
  <UserButton
    appearance={{
      elements: { avatarBox: 'w-9 h-9 cursor-pointer' }
    }}
  />
</div>
    </header>
  )
}