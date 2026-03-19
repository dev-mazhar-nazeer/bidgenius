'use client'

import { useState } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Help Center — BidGenius',
  description: 'Everything you need to get the most out of BidGenius.',
}

const CATEGORIES = [
  {
    icon: '🚀',
    title: 'Getting Started',
    desc: 'Set up your account and generate your first proposal.',
    color: '#1B3FE8',
    bg: '#EEF2FF',
    articles: [
      { title: 'How to create your BidGenius account',                  time: '2 min' },
      { title: 'Generating your first AI proposal',                      time: '3 min' },
      { title: 'Understanding the Free, Pro, and Agency plans',          time: '4 min' },
      { title: 'Upgrading your plan — step by step',                     time: '2 min' },
      { title: 'Setting up your profile and preferences',                time: '3 min' },
    ],
  },
  {
    icon: '🤖',
    title: 'AI Proposals',
    desc: 'Get the best results from the proposal generator.',
    color: '#7C3AED',
    bg: '#F3E8FF',
    articles: [
      { title: 'How to write a strong project brief for better results', time: '4 min' },
      { title: 'Using the Client URL scraper effectively',                time: '3 min' },
      { title: 'Choosing the right platform and service type',            time: '2 min' },
      { title: 'Editing and customizing AI-generated proposals',          time: '3 min' },
      { title: 'Understanding proposal quality scores',                   time: '2 min' },
      { title: 'Why some proposals are better than others',               time: '5 min' },
    ],
  },
  {
    icon: '🎯',
    title: 'Brand Voice',
    desc: 'Train AI to write exactly like you.',
    color: '#00856e',
    bg: '#E6FAF2',
    articles: [
      { title: 'What is Brand Voice and why it matters',                 time: '3 min' },
      { title: 'How to choose the right past proposals to upload',       time: '4 min' },
      { title: 'Understanding tone presets',                             time: '2 min' },
      { title: 'Writing effective custom instructions',                  time: '5 min' },
      { title: 'Retraining your brand voice when your style changes',    time: '2 min' },
    ],
  },
  {
    icon: '📊',
    title: 'Analytics & Tracking',
    desc: 'Understand your win rate and improve it.',
    color: '#14B8A6',
    bg: '#F0FDF4',
    articles: [
      { title: 'Reading your win rate dashboard',                        time: '3 min' },
      { title: 'How to mark proposals as Won, Lost, or Sent',           time: '2 min' },
      { title: 'Understanding AI insights and recommendations',          time: '4 min' },
      { title: 'Using the Job Scanner to filter opportunities',          time: '3 min' },
      { title: 'Interpreting job scores (0–100)',                        time: '2 min' },
    ],
  },
  {
    icon: '📄',
    title: 'Exports & Documents',
    desc: 'Download and share your proposals professionally.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    articles: [
      { title: 'Exporting proposals as PDF',                             time: '2 min' },
      { title: 'Exporting as DOCX (Word) or Excel',                     time: '2 min' },
      { title: 'Understanding the contract generator',                   time: '3 min' },
      { title: 'Using follow-up email sequences',                        time: '4 min' },
      { title: 'Scheduling automated follow-up delivery',                time: '3 min' },
    ],
  },
  {
    icon: '👥',
    title: 'Client CRM',
    desc: 'Manage clients and track your relationships.',
    color: '#EF4444',
    bg: '#FEE2E2',
    articles: [
      { title: 'Adding and managing clients in your CRM',                time: '3 min' },
      { title: 'Tracking earnings per client',                           time: '2 min' },
      { title: 'Using client status labels',                             time: '2 min' },
      { title: 'Searching and filtering your client list',               time: '2 min' },
    ],
  },
  {
    icon: '💳',
    title: 'Billing & Plans',
    desc: 'Subscriptions, payments, and refunds.',
    color: '#F59E0B',
    bg: '#FEF3C7',
    articles: [
      { title: 'How billing works with Lemon Squeezy',                   time: '3 min' },
      { title: 'Receiving payouts via Payoneer or Wise',                 time: '4 min' },
      { title: 'How to cancel your subscription',                        time: '2 min' },
      { title: 'Requesting a refund within 7 days',                      time: '2 min' },
      { title: 'Upgrading from Free to Pro or Agency',                   time: '2 min' },
    ],
  },
  {
    icon: '⚙️',
    title: 'Account & Settings',
    desc: 'Profile, security, and account management.',
    color: '#6366F1',
    bg: '#EEF2FF',
    articles: [
      { title: 'Updating your name and email address',                   time: '2 min' },
      { title: 'Changing your password',                                 time: '2 min' },
      { title: 'Connecting Google to your account',                      time: '2 min' },
      { title: 'Deleting your account and all data',                     time: '3 min' },
      { title: 'What data BidGenius stores and how to export it',        time: '4 min' },
    ],
  },
]

const FAQS = [
  {
    q: 'Why is my proposal generation taking longer than expected?',
    a: 'Proposal generation typically takes 15–30 seconds. If the client URL scraper is enabled, it may take up to 45 seconds while analyzing the website. If generation exceeds 60 seconds, try refreshing and generating again. Very long briefs (over 500 words) can also increase generation time.',
  },
  {
    q: 'The client URL scraper returned an error — what should I do?',
    a: 'Some websites block web scrapers or have slow load times. If you get a scrape error, you can continue without it — the proposal will still be personalized using your brief. Alternatively, copy key information from the client\'s website and paste it directly into the brief field.',
  },
  {
    q: 'My brand voice does not seem to be applied — how do I check?',
    a: 'Go to Brand Voice in the sidebar and verify your voice summary appears. If it is empty, your samples may not have been saved — try retraining with at least one sample over 50 characters. Also check that the "Use Brand Voice" toggle is enabled in the New Proposal form.',
  },
  {
    q: 'I hit the Free plan limit — when does it reset?',
    a: 'Free plan proposal counts reset on the first day of each calendar month. You can also upgrade to Pro at any time to get unlimited proposals immediately.',
  },
  {
    q: 'How do I add team members on the Agency plan?',
    a: 'Agency plan team management is coming in v2.5. Currently, Agency plan users can share access by adding additional users through the Settings page. Formal workspace invitations will be available in the next major update.',
  },
  {
    q: 'My follow-up emails are not sending — how do I troubleshoot?',
    a: 'Ensure you have a valid client email on the proposal and that the scheduled emails show "Pending" status. Follow-ups are processed daily at 9 AM UTC via our Vercel Cron job. Check the Scheduled Emails section in your proposal view for status updates.',
  },
]

export default function HelpPage() {
  const [search, setSearch]         = useState('')
  const [expanded, setExpanded]     = useState<number | null>(0)
  const [activeCategory, setActive] = useState<string | null>(null)

  const filteredCategories = CATEGORIES.filter(cat =>
    search === '' ||
    cat.title.toLowerCase().includes(search.toLowerCase()) ||
    cat.articles.some(a => a.title.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div style={{ fontFamily: 'var(--font-jakarta)', background: '#fff', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #162060 100%)',
        padding: '100px 24px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.25)',
            borderRadius: 100, padding: '5px 14px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00D4AA', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Help Center
            </span>
          </div>
          <h1 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(36px, 5vw, 54px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-1.5px',
            marginBottom: 16, lineHeight: 1.1,
          }}>
            How can we help?
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 36 }}>
            Search our help articles or browse by topic below.
          </p>

          {/* Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: '#fff', borderRadius: 14, padding: '4px 4px 4px 18px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            maxWidth: 520, margin: '0 auto',
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search help articles…"
              style={{
                flex: 1, height: 44, border: 'none', outline: 'none',
                fontSize: 15, color: '#0A0F2E',
                fontFamily: 'var(--font-jakarta)',
                background: 'transparent',
              }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#9BA5CC', padding: '0 8px',
              }}>
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Quick links ── */}
      <div style={{
        background: '#F8F9FF', borderBottom: '1px solid #E4E8F8',
        padding: '16px 24px',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center',
        }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#9BA5CC', textTransform: 'uppercase', letterSpacing: '0.8px', marginRight: 4 }}>
            Quick links
          </span>
          {[
            { label: '🚀 Get Started',    href: '#getting-started' },
            { label: '🤖 AI Proposals',   href: '#ai-proposals'    },
            { label: '💳 Billing',        href: '#billing'         },
            { label: '📧 Contact Support',href: '/#contact'        },
          ].map(l => (
            <a key={l.label} href={l.href} style={{
              fontSize: 12.5, fontWeight: 600, color: '#1B3FE8',
              background: '#EEF2FF', border: '1px solid #C7D4FB',
              borderRadius: 7, padding: '5px 12px',
              textDecoration: 'none', transition: 'all 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#1B3FE8' }
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = '#EEF2FF'}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── Categories grid ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>

        <h2 style={{
          fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700,
          color: '#0A0F2E', marginBottom: 28,
        }}>
          {search ? `Search results for "${search}"` : 'Browse by Topic'}
        </h2>

        {filteredCategories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div style={{ fontSize: 40, marginBottom: 14 }}>🔍</div>
            <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 18, fontWeight: 700, color: '#0A0F2E', marginBottom: 8 }}>
              No results found
            </p>
            <p style={{ fontSize: 14, color: '#5A6490', marginBottom: 20 }}>
              Try a different search term or{' '}
              <a href="/#contact" style={{ color: '#1B3FE8', textDecoration: 'none' }}>contact our support team</a>.
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 20,
          }}>
            {filteredCategories.map(cat => {
              const isOpen = activeCategory === cat.title
              const articles = search
                ? cat.articles.filter(a => a.title.toLowerCase().includes(search.toLowerCase()))
                : cat.articles

              return (
                <div key={cat.title} style={{
                  background: '#fff', border: '1px solid #E4E8F8',
                  borderRadius: 16, overflow: 'hidden',
                  transition: 'box-shadow 0.2s',
                  boxShadow: isOpen ? '0 8px 32px rgba(27,63,232,0.1)' : 'none',
                  ...(isOpen ? { borderColor: '#C7D4FB' } : {}),
                }}>

                  {/* Category header */}
                  <button
                    onClick={() => setActive(isOpen ? null : cat.title)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center',
                      gap: 14, padding: '20px 20px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: cat.bg, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 20,
                    }}>
                      {cat.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{
                        fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700,
                        color: '#0A0F2E', marginBottom: 3,
                      }}>
                        {cat.title}
                      </p>
                      <p style={{ fontSize: 12.5, color: '#5A6490' }}>{cat.desc}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color: cat.color,
                        background: cat.bg, padding: '2px 8px', borderRadius: 5,
                      }}>
                        {articles.length}
                      </span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="#9BA5CC" strokeWidth="2.5" strokeLinecap="round"
                        style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'none' }}>
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </div>
                  </button>

                  {/* Articles list */}
                  {(isOpen || search) && articles.length > 0 && (
                    <div style={{ borderTop: '1px solid #F1F3FC' }}>
                      {articles.map((article, ai) => (
                        <a
                          key={ai}
                          href={`/help/${cat.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/${article.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '12px 20px',
                            borderBottom: ai < articles.length - 1 ? '1px solid #F8F9FF' : 'none',
                            textDecoration: 'none',
                            transition: 'background 0.12s',
                            gap: 10,
                          }}
                          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#F8F9FF'}
                          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                              stroke="#C8D0F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                              <polyline points="14 2 14 8 20 8"/>
                            </svg>
                            <span style={{ fontSize: 13.5, color: '#374151', lineHeight: 1.4 }}>
                              {article.title}
                            </span>
                          </div>
                          <span style={{ fontSize: 11.5, color: '#9BA5CC', whiteSpace: 'nowrap', flexShrink: 0 }}>
                            {article.time}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ── FAQ ── */}
      <div style={{ background: '#F8F9FF', padding: '80px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 28, fontWeight: 800,
            color: '#0A0F2E', marginBottom: 8, letterSpacing: '-0.5px',
          }}>
            Troubleshooting
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', marginBottom: 36, lineHeight: 1.7 }}>
            Solutions to the most common issues.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{
                border: '1px solid',
                borderColor: expanded === i ? '#1B3FE8' : '#E4E8F8',
                borderRadius: 12, overflow: 'hidden',
                transition: 'border-color 0.2s',
                background: '#fff',
              }}>
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', gap: 12,
                    padding: '16px 20px',
                    background: expanded === i ? '#EEF2FF' : '#fff',
                    border: 'none', cursor: 'pointer',
                    textAlign: 'left', transition: 'background 0.2s',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-poppins)', fontSize: 14.5, fontWeight: 600,
                    color: expanded === i ? '#1B3FE8' : '#0A0F2E',
                  }}>
                    {faq.q}
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke={expanded === i ? '#1B3FE8' : '#9BA5CC'}
                    strokeWidth="2.5" strokeLinecap="round"
                    style={{ flexShrink: 0, transform: expanded === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}>
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
                {expanded === i && (
                  <div style={{ padding: '0 20px 18px', background: '#fff' }}>
                    <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.75 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contact support ── */}
      <div style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 26, fontWeight: 800,
            color: '#0A0F2E', marginBottom: 28, textAlign: 'center',
          }}>
            Still need help?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              {
                icon: '📧',
                title: 'Email Support',
                desc: 'Send us a message and we will respond within 4 hours.',
                cta: 'hello@bidgenius.pro',
                href: 'mailto:hello@bidgenius.pro',
                bg: '#EEF2FF', color: '#1B3FE8',
              },
              {
                icon: '📖',
                title: 'Browse Docs',
                desc: 'Full technical documentation for every BidGenius feature.',
                cta: 'View Docs →',
                href: '/docs',
                bg: '#F3E8FF', color: '#7C3AED',
              },
              {
                icon: '💬',
                title: 'WhatsApp Support',
                desc: 'Instant support for Agency plan subscribers.',
                cta: 'Agency Plan Only',
                href: '/pricing',
                bg: '#E6FAF2', color: '#00856e',
              },
            ].map(card => (
              <div key={card.title} style={{
                background: card.bg,
                border: `1px solid ${card.color}25`,
                borderRadius: 16, padding: '24px',
                display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${card.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20,
                }}>
                  {card.icon}
                </div>
                <p style={{
                  fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700,
                  color: '#0A0F2E',
                }}>
                  {card.title}
                </p>
                <p style={{ fontSize: 13.5, color: '#5A6490', lineHeight: 1.65, flex: 1 }}>
                  {card.desc}
                </p>
                <Link href={card.href} style={{
                  fontSize: 13.5, fontWeight: 700, color: card.color,
                  textDecoration: 'none', transition: 'opacity 0.15s',
                  display: 'inline-block',
                }}>
                  {card.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}