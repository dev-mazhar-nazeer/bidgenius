'use client'

import Link from 'next/link'

interface RelatedPost {
  title:     string
  slug:      string
  tags?:     string[]
  read_time?: number
}

interface BlogDetailFooterProps {
  currentSlug?:  string
  currentTitle?: string
  authorName?:   string
  tags?:         string[]
  relatedPosts?: RelatedPost[]   // ← passed from parent page with real DB posts
}

export default function BlogDetailFooter({
  currentSlug,
  currentTitle,
  authorName   = 'BidGenius Team',
  tags         = [],
  relatedPosts = [],
}: BlogDetailFooterProps) {

  const postUrl = `https://bidgenius.pro/blog/${currentSlug ?? ''}`

  const shareLinks = [
    {
      label: 'Share on X',
      href:  `https://twitter.com/intent/tweet?text=${encodeURIComponent(currentTitle ?? '')}&url=${encodeURIComponent(postUrl)}`,
      bg: '#000', color: '#fff',
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      // shareArticle format supports title + summary — fixes empty LinkedIn post
      label: 'Share on LinkedIn',
      href:  `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(currentTitle ?? '')}&summary=${encodeURIComponent('Read this on BidGenius Blog')}&source=BidGenius`,
      bg: '#0077B5', color: '#fff',
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
    },
    {
      label: 'Share on Facebook',
      href:  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
      bg: '#1877F2', color: '#fff',
      icon: (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
    },
  ]

  return (
    <footer style={{ fontFamily: 'var(--font-jakarta)' }}>

      {/* ══ Inner wrapper for narrow sections ══ */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>

        {/* Tags */}
        {tags.length > 0 && (
          <div style={{
            borderTop: '1px solid #E4E8F8',
            padding: '22px 0',
            display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
          }}>
            <span style={{
              fontSize: 11, fontWeight: 700, color: '#9BA5CC',
              textTransform: 'uppercase', letterSpacing: '0.8px',
            }}>
              Tags
            </span>
            {tags.map(tag => (
              <Link key={tag} href={`/blog?tab=${tag.toLowerCase()}`} style={{
                fontSize: 12.5, fontWeight: 600, color: '#5A6490',
                background: '#F1F3FC', border: '1px solid #E4E8F8',
                borderRadius: 6, padding: '4px 12px',
                textDecoration: 'none', transition: 'all 0.15s',
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#EEF2FF'; el.style.color = '#1B3FE8' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#F1F3FC'; el.style.color = '#5A6490' }}
              >
                {tag}
              </Link>
            ))}
          </div>
        )}

        {/* Share strip */}
        <div style={{
          background: '#F8F9FF', border: '1px solid #E4E8F8', borderRadius: 14,
          padding: '16px 20px', marginBottom: 32,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#0A0F2E', margin: 0 }}>
            Found this helpful? Share it with fellow freelancers.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {shareLinks.map(s => (
              <a key={s.label} href={s.href}
                target="_blank" rel="noopener noreferrer" title={s.label}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  background: s.bg, color: s.color, textDecoration: 'none',
                  padding: '8px 14px', borderRadius: 8,
                  fontSize: 12.5, fontWeight: 600, transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.82'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
              >
                {s.icon}
                <span className="share-btn-label">{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Author card */}
        <div style={{
          display: 'flex', gap: 18, alignItems: 'flex-start',
          padding: '28px 0', borderTop: '1px solid #E4E8F8',
          borderBottom: '1px solid #E4E8F8', marginBottom: 0,
        }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, #1B3FE8, #00D4AA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: '#fff',
            fontFamily: 'var(--font-poppins)',
          }}>
            {authorName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#9BA5CC', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 4 }}>
              Written by
            </p>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700, color: '#0A0F2E', marginBottom: 6 }}>
              {authorName}
            </p>
            <p style={{ fontSize: 13.5, color: '#5A6490', lineHeight: 1.7, maxWidth: 460 }}>
              The BidGenius team writes actionable guides to help freelancers win more
              projects, earn more, and build sustainable businesses on platforms like
              Upwork and Fiverr.
            </p>
          </div>
        </div>
      </div>

      {/* ══ CTA — full bleed dark banner ══ */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)',
        padding: '48px 24px', margin: '40px 0 0',
      }}>
        <div style={{
          maxWidth: 760, margin: '0 auto',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 28, flexWrap: 'wrap',
        }}>
          <div>
            <p style={{
              fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 800,
              color: '#fff', marginBottom: 8, lineHeight: 1.2,
            }}>
              Ready to put this into practice?
            </p>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 380 }}>
              Generate a winning proposal in 60 seconds — personalized to your
              client, written in your voice. Free to start.
            </p>
          </div>
          <Link href="/sign-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
            padding: '14px 26px', borderRadius: 10, whiteSpace: 'nowrap',
            fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
            boxShadow: '0 4px 16px rgba(0,212,170,0.35)',
          }}>
            Try BidGenius Free →
          </Link>
        </div>
      </div>

      {/* ══ Related posts ══ */}
      {relatedPosts.length > 0 && (
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 16px' }}>
          <h3 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 18, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 20,
          }}>
            Continue reading
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
          }}>
            {relatedPosts.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} style={{
                display: 'flex', flexDirection: 'column', gap: 8,
                padding: '18px 20px', borderRadius: 14,
                border: '1px solid #E4E8F8', background: '#fff',
                textDecoration: 'none', transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = '#C7D4FB'
                  el.style.boxShadow = '0 6px 20px rgba(27,63,232,0.08)'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = '#E4E8F8'
                  el.style.boxShadow = 'none'
                  el.style.transform = 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {post.tags?.[0] && (
                    <span style={{
                      fontSize: 11, fontWeight: 700, color: '#1B3FE8',
                      background: '#EEF2FF', padding: '2px 8px', borderRadius: 5,
                    }}>
                      {post.tags[0]}
                    </span>
                  )}
                  {post.read_time && (
                    <span style={{ fontSize: 11, color: '#9BA5CC' }}>
                      {post.read_time} min read
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#0A0F2E', lineHeight: 1.45, margin: 0 }}>
                  {post.title}
                </p>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#1B3FE8', marginTop: 4 }}>
                  Read Article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ══ Bottom bar ══ */}
      <div style={{
        maxWidth: 760, margin: '0 auto',
        padding: '20px 24px 40px',
        borderTop: '1px solid #E4E8F8', marginTop: 32,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
      }}>
        <Link href="/blog" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontSize: 13.5, fontWeight: 600, color: '#5A6490', textDecoration: 'none',
        }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#1B3FE8'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#5A6490'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          All Articles
        </Link>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Link href="/"        style={{ fontSize: 12.5, color: '#9BA5CC', textDecoration: 'none' }}>Home</Link>
          <Link href="/privacy" style={{ fontSize: 12.5, color: '#9BA5CC', textDecoration: 'none' }}>Privacy</Link>
          <Link href="/terms"   style={{ fontSize: 12.5, color: '#9BA5CC', textDecoration: 'none' }}>Terms</Link>
          <span style={{ fontSize: 12, color: '#C8D0F0' }}>© 2026 BidGenius</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) { .share-btn-label { display: none; } }
      `}</style>
    </footer>
  )
}