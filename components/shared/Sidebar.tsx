'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton, useUser } from '@clerk/nextjs'
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { IoDocumentTextOutline } from "react-icons/io5";



// ── Nav items ──────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  {
    section: 'Main',
    items: [
      {
        href: '/dashboard',
        label: 'Dashboard',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          </svg>
        ),
      },
      {
        href: '/new-proposal',
        label: 'New Proposal',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        ),
        highlight: true,
      },
      {
        href: '/proposals',
        label: 'My Proposals',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        ),
      },
    ],
  },
  {
    section: 'Tools',
    items: [
      {
        href: '/scanner',
        label: 'Job Scanner',
        badge: 'NEW',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        ),
      },
      {
        href: '/brand-voice',
        label: 'Brand Voice',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
        ),
      },
      { href: '/autopilot', label: 'AutoPilot', badge: 'NEW', icon: <IoDocumentTextOutline/> },
      { href: '/job-alert', label: 'Job Alert', badge: 'NEW', icon: <IoDocumentTextOutline /> },

      { href: '/scope-creep',    label: 'Scope Creep',   badge: 'NEW', icon: <IoShieldCheckmarkOutline /> },
{ href: '/contract-risk',  label: 'Contract Risk',  badge: 'NEW', icon: <IoDocumentTextOutline />   },
      {
        href: '/coach',
        label: 'Message Coach',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        ),
      },
    ],
  },
  {
    section: 'Insights',
    items: [
      {
        href: '/analytics',
        label: 'Win Rate',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
        ),
      },
      {
        href: '/crm',
        label: 'Client CRM',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        ),
      },
    ],
  },
  {
    section: 'Account',
    items: [
      {
        href: '/settings',
        label: 'Settings',
        icon: (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        ),
      },
    ],
  },
]

// ── Logo ───────────────────────────────────────────────────────────────────
function Logo({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5 text-decoration-none no-underline">
      <div className="w-8 h-8 rounded-xl bg-[#1B3FE8] flex items-center justify-center flex-shrink-0">
        <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
          <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
        </svg>
      </div>
      {!collapsed && (
        <span className="font-[--font-poppins] text-[16px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
          Bid<span className="text-[#1B3FE8]">Genius</span>
        </span>
      )}
    </Link>
  )
}

// ── NavItem ────────────────────────────────────────────────────────────────
function NavItem({
  item,
  active,
  collapsed,
}: {
  item: (typeof NAV_ITEMS)[0]['items'][0]
  active: boolean
  collapsed: boolean
}) {
  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={`
        relative flex items-center gap-3 rounded-xl transition-all duration-150 no-underline
        ${collapsed ? 'justify-center px-0 py-2.5 mx-1' : 'px-3 py-2.5'}
        ${active
          ? 'bg-[#EEF2FF] text-[#1B3FE8]'
          : item.highlight
            ? 'bg-[#1B3FE8] text-white hover:bg-[#1635d0]'
            : 'text-[#5A6490] hover:bg-[#F1F3FC] hover:text-[#0A0F2E]'
        }
      `}
    >
      {/* Icon */}
      <span className="flex-shrink-0">{item.icon}</span>

      {/* Label */}
      {!collapsed && (
        <span className="text-[13.5px] font-medium flex-1 leading-none">
          {item.label}
        </span>
      )}

      {/* Badge */}
      {!collapsed && item.badge && (
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#1B3FE8] text-white leading-none">
          {item.badge}
        </span>
      )}

      {/* Active dot when collapsed */}
      {collapsed && active && (
        <span className="absolute right-0.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#1B3FE8]" />
      )}

      {/* Tooltip when collapsed */}
      {collapsed && (
        <div className="
          absolute left-full ml-3 z-50 hidden group-hover:block
          px-2.5 py-1.5 bg-[#0A0F2E] text-white text-[12px] font-medium
          rounded-lg whitespace-nowrap shadow-lg pointer-events-none
        ">
          {item.label}
          {item.badge && (
            <span className="ml-1.5 text-[10px] bg-[#1B3FE8] px-1.5 py-0.5 rounded-full">
              {item.badge}
            </span>
          )}
        </div>
      )}
    </Link>
  )
}

// ── Main Sidebar ───────────────────────────────────────────────────────────
export default function Sidebar() {
  const pathname = usePathname()
  const { user }  = useUser()

  // Persist collapse state in localStorage
  const [collapsed, setCollapsed] = useState(false)
  const [mounted, setMounted]     = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved !== null) setCollapsed(saved === 'true')
  }, [])

  function toggle() {
    setCollapsed(prev => {
      const next = !prev
      localStorage.setItem('sidebar-collapsed', String(next))
      return next
    })
  }

  if (!mounted) return null

  return (
    <aside
      style={{
        width: collapsed ? 64 : 240,
        transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1)',
      }}
      className="
        relative flex flex-col h-screen
        bg-white border-r border-[#E4E8F8]
        flex-shrink-0 overflow-hidden
      "
    >
      {/* ── Top: Logo + toggle ── */}
      <div className={`
        flex items-center border-b border-[#E4E8F8] flex-shrink-0
        ${collapsed ? 'justify-center py-4 px-2' : 'justify-between px-4 py-4'}
      `}>
        <Logo collapsed={collapsed} />

        {/* Toggle button */}
        <button
          onClick={toggle}
          className={`
            w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0
            text-[#9BA5CC] hover:text-[#0A0F2E] hover:bg-[#F1F3FC]
            transition-all duration-150
            ${collapsed ? 'absolute top-4 right-2' : ''}
          `}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            style={{
              transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.22s ease',
            }}
          >
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2">
        {NAV_ITEMS.map((section) => (
          <div key={section.section} className="mb-4">
            {/* Section label */}
            {!collapsed && (
              <p className="
                text-[10px] font-bold uppercase tracking-[0.08em]
                text-[#9BA5CC] px-3 mb-1.5
              ">
                {section.section}
              </p>
            )}
            {collapsed && (
              <div className="h-px bg-[#E4E8F8] mx-2 mb-2" />
            )}

            {/* Items */}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => (
                <div key={item.href} className="group relative">
                  <NavItem
                    item={item}
                    active={
                      item.href === '/dashboard'
                        ? pathname === '/dashboard'
                        : pathname.startsWith(item.href)
                    }
                    collapsed={collapsed}
                  />
                  {/* Tooltip (collapsed only) */}
                  {collapsed && (
                    <div
                      className="
                        absolute left-full top-1/2 -translate-y-1/2 ml-2.5 z-50
                        invisible group-hover:visible opacity-0 group-hover:opacity-100
                        transition-opacity duration-100
                        px-2.5 py-1.5 bg-[#0A0F2E] text-white text-[12px] font-medium
                        rounded-lg whitespace-nowrap shadow-xl pointer-events-none
                      "
                    >
                      {item.label}
                      {item.badge && (
                        <span className="ml-1.5 text-[10px] bg-[#1B3FE8] px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                      {/* Arrow */}
                      <span
                        className="absolute right-full top-1/2 -translate-y-1/2"
                        style={{
                          width: 0, height: 0,
                          borderTop: '5px solid transparent',
                          borderBottom: '5px solid transparent',
                          borderRight: '5px solid #0A0F2E',
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* ── Bottom: Usage + User ── */}
      <div className="flex-shrink-0 border-t border-[#E4E8F8] p-3">

        {/* Usage card — only when expanded */}
        {!collapsed && (
          <div className="mb-3 p-3 bg-[#F8F9FF] rounded-xl border border-[#E4E8F8]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-[#0A0F2E]">Free Plan</span>
              <Link
                href="/settings"
                className="text-[11px] font-bold text-[#1B3FE8] hover:underline no-underline"
              >
                Upgrade
              </Link>
            </div>
            <div className="h-1.5 bg-[#E4E8F8] rounded-full overflow-hidden mb-1.5">
              <div
                className="h-1.5 rounded-full bg-[#1B3FE8] transition-all"
                style={{ width: '33%' }}
              />
            </div>
            <p className="text-[11px] text-[#9BA5CC]">1 of 3 proposals used</p>
          </div>
        )}

        {/* User row */}
        <div className={`
          flex items-center gap-2.5
          ${collapsed ? 'justify-center' : ''}
        `}>
          <UserButton afterSignOutUrl="/" />
          {!collapsed && user && (
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#0A0F2E] truncate leading-tight">
                {user.firstName ?? user.emailAddresses[0]?.emailAddress?.split('@')[0]}
              </p>
              <p className="text-[11px] text-[#9BA5CC] truncate">
                {user.emailAddresses[0]?.emailAddress}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}