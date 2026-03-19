'use client'

import Link from 'next/link'

const CATEGORIES = [
  { label: 'Upwork Tips',       href: '/blog?tab=upwork',      count: 24 },
  { label: 'Fiverr Growth',     href: '/blog?tab=fiverr',      count: 18 },
  { label: 'AI Tools',          href: '/blog?tab=ai',          count: 16 },
  { label: 'Proposals',         href: '/blog?tab=proposals',   count: 22 },
  { label: 'Freelance Strategy',href: '/blog?tab=freelancing', count: 20 },
  { label: 'Income & Rates',    href: '/blog?tab=income',      count: 14 },
  { label: 'Beginners Guide',   href: '/blog?tab=beginners',   count: 12 },
  { label: 'Platforms',         href: '/blog?tab=platforms',   count: 10 },
]

const RECENT = [
  { title: 'How to Write a Winning Upwork Proposal in 2026', slug: 'winning-upwork-proposal-2026', tag: 'Upwork', readTime: '8 min' },
  { title: 'Top 10 AI Tools for Freelancers in 2026',        slug: 'ai-tools-freelancers-2026',    tag: 'AI',     readTime: '12 min' },
  { title: 'From 8% to 34% Win Rate in 30 Days',             slug: 'win-rate-case-study',          tag: 'Strategy', readTime: '6 min' },
  { title: 'How to Price Your Freelance Services in 2026',   slug: 'freelance-pricing-guide-2026', tag: 'Income', readTime: '9 min' },
]

export default function BlogFooter() {
  return (
    <footer style={{
      background: '#F8F9FF',
      borderTop: '1px solid #E4E8F8',
      marginTop: 80,
    }}>

      {/* ── Newsletter banner ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #1B3FE8 100%)',
        padding: '56px 24px',
      }}>
        <div style={{
          maxWidth: 680, margin: '0 auto', textAlign: 'center',
        }}>
          <p style={{
            fontSize: 11, fontWeight: 700, color: '#00D4AA',
            textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 14,
          }}>
            Free Weekly Newsletter
          </p>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(26px, 4vw, 38px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', marginBottom: 14, lineHeight: 1.2,
          }}>
            Get freelance tips that actually win projects
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', marginBottom: 28, lineHeight: 1.7 }}>
            Every week — one actionable strategy, one proposal tip, and one tool recommendation.
            Trusted by 12,400+ freelancers.
          </p>
          <form
            onSubmit={e => e.preventDefault()}
            style={{
              display: 'flex', gap: 10, maxWidth: 460, margin: '0 auto', flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                flex: 1, minWidth: 240, height: 46, padding: '0 16px',
                background: 'rgba(255,255,255,0.1)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 10, outline: 'none',
                fontSize: 14, color: '#fff',
                fontFamily: 'var(--font-jakarta)',
              }}
            />
            <button type="submit" style={{
              height: 46, padding: '0 22px',
              background: '#00D4AA', color: '#0A0F2E',
              border: 'none', borderRadius: 10,
              fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
              cursor: 'pointer', whiteSpace: 'nowrap',
              boxShadow: '0 4px 16px rgba(0,212,170,0.35)',
            }}>
              Subscribe Free
            </button>
          </form>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.28)', marginTop: 12 }}>
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* ── Categories + Recent ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 48,
          marginBottom: 48,
        }}>

          {/* Browse by category */}
          <div>
            <p style={{
              fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
              color: '#0A0F2E', marginBottom: 18,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 3, height: 16, background: '#1B3FE8', display: 'inline-block', borderRadius: 2 }} />
              Browse by Topic
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CATEGORIES.map(cat => (
                <Link key={cat.label} href={cat.href} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontSize: 12.5, fontWeight: 600, color: '#5A6490',
                  background: '#fff', border: '1px solid #E4E8F8',
                  borderRadius: 8, padding: '6px 12px',
                  textDecoration: 'none', transition: 'all 0.15s',
                }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = '#EEF2FF'
                    el.style.color = '#1B3FE8'
                    el.style.borderColor = '#C7D4FB'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = '#fff'
                    el.style.color = '#5A6490'
                    el.style.borderColor = '#E4E8F8'
                  }}
                >
                  {cat.label}
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: '#9BA5CC',
                    background: '#F1F3FC', padding: '1px 6px', borderRadius: 4,
                  }}>
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent posts */}
          <div>
            <p style={{
              fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
              color: '#0A0F2E', marginBottom: 18,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <span style={{ width: 3, height: 16, background: '#00D4AA', display: 'inline-block', borderRadius: 2 }} />
              Recent Articles
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {RECENT.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  textDecoration: 'none',
                }}
                  onMouseEnter={e => {
                    const title = e.currentTarget.querySelector('.post-title') as HTMLElement
                    if (title) title.style.color = '#1B3FE8'
                  }}
                  onMouseLeave={e => {
                    const title = e.currentTarget.querySelector('.post-title') as HTMLElement
                    if (title) title.style.color = '#0A0F2E'
                  }}
                >
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: '#1B3FE8', flexShrink: 0, marginTop: 6,
                  }} />
                  <div>
                    <p className="post-title" style={{
                      fontSize: 13.5, fontWeight: 600, color: '#0A0F2E',
                      lineHeight: 1.45, marginBottom: 4,
                      transition: 'color 0.15s',
                    }}>
                      {post.title}
                    </p>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{
                        fontSize: 10.5, fontWeight: 700, color: '#1B3FE8',
                        background: '#EEF2FF', padding: '2px 7px', borderRadius: 4,
                      }}>
                        {post.tag}
                      </span>
                      <span style={{ fontSize: 11, color: '#9BA5CC' }}>{post.readTime} read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* BidGenius promo */}
          <div style={{
            background: 'linear-gradient(135deg, #0A0F2E, #162060)',
            borderRadius: 16, padding: '28px 24px',
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 30, height: 30, background: '#1B3FE8', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
                  <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                  <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
                </svg>
              </div>
              <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700, color: '#fff' }}>
                Bid<span style={{ color: '#00D4AA' }}>Genius</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
              Stop reading about winning proposals — start generating them. AI creates
              a personalized, winning bid in 60 seconds.
            </p>
            <Link href="/sign-up" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
              padding: '10px 18px', borderRadius: 8,
              fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 700,
            }}>
              Try Free — No Card Needed →
            </Link>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{
          borderTop: '1px solid #E4E8F8', paddingTop: 24,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 12.5, color: '#9BA5CC' }}>
            © 2026 BidGenius Blog · {' '}
            <Link href="/" style={{ color: '#9BA5CC', textDecoration: 'none' }}>Home</Link>
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms',   href: '/terms'   },
              { label: 'Refunds', href: '/refunds' },
            ].map(l => (
              <Link key={l.label} href={l.href} style={{
                fontSize: 12.5, color: '#9BA5CC', textDecoration: 'none',
              }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}