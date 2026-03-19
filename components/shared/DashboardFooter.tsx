'use client'

import Link from 'next/link'

const FOOTER_LINKS = [
  { label: 'Help',      href: '/help'      },
  { label: 'Changelog', href: '/changelog' },
  { label: 'Privacy',   href: '/privacy'   },
  { label: 'Terms',     href: '/terms'     },
]

const YEAR = new Date().getFullYear()

export default function DashboardFooter() {
  return (
    <footer className="
      flex-shrink-0 border-t border-[#E4E8F8] bg-white
      px-4 md:px-6 py-3
      flex items-center justify-between gap-4 flex-wrap
    ">
      {/* Left: branding + copyright */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-[#1B3FE8] flex items-center justify-center flex-shrink-0">
          <svg width="11" height="11" viewBox="0 0 22 22" fill="none">
            <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
          </svg>
        </div>
        <span className="text-[12px] text-[#9BA5CC]">
          <span className="font-semibold text-[#5A6490]">BidGenius</span>
          {' '}© {YEAR}
        </span>
      </div>

      {/* Center: status pill */}
      <div className="flex items-center gap-1.5 px-2.5 py-1
        bg-[#E6FAF2] rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00C07A]" />
        <span className="text-[11px] font-medium text-[#00856e]">
          All systems operational
        </span>
      </div>

      {/* Right: links */}
      <nav className="flex items-center gap-1">
        {FOOTER_LINKS.map((link, i) => (
          <span key={link.href} className="flex items-center">
            <Link
              href={link.href}
              className="text-[12px] text-[#9BA5CC] hover:text-[#1B3FE8]
                transition-colors no-underline px-1.5 py-0.5"
            >
              {link.label}
            </Link>
            {i < FOOTER_LINKS.length - 1 && (
              <span className="text-[#E4E8F8] text-[10px]">·</span>
            )}
          </span>
        ))}
      </nav>
    </footer>
  )
}