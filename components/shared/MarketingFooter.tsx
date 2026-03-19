'use client'

import Link from 'next/link'

const FOOTER_LINKS = {
  Product: [
    { label: 'Features',     href: '/#features'  },
    { label: 'Pricing',      href: '/#pricing'   },
    { label: 'Blog',         href: '/blog'        },
    { label: 'Changelog',    href: '/changelog'   },
    { label: 'Help Center',  href: '/help'        },
  ],
  Company: [
    { label: 'About',        href: '/about'       },
    { label: 'Contact Us',   href: '/#contact'    },
    { label: 'Affiliates',   href: '/affiliates'  },
  ],
  Legal: [
    { label: 'Privacy Policy',    href: '/privacy'   },
    { label: 'Terms of Service',  href: '/terms'     },
    { label: 'Refund Policy',     href: '/refunds'   },
    { label: 'Cookie Policy',     href: '/cookies'   },
  ],
}

const PLATFORMS = ['Upwork', 'Fiverr', 'Toptal', 'Freelancer', 'PeoplePerHour', 'Guru', 'Contra']

export default function MarketingFooter() {
  return (
    <footer style={{
      background: '#0A0F2E',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>

      {/* ── Top band ── */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '20px 24px',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Works on
            </span>
            {PLATFORMS.map(p => (
              <span key={p} style={{
                fontSize: 11.5, fontWeight: 600, color: 'rgba(255,255,255,0.45)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 6, padding: '3px 10px',
              }}>
                {p}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#00C07A' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 48,
          marginBottom: 56,
        }}>

          {/* Brand column */}
          <div style={{ gridColumn: 'span 2' }}>
            {/* Logo */}
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none', marginBottom: 18 }}>
              <div style={{
                width: 36, height: 36, background: '#1B3FE8', borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                  <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                  <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 17, fontWeight: 700, color: '#fff' }}>
                Bid<span style={{ color: '#00D4AA' }}>Genius</span>
              </span>
            </Link>

            <p style={{
              fontSize: 13.5, color: 'rgba(255,255,255,0.42)',
              lineHeight: 1.8, maxWidth: 260, marginBottom: 24,
            }}>
              AI-powered proposal generator for freelancers on Upwork, Fiverr, and 20+ platforms worldwide.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
              {[
                {
                  label: 'Twitter / X',
                  href: 'https://twitter.com/bidgenius',
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  href: 'https://linkedin.com/company/bidgenius',
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  href: '#',
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  ),
                },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  title={s.label}
                  style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.45)', textDecoration: 'none',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(27,63,232,0.3)'
                    el.style.color = '#fff'
                    el.style.borderColor = 'rgba(27,63,232,0.5)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(255,255,255,0.05)'
                    el.style.color = 'rgba(255,255,255,0.45)'
                    el.style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
                Weekly freelance tips
              </p>
              <form
                onSubmit={e => e.preventDefault()}
                style={{ display: 'flex', gap: 6 }}
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={{
                    flex: 1, height: 38, padding: '0 12px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8, outline: 'none',
                    fontSize: 13, color: '#fff',
                    fontFamily: 'var(--font-jakarta)',
                  }}
                />
                <button type="submit" style={{
                  height: 38, padding: '0 16px',
                  background: '#1B3FE8', color: '#fff',
                  border: 'none', borderRadius: 8,
                  fontSize: 12, fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'var(--font-poppins)',
                  whiteSpace: 'nowrap',
                }}>
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <p style={{
                fontSize: 11, fontWeight: 700,
                color: 'rgba(255,255,255,0.28)',
                textTransform: 'uppercase', letterSpacing: '1.2px',
                marginBottom: 18,
              }}>
                {title}
              </p>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {links.map(l => (
                  <Link key={l.label} href={l.href} style={{
                    fontSize: 13.5, color: 'rgba(255,255,255,0.48)',
                    textDecoration: 'none', transition: 'color 0.15s',
                    display: 'inline-block',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.48)'}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: 28,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.28)' }}>
              © 2026 BidGenius. Built for freelancers worldwide.
            </p>
            <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.18)' }}>·</span>
            <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.28)' }}>
              Payments by{' '}
              <a href="https://lemonsqueezy.com" target="_blank" rel="noopener noreferrer"
                style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>
                Lemon Squeezy
              </a>
            </p>
          </div>
          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { label: 'Privacy', href: '/privacy'  },
              { label: 'Terms',   href: '/terms'    },
              { label: 'Refunds', href: '/refunds'  },
            ].map(l => (
              <Link key={l.label} href={l.href} style={{
                fontSize: 12.5, color: 'rgba(255,255,255,0.28)',
                textDecoration: 'none', transition: 'color 0.15s',
              }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.28)'}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}