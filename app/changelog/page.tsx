export const metadata = {
  title: 'Changelog — BidGenius',
  description: 'Every update, improvement, and new feature shipped to BidGenius.',
}

const RELEASES = [
  {
    version: 'v2.4.0',
    date: 'March 14, 2026',
    type: 'major',
    title: 'Client CRM + Auto Follow-up Scheduler',
    highlights: [
      'Brand new Client CRM — track all clients, earnings, platforms, and notes in one place',
      'Auto follow-up email scheduler — proposals now auto-schedule 3 follow-up emails',
      'Resend integration for branded transactional email delivery',
      'Vercel Cron job for daily follow-up processing at 9 AM UTC',
      'Scheduled emails dashboard inside each proposal view',
    ],
    fixes: [
      'Fixed streaming timeout on very long proposals (1200+ words)',
      'Resolved brand voice retraining not persisting across sessions',
    ],
  },
  {
    version: 'v2.3.0',
    date: 'March 7, 2026',
    type: 'major',
    title: 'Job Scanner + Win Rate Analytics',
    highlights: [
      'Job Scanner — paste any job URL or description, AI scores 0–100 with bid recommendation',
      'Win Rate Analytics — full dashboard with proposal event tracking and AI insights',
      'ProposalStatusUpdater component — update won/lost/sent status directly from proposal view',
      'Service breakdown chart on analytics dashboard',
      'Proposal event logging to Supabase for historical tracking',
    ],
    fixes: [
      'Fixed duplicate proposals appearing after rapid form submissions',
      'Improved streaming reliability on slow connections',
    ],
  },
  {
    version: 'v2.2.0',
    date: 'February 28, 2026',
    type: 'major',
    title: 'Message Coach + Export System',
    highlights: [
      'Message Coach — paste any client message, AI generates 3 ready-to-send response options',
      'Full export system: PDF (@react-pdf/renderer), DOCX (docx library), Excel (xlsx), PNG/JPG (html2canvas)',
      'ExportMenu component with one-click download for all formats',
      'Brand PDF styling with BidGenius branding and user name',
    ],
    fixes: [
      'Fixed @react-pdf/renderer Server Components conflict — moved to serverExternalPackages',
      'Resolved DOCX table formatting on Windows Word versions',
    ],
  },
  {
    version: 'v2.1.0',
    date: 'February 20, 2026',
    type: 'major',
    title: 'Brand Voice Training',
    highlights: [
      'Brand Voice page — paste up to 3 past proposals, AI learns your unique writing style',
      'Tone presets: Professional, Conversational, Assertive, Consultative',
      'Custom instructions field for granular proposal control',
      'Voice summary stored in Supabase, automatically used in all future proposals',
      'Brand voice indicator in the proposal generator form',
    ],
    fixes: [
      'Improved Groq API prompt for more accurate tone extraction',
    ],
  },
  {
    version: 'v2.0.0',
    date: 'February 10, 2026',
    type: 'major',
    title: 'Blog System + Admin Panel',
    highlights: [
      '100 SEO-optimized blog posts added covering Upwork, Fiverr, AI tools, and freelance strategy',
      'Full public blog at /blog with featured carousel, topic filters, and tag system',
      'Admin panel at /admin/blogs — create, edit, publish, and delete posts',
      'Rich text editor powered by Tiptap with image upload, formatting, and link support',
      'Blog image upload to Supabase storage (public-bucket)',
      'Swiper.js carousel for featured posts with custom navigation controls',
    ],
    fixes: [
      'Fixed Tiptap SSR issue — added immediatelyRender: false',
      'Resolved Supabase storage 403 errors on public bucket access',
    ],
  },
  {
    version: 'v1.5.0',
    date: 'January 28, 2026',
    type: 'feature',
    title: 'Contract Generator + Follow-up Emails',
    highlights: [
      'AI contract generator — professional freelance contract auto-generated with every proposal',
      '3-email follow-up sequence generated in parallel with proposals',
      'Contract and email previews in tabbed proposal output view',
      'One-click copy for all generated content',
    ],
    fixes: [],
  },
  {
    version: 'v1.4.0',
    date: 'January 18, 2026',
    type: 'feature',
    title: 'PDF Export + Proposal History',
    highlights: [
      'Branded PDF export for proposals and contracts',
      'Proposals list page with status badges (Draft, Sent, Won, Lost)',
      'Single proposal detail view with full content and follow-up emails',
      'Status update from proposal detail view',
    ],
    fixes: [
      'Fixed proposal list pagination on mobile viewports',
    ],
  },
  {
    version: 'v1.3.0',
    date: 'January 8, 2026',
    type: 'feature',
    title: 'Client URL Scraper',
    highlights: [
      'Client website scraper using Cheerio — extract business name, services, pain points, and tone',
      'Scraped data automatically injected into proposal generation context',
      'URL input field in the New Proposal form with real-time scrape status',
      'Fallback handling for blocked or slow websites',
    ],
    fixes: [],
  },
  {
    version: 'v1.2.0',
    date: 'December 28, 2025',
    type: 'feature',
    title: 'Platform Presets + Streaming',
    highlights: [
      '20+ platform presets (Upwork, Fiverr, Toptal, Freelancer, PeoplePerHour, Guru, and more)',
      'Streaming proposal output via Vercel AI SDK — real-time word-by-word generation',
      'Platform-specific system prompts for tone and format optimization',
      'Service type selector: Web Dev, Design, Writing, Marketing, Mobile, Other',
    ],
    fixes: [],
  },
  {
    version: 'v1.0.0',
    date: 'December 15, 2025',
    type: 'launch',
    title: 'Initial Launch 🚀',
    highlights: [
      'Core AI proposal generator powered by Groq (llama-3.3-70b-versatile)',
      'Clerk authentication with Google and email login',
      'Supabase database with row-level security',
      'Usage limits: Free (3/month), Pro (unlimited), Agency (unlimited + team)',
      'Dashboard with stats, recent proposals, and activity feed',
      'Lemon Squeezy payments with Payoneer payout support',
      'Responsive dashboard layout with collapsible sidebar',
    ],
    fixes: [],
  },
]

const TYPE_CONFIG = {
  major:   { label: 'Major Release', bg: '#EEF2FF', color: '#1B3FE8', dot: '#1B3FE8' },
  feature: { label: 'New Features',  bg: '#E6FAF2', color: '#00856e', dot: '#00C07A' },
  launch:  { label: 'Launch',        bg: '#FEF3C7', color: '#92400e', dot: '#F59E0B' },
  patch:   { label: 'Bug Fixes',     bg: '#FFF7F7', color: '#7F1D1D', dot: '#EF4444' },
} as const

export default function ChangelogPage() {
  return (
    <div style={{ fontFamily: 'var(--font-jakarta)', background: '#fff', minHeight: '100vh' }}>

      {/* ── Header ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)',
        padding: '100px 24px 64px',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(27,63,232,0.25)', border: '1px solid rgba(27,63,232,0.4)',
            borderRadius: 100, padding: '5px 14px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#8BA8FF', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Product Updates
            </span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(36px, 5vw, 56px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-1.5px',
            marginBottom: 16, lineHeight: 1.1,
          }}>
            Changelog
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: 480 }}>
            Every feature shipped, bug fixed, and improvement made to BidGenius.
            We ship fast and often.
          </p>

          {/* Quick stats */}
          <div style={{ display: 'flex', gap: 32, marginTop: 36, flexWrap: 'wrap' }}>
            {[
              { value: `v${RELEASES[0].version}`, label: 'Current Version' },
              { value: RELEASES[0].date,           label: 'Last Updated'   },
              { value: `${RELEASES.length}`,       label: 'Total Releases' },
            ].map(s => (
              <div key={s.label}>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 18, fontWeight: 700, color: '#fff' }}>{s.value}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Timeline ── */}
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '64px 24px 100px' }}>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 20, top: 8, bottom: 0,
            width: 1, background: 'linear-gradient(to bottom, #E4E8F8, transparent)',
            display: 'none',
          }} className="changelog-line" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {RELEASES.map((release, i) => {
              const cfg = TYPE_CONFIG[release.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.feature
              return (
                <article key={release.version} style={{
                  background: '#fff',
                  border: '1px solid #E4E8F8',
                  borderRadius: 20, overflow: 'hidden',
                  boxShadow: i === 0 ? '0 4px 24px rgba(27,63,232,0.08)' : 'none',
                  ...(i === 0 ? { borderColor: '#C7D4FB' } : {}),
                }}>

                  {/* Card header */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '20px 24px',
                    borderBottom: '1px solid #F1F3FC',
                    background: i === 0 ? '#F8F9FF' : '#fff',
                    flexWrap: 'wrap', gap: 12,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      {/* Version badge */}
                      <code style={{
                        fontFamily: 'monospace', fontSize: 14, fontWeight: 700,
                        color: '#1B3FE8', background: '#EEF2FF',
                        padding: '4px 10px', borderRadius: 7,
                        border: '1px solid #C7D4FB',
                      }}>
                        {release.version}
                      </code>
                      {/* Type badge */}
                      <span style={{
                        fontSize: 11, fontWeight: 700,
                        color: cfg.color, background: cfg.bg,
                        padding: '3px 10px', borderRadius: 6,
                        textTransform: 'uppercase', letterSpacing: '0.5px',
                      }}>
                        {cfg.label}
                      </span>
                      {i === 0 && (
                        <span style={{
                          fontSize: 11, fontWeight: 700, color: '#00856e',
                          background: '#E6FAF2', padding: '3px 10px', borderRadius: 6,
                        }}>
                          Latest
                        </span>
                      )}
                    </div>
                    <time style={{ fontSize: 12.5, color: '#9BA5CC', fontWeight: 500 }}>
                      {release.date}
                    </time>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: '24px 24px 28px' }}>
                    <h2 style={{
                      fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700,
                      color: '#0A0F2E', marginBottom: 20, lineHeight: 1.3,
                    }}>
                      {release.title}
                    </h2>

                    {/* Highlights */}
                    {release.highlights.length > 0 && (
                      <div style={{ marginBottom: release.fixes.length > 0 ? 20 : 0 }}>
                        <p style={{
                          fontSize: 11, fontWeight: 700, color: '#9BA5CC',
                          textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 12,
                        }}>
                          What&apos;s New
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {release.highlights.map((item, hi) => (
                            <li key={hi} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round"
                                style={{ flexShrink: 0, marginTop: 2 }}>
                                <polyline points="20 6 9 17 4 12"/>
                              </svg>
                              <span style={{ fontSize: 14, color: '#374151', lineHeight: 1.65 }}>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Fixes */}
                    {release.fixes.length > 0 && (
                      <div>
                        <p style={{
                          fontSize: 11, fontWeight: 700, color: '#9BA5CC',
                          textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 12,
                        }}>
                          Bug Fixes
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                          {release.fixes.map((fix, fi) => (
                            <li key={fi} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                                stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round"
                                style={{ flexShrink: 0, marginTop: 3 }}>
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="12" y1="8" x2="12" y2="12"/>
                                <line x1="12" y1="16" x2="12.01" y2="16"/>
                              </svg>
                              <span style={{ fontSize: 13.5, color: '#6B7280', lineHeight: 1.65 }}>{fix}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* ── Subscribe to updates ── */}
        <div style={{
          marginTop: 64,
          background: '#F8F9FF', border: '1px solid #E4E8F8',
          borderRadius: 20, padding: '36px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 32, marginBottom: 14 }}>🔔</div>
          <h3 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700,
            color: '#0A0F2E', marginBottom: 8,
          }}>
            Get notified about new releases
          </h3>
          <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.7, marginBottom: 24, maxWidth: 380, margin: '0 auto 24px' }}>
            Subscribe to receive an email whenever we ship something new.
          </p>
          <form
            onSubmit={e => e.preventDefault()}
            style={{ display: 'flex', gap: 10, maxWidth: 400, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1, minWidth: 220, height: 44, padding: '0 14px',
                border: '1.5px solid #E4E8F8', borderRadius: 10, outline: 'none',
                fontSize: 14, color: '#0A0F2E', fontFamily: 'var(--font-jakarta)',
              }}
            />
            <button type="submit" style={{
              height: 44, padding: '0 20px',
              background: '#1B3FE8', color: '#fff',
              border: 'none', borderRadius: 10,
              fontFamily: 'var(--font-poppins)', fontSize: 13, fontWeight: 700,
              cursor: 'pointer',
            }}>
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}