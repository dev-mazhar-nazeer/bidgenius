'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { UserButton } from '@clerk/nextjs'

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Pricing',  href: '/#pricing'  },
  { label: 'Blog',     href: '/blog'      },
  { label: 'Help',     href: '/help'      },
]

export default function MarketingHeader() {
  const [scrolled,   setScrolled  ] = useState(false)
  const [menuOpen,   setMenuOpen  ] = useState(false)
  const { isSignedIn, user, isLoaded } = useUser()
  const pathname = usePathname()

  // Determine if we are on a dark-hero page (home) vs a light page
  const isDarkHero = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Base styles depend on whether we are over a dark hero or a light page
  const solidBg    = isDarkHero ? 'rgba(10,15,46,0.97)' : '#ffffff'
  const transparentBg = isDarkHero ? 'transparent' : '#ffffff'
  const bg         = scrolled ? solidBg : transparentBg
  const border     = scrolled
    ? isDarkHero ? '1px solid rgba(255,255,255,0.07)' : '1px solid #E4E8F8'
    : isDarkHero ? 'none' : '1px solid #E4E8F8'
  const linkColor  = isDarkHero && !scrolled ? 'rgba(255,255,255,0.72)' : '#5A6490'
  const logoColor  = isDarkHero && !scrolled ? '#fff' : '#0A0F2E'

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '10px 0' : '18px 0',
        background: bg,
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: border,
        transition: 'all 0.3s ease',
        boxShadow: scrolled && !isDarkHero ? '0 1px 12px rgba(10,15,46,0.06)' : 'none',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          padding: '0 24px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>

          {/* ── Logo ── */}
          <Link href="/" style={{
            display: 'flex', alignItems: 'center', gap: 9,
            textDecoration: 'none', marginRight: 'auto',
          }}>
            <div style={{
              width: 34, height: 34, background: '#1B3FE8', borderRadius: 9,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
                <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.2"
                  strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.2"
                  strokeLinecap="round"/>
                <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
              </svg>
            </div>
            <span style={{
              fontFamily: 'var(--font-poppins)', fontSize: 16.5, fontWeight: 700,
              color: logoColor, letterSpacing: '-0.3px', transition: 'color 0.3s',
            }}>
              Bid<span style={{ color: '#00D4AA' }}>Genius</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="mkt-desktop-nav">
            {NAV_LINKS.map(l => {
              const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href.split('#')[0]))
              return (
                <Link key={l.label} href={l.href} style={{
                  fontSize: 13.5, fontWeight: 500,
                  color: active ? '#1B3FE8' : linkColor,
                  textDecoration: 'none',
                  padding: '7px 13px', borderRadius: 8,
                  transition: 'all 0.15s',
                  background: active ? (isDarkHero && !scrolled ? 'rgba(27,63,232,0.15)' : '#EEF2FF') : 'transparent',
                }}
                  onMouseEnter={e => {
                    if (!active) {
                      (e.currentTarget as HTMLElement).style.color = '#1B3FE8'
                      ;(e.currentTarget as HTMLElement).style.background = isDarkHero && !scrolled ? 'rgba(255,255,255,0.08)' : '#F1F3FC'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      (e.currentTarget as HTMLElement).style.color = linkColor
                      ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                    }
                  }}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          {/* ── Auth area ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 8 }} className="mkt-desktop-nav">
            {!isLoaded ? (
              /* skeleton */
              <div style={{ width: 120, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.08)' }} />
            ) : isSignedIn ? (
              /* ── Logged in state ── */
              <>
                <Link href="/dashboard" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: '#1B3FE8', color: '#fff', textDecoration: 'none',
                  padding: '8px 16px', borderRadius: 8,
                  fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 600,
                  boxShadow: '0 3px 12px rgba(27,63,232,0.3)',
                  transition: 'all 0.15s',
                }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <rect x="3" y="3" width="7" height="7"/>
                    <rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/>
                  </svg>
                  Dashboard
                </Link>
                <UserButton
                  appearance={{ elements: { avatarBox: 'w-8 h-8' } }}
                />
              </>
            ) : (
              /* ── Logged out state ── */
              <>
                <Link href="/sign-in" style={{
                  fontSize: 13.5, fontWeight: 500,
                  color: linkColor,
                  textDecoration: 'none',
                  padding: '8px 14px', borderRadius: 8,
                  border: isDarkHero && !scrolled
                    ? '1px solid rgba(255,255,255,0.2)'
                    : '1px solid #E4E8F8',
                  transition: 'all 0.15s',
                }}>
                  Sign In
                </Link>
                <Link href="/sign-up" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
                  padding: '8px 18px', borderRadius: 8,
                  fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 700,
                  boxShadow: '0 3px 12px rgba(0,212,170,0.3)',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                }}>
                  Try Free
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="mkt-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            style={{
              display: 'none', width: 36, height: 36,
              alignItems: 'center', justifyContent: 'center',
              background: 'none', border: 'none', cursor: 'pointer',
              color: isDarkHero && !scrolled ? '#fff' : '#0A0F2E',
            }}
            aria-label="Menu"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>

        {/* ── Mobile menu ── */}
        {menuOpen && (
          <div style={{
            background: '#fff',
            borderTop: '1px solid #E4E8F8',
            padding: '16px 24px 20px',
            boxShadow: '0 8px 32px rgba(10,15,46,0.1)',
          }}>
            {NAV_LINKS.map(l => (
              <Link key={l.label} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block', padding: '12px 0',
                  fontSize: 15, fontWeight: 500, color: '#0A0F2E',
                  textDecoration: 'none',
                  borderBottom: '1px solid #F1F3FC',
                }}>
                {l.label}
              </Link>
            ))}
            <div style={{ paddingTop: 16, display: 'flex', gap: 10 }}>
              {isSignedIn ? (
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} style={{
                  flex: 1, textAlign: 'center',
                  background: '#1B3FE8', color: '#fff', textDecoration: 'none',
                  padding: '11px', borderRadius: 8,
                  fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 600,
                }}>
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/sign-in" onClick={() => setMenuOpen(false)} style={{
                    flex: 1, textAlign: 'center',
                    border: '1.5px solid #E4E8F8', color: '#0A0F2E', textDecoration: 'none',
                    padding: '11px', borderRadius: 8,
                    fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 600,
                  }}>
                    Sign In
                  </Link>
                  <Link href="/sign-up" onClick={() => setMenuOpen(false)} style={{
                    flex: 1, textAlign: 'center',
                    background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
                    padding: '11px', borderRadius: 8,
                    fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
                  }}>
                    Try Free →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 768px) {
          .mkt-desktop-nav { display: none !important; }
          .mkt-hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  )
}