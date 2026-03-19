'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

// ── Types ──────────────────────────────────────────────────
interface Testimonial {
  name: string
  role: string
  platform: string
  avatar: string
  rating: number
  text: string
  earned: string
}

interface FAQ {
  q: string
  a: string
}

// ── Data ───────────────────────────────────────────────────
const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Hamza Tariq',
    role: 'Full-Stack Developer',
    platform: 'Upwork',
    avatar: 'HT',
    rating: 5,
    text: 'I sent 10 proposals before BidGenius and got zero replies. First proposal generated with BidGenius landed me an $800 project. The client URL scraping feature is absolutely magical.',
    earned: '$4,200',
  },
  {
    name: 'Sarah Ahmed',
    role: 'UI/UX Designer',
    platform: 'Fiverr',
    avatar: 'SA',
    rating: 5,
    text: 'I was spending 3 hours per proposal. Now it takes 60 seconds and my win rate went from 8% to 31%. The brand voice training is exactly what I needed — it sounds like ME, not a robot.',
    earned: '$6,800',
  },
  {
    name: 'Ali Raza',
    role: 'Content Writer',
    platform: 'Upwork',
    avatar: 'AR',
    rating: 5,
    text: 'The contract and follow-up emails are automatically generated alongside the proposal. I just generated the proposal — AI handled everything else. Landed 3 new clients this month.',
    earned: '$2,100',
  },
  {
    name: 'Fatima Malik',
    role: 'Digital Marketer',
    platform: 'Freelancer.com',
    avatar: 'FM',
    rating: 5,
    text: 'The job scanner tells me exactly which projects to bid on. I stopped wasting time on low-chance bids. My hourly rate doubled in 2 months because I only chase the right clients now.',
    earned: '$5,400',
  },
  {
    name: 'Usman Khan',
    role: 'Mobile Developer',
    platform: 'Toptal',
    avatar: 'UK',
    rating: 5,
    text: 'The Agency plan lets me manage proposals for my entire team from one dashboard. 5 freelancers, one workspace. BidGenius practically launched my agency for me.',
    earned: '$18,000',
  },
  {
    name: 'Zara Siddiqui',
    role: 'WordPress Developer',
    platform: 'Fiverr',
    avatar: 'ZS',
    rating: 5,
    text: 'As a non-native English speaker, my proposals used to sound awkward and generic. Now they sound professional and convincing. Clients actually compliment my communication style!',
    earned: '$3,300',
  },
]

const FAQS: FAQ[] = [
  {
    q: 'Can I try BidGenius for free?',
    a: 'Absolutely! The Free plan includes 3 proposals per month with no credit card required. Sign up now and generate your first AI proposal in under 60 seconds.',
  },
  {
    q: 'Does it only work for Upwork, or other platforms too?',
    a: 'BidGenius supports 20+ platforms — Upwork, Fiverr, Freelancer.com, Toptal, PeoplePerHour, Guru, Contra, and many more. Platform-specific tone and format adjusts automatically.',
  },
  {
    q: 'How do I receive payment if I am based in Pakistan?',
    a: 'We use Lemon Squeezy which fully supports Pakistan. You can receive payouts via Payoneer or Wise. No US entity or bank account required.',
  },
  {
    q: 'Will the AI proposals sound copy-pasted or generic?',
    a: 'Not at all. Brand voice training learns your unique writing style. Client URL scraping adds deeply personalized content. Every proposal is unique, human-sounding, and written specifically for that client.',
  },
  {
    q: 'What happens with contracts and follow-up emails?',
    a: 'On the Pro plan, a professional freelance contract and a 3-email follow-up sequence are automatically generated alongside every proposal. Just review, edit if needed, and send.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a full refund within the first 7 days for any reason — no questions asked. Simply email hello@bidgenius.pro and we will process it immediately.',
  },
]

const FEATURES = [
  {
    icon: '🧠',
    title: 'AI Proposal Generator',
    desc: 'Paste a client URL or project brief — AI writes a personalized, winning proposal in 60 seconds.',
    color: '#1B3FE8',
    bg: '#EEF2FF',
  },
  {
    icon: '🔍',
    title: 'Client URL Scraper',
    desc: "Analyzes the client's website — extracts pain points, industry, and tone to craft a deeply personalized pitch.",
    color: '#7C3AED',
    bg: '#F3E8FF',
  },
  {
    icon: '🎯',
    title: 'Brand Voice Training',
    desc: 'Upload 3 of your past proposals — AI learns your unique style and writes every future proposal in your voice.',
    color: '#00C07A',
    bg: '#E6FAF2',
  },
  {
    icon: '📄',
    title: 'Contract Generator',
    desc: 'A professional freelance contract is automatically generated alongside every proposal. AI-filled, legally sound.',
    color: '#F59E0B',
    bg: '#FEF3C7',
  },
  {
    icon: '📧',
    title: 'Follow-up Sequences',
    desc: 'A 3-email follow-up sequence is auto-generated for every proposal. The right message at the right time.',
    color: '#EC4899',
    bg: '#FDF2F8',
  },
  {
    icon: '📊',
    title: 'Win Rate Analytics',
    desc: 'Track which proposals win and which lose. AI insights show you exactly how to improve your success rate.',
    color: '#14B8A6',
    bg: '#F0FDF4',
  },
  {
    icon: '🔭',
    title: 'Job Scanner',
    desc: 'Paste any job listing — AI scores it 0–100 and tells you whether it is worth bidding on. Stop wasting bids.',
    color: '#6366F1',
    bg: '#EEF2FF',
  },
  {
    icon: '👥',
    title: 'Client CRM',
    desc: 'Track all your clients, log earnings, manage follow-ups, and organize your entire freelance business in one place.',
    color: '#EF4444',
    bg: '#FEE2E2',
  },
  {
    icon: '📱',
    title: 'PDF + DOCX Export',
    desc: 'Download proposals, contracts, and emails as branded PDFs or Word documents for professional delivery.',
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
]

const STATS = [
  { value: '12,400+', label: 'Freelancers Using BidGenius' },
  { value: '$4.2M+',  label: 'Total Revenue Won by Users' },
  { value: '34%',     label: 'Average Win Rate Increase' },
  { value: '2.1hrs',  label: 'Time Saved Per Proposal' },
]

const BLOG_POSTS = [
  {
    tag: 'Upwork Tips',
    title: 'How to Write a Winning Upwork Proposal in 2026',
    desc: 'The 5 elements every winning proposal must have — and how AI generates them automatically for you.',
    readTime: '8 min',
    slug: 'winning-upwork-proposal-2026',
    color: '#1B3FE8',
    bg: 'linear-gradient(135deg, #0A0F2E, #1B3FE8)',
  },
  {
    tag: 'Freelance Strategy',
    title: 'Top 10 AI Tools for Freelancers in 2026',
    desc: 'A complete guide to the best AI tools for proposals, contracts, invoicing, and client management.',
    readTime: '12 min',
    slug: 'ai-tools-freelancers-2026',
    color: '#00C07A',
    bg: 'linear-gradient(135deg, #065F46, #00D4AA)',
  },
  {
    tag: 'Case Study',
    title: 'How One Developer Went from 8% to 34% Win Rate in 30 Days',
    desc: 'A real case study of a web developer who tripled his win rate using AI-powered proposals.',
    readTime: '6 min',
    slug: 'win-rate-case-study',
    color: '#7C3AED',
    bg: 'linear-gradient(135deg, #4C1D95, #7C3AED)',
  },
]
export function TickerBelt() {
  const ITEMS = [
    { icon: '⚡', text: 'AI Proposals in 60 Seconds'      },
    { icon: '🎯', text: '34% Higher Win Rate'             },
    { icon: '📄', text: 'Auto-Generated Contracts'        },
    { icon: '🔍', text: 'Client URL Scraper'              },
    { icon: '✉️', text: 'Follow-up Email Sequences'       },
    { icon: '🏆', text: '12,400+ Freelancers'             },
    { icon: '💰', text: '$4.2M Revenue Won'               },
    { icon: '🌍', text: '20+ Platforms Supported'         },
    { icon: '🔒', text: '7-Day Money-Back Guarantee'      },
  ]
 
  return (
    <div style={{
      position: 'relative',
      background: '#F4F6FF',
      borderTop: '1px solid #E4E8F8',
      borderBottom: '1px solid #E4E8F8',
      padding: '13px 0',
      overflow: 'hidden',
    }}>
 
      {/* ── Left fade edge ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0,
        width: 160, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to right, #F4F6FF 10%, rgba(244,246,255,0) 100%)',
      }} />
 
      {/* ── Right fade edge ── */}
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0,
        width: 160, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to left, #F4F6FF 10%, rgba(244,246,255,0) 100%)',
      }} />
 
      {/* ── Scrolling track ── */}
      <div
        className="ticker-track"
        style={{ display: 'flex', width: 'max-content', userSelect: 'none' }}
      >
        {[0, 1].map(rep => (
          <div key={rep} style={{ display: 'flex', alignItems: 'center' }}>
            {ITEMS.map((item, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: '#5A6490',
                  padding: '0 26px',
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.1px',
                }}
              >
                {/* Icon */}
                <span style={{ fontSize: 13, lineHeight: 1 }}>{item.icon}</span>
 
                {/* Label */}
                {item.text}
 
                {/* Dot separator */}
                <span style={{
                  display: 'inline-block',
                  width: 3, height: 3,
                  borderRadius: '50%',
                  background: '#BCC5E8',
                  marginLeft: 16,
                  flexShrink: 0,
                }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Scroll animation hook ──────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

// ── Typing animation ───────────────────────────────────────
const TYPING_WORDS = ['Upwork', 'Fiverr', 'Toptal', 'Freelancer', 'PeoplePerHour']

function TypingText() {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting]   = useState(false)

  useEffect(() => {
    const word = TYPING_WORDS[wordIndex]
    const delay = deleting ? 60 : charIndex === word.length ? 1500 : 90

    const timer = setTimeout(() => {
      if (!deleting && charIndex === word.length) {
        setDeleting(true)
      } else if (deleting && charIndex === 0) {
        setDeleting(false)
        setWordIndex(i => (i + 1) % TYPING_WORDS.length)
      } else {
        setCharIndex(i => deleting ? i - 1 : i + 1)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, wordIndex])

  return (
    <span style={{ color: '#00D4AA', display: 'inline-block', minWidth: 200 }}>
      {TYPING_WORDS[wordIndex].slice(0, charIndex)}
      <span style={{
        display: 'inline-block', width: 3, height: '1em',
        background: '#00D4AA', marginLeft: 2,
        animation: 'blink 1s step-end infinite',
        verticalAlign: 'text-bottom',
      }} />
    </span>
  )
}

// ── Star rating ────────────────────────────────────────────
function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i < n ? '#F59E0B' : '#E4E8F8'} stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

// ── Accordion ─────────────────────────────────────────────
function Accordion({ faq, i }: { faq: FAQ; i: number }) {
  const [open, setOpen] = useState(i === 0)
  return (
    <div style={{
      border: '1px solid',
      borderColor: open ? '#1B3FE8' : '#E4E8F8',
      borderRadius: 14, overflow: 'hidden',
      transition: 'border-color 0.2s',
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 22px',
          background: open ? '#EEF2FF' : '#fff',
          border: 'none', cursor: 'pointer',
          transition: 'background 0.2s',
          gap: 12, textAlign: 'left',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 600,
          color: open ? '#1B3FE8' : '#0A0F2E',
        }}>
          {faq.q}
        </span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke={open ? '#1B3FE8' : '#9BA5CC'} strokeWidth="2.5" strokeLinecap="round"
          style={{ flexShrink: 0, transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s' }}>
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>
      {open && (
        <div style={{ padding: '0 22px 18px', background: '#fff' }}>
          <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.75 }}>{faq.a}</p>
        </div>
      )}
    </div>
  )
}

// ── NavBar ─────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: scrolled ? '12px 0' : '20px 0',
      background: scrolled ? 'rgba(10,15,46,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', gap: 20 }}>

        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none', marginRight: 'auto' }}>
          <div style={{
            width: 36, height: 36, background: '#1B3FE8', borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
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

        {/* Desktop links */}
        <div className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {[
            { label: 'Features', href: '#features' },
            { label: 'Pricing',  href: '#pricing'  },
            { label: 'Blog',     href: '/blog'     },
            { label: 'FAQ',      href: '#faq'      },
          ].map(l => (
            <a key={l.label} href={l.href} style={{
              color: 'rgba(255,255,255,0.7)', textDecoration: 'none',
              fontSize: 14, fontWeight: 500, padding: '8px 14px',
              borderRadius: 8, transition: 'all 0.15s',
            }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = '#fff'; (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.08)' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.7)'; (e.target as HTMLElement).style.background = 'transparent' }}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/sign-in" style={{
            color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
            fontSize: 14, fontWeight: 500, padding: '9px 18px',
            borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)',
            transition: 'all 0.15s',
          }}>
            Sign In
          </Link>
          <Link href="/sign-up" style={{
            color: '#0A0F2E', textDecoration: 'none',
            fontSize: 14, fontWeight: 700, padding: '9px 20px',
            borderRadius: 8, background: '#00D4AA',
            transition: 'all 0.2s',
            boxShadow: '0 4px 16px rgba(0,212,170,0.35)',
          }}>
            Try Free →
          </Link>
        </div>
      </div>
    </nav>
  )
}

// ── Section wrapper with scroll reveal ────────────────────
function Section({ children, id, style }: {
  children: React.ReactNode
  id?: string
  style?: React.CSSProperties
}) {
  const { ref, visible } = useScrollReveal()
  return (
    <section id={id} ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(32px)',
      transition: 'opacity 0.7s ease, transform 0.7s ease',
      ...style,
    }}>
      {children}
    </section>
  )
}

// ── Main Page ──────────────────────────────────────────────
export default function HomePage() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactSent, setContactSent] = useState(false)
  const [feedbackRating, setFeedbackRating] = useState(0)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackSent, setFeedbackSent] = useState(false)
  const [testimonialsPage, setTestimonialsPage] = useState(0)
  const TPAGES = Math.ceil(TESTIMONIALS.length / 3)

  function handleContact(e: React.FormEvent) {
    e.preventDefault()
    setContactSent(true)
  }

  function handleFeedback(e: React.FormEvent) {
    e.preventDefault()
    setFeedbackSent(true)
  }

  return (
    <div style={{ fontFamily: 'var(--font-jakarta)', background: '#fff', color: '#0A0F2E', overflowX: 'hidden' }}>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes glow { 0%,100%{opacity:.5} 50%{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .ticker-track { animation: ticker 22s linear infinite; }
        .ticker-track:hover { animation-play-state: paused; }
        .feature-card:hover { transform:translateY(-6px) !important; box-shadow:0 20px 48px rgba(27,63,232,0.14) !important; }
        .feature-card { transition: transform 0.25s ease, box-shadow 0.25s ease !important; }
        .blog-card:hover { transform:translateY(-4px) !important; }
        .blog-card { transition: transform 0.2s ease !important; }
        .nav-desktop-links { display:flex !important; }
        .step-num { font-family: var(--font-poppins); font-size: 72px; font-weight: 800; line-height: 1; }
        @media(max-width:768px){
          .nav-desktop-links{display:none !important;}
          .hero-grid{grid-template-columns:1fr!important}
          .stats-grid{grid-template-columns:1fr 1fr!important}
          .features-grid{grid-template-columns:1fr!important}
          .three-col{grid-template-columns:1fr!important}
          .footer-grid{grid-template-columns:1fr 1fr!important}
        }
        @media(min-width:769px){
          .features-grid{grid-template-columns:repeat(3,1fr)!important}
          .three-col{grid-template-columns:repeat(3,1fr)!important}
          .hero-grid{grid-template-columns:1fr 1fr!important}
          .stats-grid{grid-template-columns:repeat(4,1fr)!important}
          .footer-grid{grid-template-columns:2fr 1fr 1fr 1fr!important}
        }
      `}</style>

      {/* <Navbar /> */}

      {/* ══════════════════════════════════════════════════════ */}
      {/* HERO                                                   */}
      {/* ══════════════════════════════════════════════════════ */}
      <div style={{
        background: '#0A0F2E',
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 100,
        paddingBottom: 120,
      }}>

        {/* ── Subtle radial glow — top left ── */}
        <div style={{
          position: 'absolute', top: -160, left: -120,
          width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(27,63,232,0.18) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        {/* ── Subtle radial glow — bottom right ── */}
        <div style={{
          position: 'absolute', bottom: -80, right: -100,
          width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,170,0.12) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        {/* ── Dot grid ── */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }} />

        {/* ── Thin horizontal line accent ── */}
        <div style={{
          position: 'absolute', top: '42%', left: 0, right: 0,
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(27,63,232,0.15) 30%, rgba(0,212,170,0.1) 70%, transparent)',
          pointerEvents: 'none',
        }} />

        {/* ── Page content ── */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="hero-grid" style={{ display: 'grid', gap: 60, alignItems: 'center' }}>

            {/* LEFT — copy */}
            <div style={{ animation: 'slideUp 0.8s ease both' }}>

              {/* Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(0,212,170,0.1)',
                border: '1px solid rgba(0,212,170,0.25)',
                borderRadius: 100, padding: '6px 16px', marginBottom: 28,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00D4AA', animation: 'glow 2s ease-in-out infinite', display: 'block' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: '#00D4AA', letterSpacing: '0.5px' }}>
                  AI-Powered · 20+ Platforms · Worldwide
                </span>
              </div>

              {/* Headline */}
              <h1 style={{
                fontFamily: 'var(--font-poppins)',
                fontSize: 'clamp(38px, 5vw, 62px)',
                fontWeight: 800, color: '#fff', lineHeight: 1.1,
                letterSpacing: '-1.5px', marginBottom: 24,
              }}>
                Win More Bids on
                <br />
                <TypingText />
                <br />
                <span style={{
                  background: 'linear-gradient(90deg, #1B3FE8 0%, #00D4AA 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  Automatically.
                </span>
              </h1>

              <p style={{
                fontSize: 17, color: 'rgba(255,255,255,0.58)',
                lineHeight: 1.8, maxWidth: 460, marginBottom: 36,
              }}>
                Paste a client URL or project brief — AI generates a personalized
                winning proposal, professional contract, and follow-up email sequence in
                <strong style={{ color: '#00D4AA' }}> 60 seconds</strong>.
              </p>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
                <Link href="/sign-up" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 9,
                  background: '#1B3FE8',
                  color: '#fff', textDecoration: 'none',
                  padding: '15px 30px', borderRadius: 12,
                  fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700,
                  boxShadow: '0 4px 24px rgba(27,63,232,0.5)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                  Start Free — No Card Needed
                </Link>
                <a href="#features" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
                  padding: '15px 26px', borderRadius: 12,
                  fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 600,
                }}>
                  See How It Works
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </div>

              {/* Social proof */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex' }}>
                  {['HT','SA','AR','FM','UK'].map((initials, i) => (
                    <div key={i} style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: `hsl(${i * 55 + 200}, 65%, 52%)`,
                      border: '2px solid #0A0F2E',
                      marginLeft: i === 0 ? 0 : -9,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 700, color: '#fff',
                    }}>
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ display: 'flex', gap: 2, marginBottom: 2 }}>
                    {Array.from({length:5}).map((_,i) => (
                      <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    ))}
                  </div>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
                    <strong style={{ color: 'rgba(255,255,255,0.8)' }}>12,400+</strong> freelancers ·{' '}
                    <strong style={{ color: '#00D4AA' }}>4.9/5</strong> rating
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT — floating card */}
            <div style={{ position: 'relative', animation: 'float 6s ease-in-out infinite' }}>
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 22, padding: 26,
                boxShadow: '0 24px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04) inset',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 34, height: 34, background: '#1B3FE8', borderRadius: 9,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Proposal Generated ✓</p>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)' }}>React Dashboard · Upwork · $1,200</p>
                  </div>
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: 5 }}>
                    {['#EF4444','#F59E0B','#00C07A'].map(c => (
                      <div key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.025)', borderRadius: 10, padding: 14, marginBottom: 16 }}>
                  {[
                    { w: '100%', opacity: 0.18 }, { w: '88%', opacity: 0.08 }, { w: '95%', opacity: 0.08 },
                    { w: '72%', opacity: 0.08 }, { w: '90%', opacity: 0.14 }, { w: '80%', opacity: 0.08 },
                    { w: '62%', opacity: 0.08 },
                  ].map((l, i) => (
                    <div key={i} style={{
                      height: 7, borderRadius: 4, marginBottom: 7,
                      width: l.w, background: `rgba(255,255,255,${l.opacity})`,
                    }} />
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {[
                    { label: 'Words', value: '312'    },
                    { label: 'Score', value: '94/100' },
                    { label: 'Time',  value: '58s'    },
                  ].map(s => (
                    <div key={s.label} style={{
                      background: 'rgba(255,255,255,0.04)', borderRadius: 9,
                      padding: '10px 10px', textAlign: 'center',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}>
                      <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700, color: '#00D4AA' }}>{s.value}</p>
                      <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge — WON */}
              <div style={{
                position: 'absolute', top: -18, right: -16,
                background: 'linear-gradient(135deg, #00C07A, #00D4AA)',
                borderRadius: 10, padding: '9px 14px',
                boxShadow: '0 6px 20px rgba(0,192,122,0.45)',
                animation: 'float2 4s ease-in-out infinite',
                border: '1px solid rgba(255,255,255,0.15)',
              }}>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 12.5, fontWeight: 800, color: '#fff' }}>
                  +$850 WON 🎉
                </p>
              </div>

              {/* Floating badge — Win Rate */}
              <div style={{
                position: 'absolute', bottom: -16, left: -16,
                background: 'rgba(15,22,60,0.92)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(27,63,232,0.35)',
                borderRadius: 10, padding: '10px 16px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                animation: 'float2 5s ease-in-out infinite 0.5s',
              }}>
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', marginBottom: 2 }}>Win Rate</p>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 800, color: '#fff', lineHeight: 1 }}>34% ↑</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ── NO bottom gradient fade — sections transition cleanly via their own backgrounds ── */}

      {/* ══════════════════════════════════════════════════════ */}
      {/* TICKER                                                 */}
      {/* ══════════════════════════════════════════════════════ */}
    <TickerBelt />

      {/* ══════════════════════════════════════════════════════ */}
      {/* STATS                                                  */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="stats-grid" style={{ display: 'grid', gap: 2 }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '40px 20px',
                borderLeft: i > 0 ? '1px solid #E4E8F8' : 'none',
              }}>
                <p style={{
                  fontFamily: 'var(--font-poppins)',
                  fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800,
                  background: 'linear-gradient(135deg, #1B3FE8, #00D4AA)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  marginBottom: 8,
                }}>
                  {s.value}
                </p>
                <p style={{ fontSize: 14, color: '#9BA5CC', fontWeight: 500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* HOW IT WORKS                                          */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section style={{ padding: '100px 24px', background: '#F8F9FF' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 70 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#EEF2FF', borderRadius: 100, padding: '6px 16px', marginBottom: 16,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#1B3FE8', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Simple 3-Step Process
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-poppins)', fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 800, color: '#0A0F2E', letterSpacing: '-1px', marginBottom: 16,
            }}>
              Proposal ready in 60 seconds
            </h2>
            <p style={{ fontSize: 17, color: '#5A6490', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
              Three steps — and your winning proposal, contract, and follow-up emails are ready to send.
            </p>
          </div>

          <div className="three-col" style={{ display: 'grid', gap: 24 }}>
            {[
              {
                num: '01', icon: '📋',
                title: 'Paste Your Brief',
                desc: 'Paste the client\'s Upwork project link or project description. Optionally add their website URL for deeper personalization.',
                color: '#1B3FE8',
              },
              {
                num: '02', icon: '🤖',
                title: 'AI Generates Everything',
                desc: 'AI analyzes the client\'s website, applies your brand voice, and writes a winning proposal plus contract plus follow-up emails in 60 seconds.',
                color: '#00D4AA',
              },
              {
                num: '03', icon: '🏆',
                title: 'Copy, Send & Win',
                desc: 'Preview, edit if needed, and copy in one click. Download as PDF or paste directly into Upwork. Follow-ups are scheduled automatically.',
                color: '#7C3AED',
              },
            ].map((step, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 20, padding: 36,
                border: '1px solid #E4E8F8', position: 'relative', overflow: 'hidden',
              }}>
                <div className="step-num" style={{ color: `${step.color}12`, position: 'absolute', top: -10, right: 20 }}>
                  {step.num}
                </div>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: `${step.color}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26, marginBottom: 20,
                }}>
                  {step.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700, color: '#0A0F2E', marginBottom: 12 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.75 }}>{step.desc}</p>
                <div style={{ width: 40, height: 3, background: step.color, borderRadius: 10, marginTop: 20 }} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* FEATURES                                              */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section id="features" style={{ padding: '100px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 70 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#E6FBF7', borderRadius: 100, padding: '6px 16px', marginBottom: 16,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#00856e', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Everything You Need
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-poppins)', fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 800, color: '#0A0F2E', letterSpacing: '-1px', marginBottom: 16,
            }}>
              Features that <span style={{ color: '#1B3FE8' }}>win more projects</span>
            </h2>
            <p style={{ fontSize: 17, color: '#5A6490', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
              Not just a proposal generator — a complete winning system from client analysis to payment.
            </p>
          </div>

          <div className="features-grid" style={{ display: 'grid', gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card" style={{
                background: '#fff', borderRadius: 18, padding: 28,
                border: '1px solid #E4E8F8', cursor: 'pointer',
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: f.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 24, marginBottom: 18,
                }}>
                  {f.icon}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-poppins)', fontSize: 17, fontWeight: 700,
                  color: '#0A0F2E', marginBottom: 10,
                }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 13.5, color: '#5A6490', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* TESTIMONIALS                                          */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section id="testimonials" style={{ padding: '100px 24px', background: '#0A0F2E', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 70 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.25)',
              borderRadius: 100, padding: '6px 16px', marginBottom: 16,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#00D4AA', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Real Stories
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-poppins)', fontSize: 'clamp(30px, 4vw, 46px)',
              fontWeight: 800, color: '#fff', letterSpacing: '-1px', marginBottom: 16,
            }}>
              Their words. Their earnings.
            </h2>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.5)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
              Over 12,400 freelancers already use BidGenius to win more projects, earn more, and work less.
            </p>
          </div>

          <div className="three-col" style={{ display: 'grid', gap: 20, marginBottom: 40 }}>
            {TESTIMONIALS.slice(testimonialsPage * 3, testimonialsPage * 3 + 3).map((t, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 20, padding: 28,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%', flexShrink: 0,
                    background: `hsl(${i * 80 + 180}, 60%, 50%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color: '#fff',
                  }}>
                    {t.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{t.role} · {t.platform}</p>
                  </div>
                  <div style={{
                    background: 'rgba(0,212,170,0.15)', border: '1px solid rgba(0,212,170,0.3)',
                    borderRadius: 8, padding: '4px 10px',
                  }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: '#00D4AA' }}>{t.earned}</p>
                  </div>
                </div>
                <Stars n={t.rating} />
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, marginTop: 14 }}>
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            {Array.from({ length: TPAGES }).map((_, i) => (
              <button key={i} onClick={() => setTestimonialsPage(i)} style={{
                width: i === testimonialsPage ? 24 : 8,
                height: 8, borderRadius: 4,
                background: i === testimonialsPage ? '#1B3FE8' : 'rgba(255,255,255,0.2)',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s',
              }} />
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* PRICING                                               */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section id="pricing" style={{ padding: '100px 24px', background: '#F8F9FF' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 70 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#EEF2FF', borderRadius: 100, padding: '6px 16px', marginBottom: 16,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#1B3FE8', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Simple Pricing
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-poppins)', fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 800, color: '#0A0F2E', letterSpacing: '-1px', marginBottom: 16,
            }}>
              Start free. Upgrade when ready.
            </h2>
            <p style={{ fontSize: 17, color: '#5A6490', maxWidth: 440, margin: '0 auto', lineHeight: 1.7 }}>
              Full 7-day money-back guarantee. No questions asked.
            </p>
          </div>

          <div className="three-col" style={{ display: 'grid', gap: 24 }}>
            {[
              {
                name: 'Free', price: '$0', period: '/month',
                desc: 'Perfect to try BidGenius',
                features: ['3 proposals / month', 'Basic contract template', 'PDF export', 'Email support'],
                cta: 'Get Started Free', popular: false,
                ctaStyle: { background: '#0A0F2E', color: '#fff' },
              },
              {
                name: 'Pro', price: '$19', period: '/month',
                desc: 'For serious freelancers',
                features: ['Unlimited proposals', 'AI contract generator', '3-email follow-up sequence', 'Brand voice training', 'Job scanner', 'Win rate analytics', 'PDF + DOCX export', 'Priority support'],
                cta: 'Get Pro', popular: true,
                ctaStyle: { background: 'linear-gradient(135deg, #1B3FE8, #2D52F0)', color: '#fff' },
              },
              {
                name: 'Agency', price: '$39', period: '/month',
                desc: 'For teams and agencies',
                features: ['Everything in Pro', 'Up to 5 team members', 'White-label PDFs', 'Full CRM access', 'Advanced analytics', 'WhatsApp priority support'],
                cta: 'Get Agency', popular: false,
                ctaStyle: { background: '#0A0F2E', color: '#fff' },
              },
            ].map((plan, i) => (
              <div key={i} style={{
                background: '#fff',
                border: plan.popular ? '2px solid #1B3FE8' : '1px solid #E4E8F8',
                borderRadius: 24, overflow: 'hidden',
                boxShadow: plan.popular ? '0 8px 48px rgba(27,63,232,0.18)' : 'none',
                transform: plan.popular ? 'scale(1.02)' : 'none',
                position: 'relative',
              }}>
                {plan.popular && (
                  <div style={{
                    background: '#1B3FE8', color: '#fff',
                    textAlign: 'center', padding: '8px 0',
                    fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase',
                  }}>
                    ✦ Most Popular
                  </div>
                )}
                <div style={{ padding: 32 }}>
                  <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 20, fontWeight: 700, color: '#0A0F2E', marginBottom: 4 }}>
                    {plan.name}
                  </p>
                  <p style={{ fontSize: 13, color: '#9BA5CC', marginBottom: 20 }}>{plan.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 28 }}>
                    <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 48, fontWeight: 800, color: '#0A0F2E', lineHeight: 1 }}>
                      {plan.price}
                    </span>
                    <span style={{ fontSize: 14, color: '#9BA5CC' }}>{plan.period}</span>
                  </div>
                  <ul style={{ listStyle: 'none', marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {plan.features.map((f, fi) => (
                      <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                          stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round" style={{ marginTop: 2, flexShrink: 0 }}>
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        <span style={{ fontSize: 13.5, color: '#5A6490' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/sign-up" style={{
                    display: 'block', textAlign: 'center', textDecoration: 'none',
                    padding: '14px 0', borderRadius: 12,
                    fontFamily: 'var(--font-poppins)', fontSize: 14, fontWeight: 700,
                    boxShadow: plan.popular ? '0 6px 24px rgba(27,63,232,0.35)' : 'none',
                    ...plan.ctaStyle,
                  }}>
                    {plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
            {[
              '🔒 Secure payment via Lemon Squeezy',
              '💰 7-day money-back guarantee',
              '💳 Payoneer payout supported',
              '❌ Cancel anytime',
            ].map((t, i) => (
              <span key={i} style={{ fontSize: 13, color: '#5A6490', fontWeight: 500 }}>{t}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* BLOG PREVIEW                                          */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section style={{ padding: '100px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#F3E8FF', borderRadius: 100, padding: '6px 16px', marginBottom: 14,
              }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#7C3AED', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Free Resources
                </span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-poppins)', fontSize: 'clamp(28px, 3.5vw, 40px)',
                fontWeight: 800, color: '#0A0F2E', letterSpacing: '-0.5px',
              }}>
                Learn to win more freelance projects
              </h2>
            </div>
            <Link href="/blog" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              color: '#1B3FE8', textDecoration: 'none', fontSize: 14, fontWeight: 600,
              padding: '10px 20px', border: '1.5px solid #1B3FE8', borderRadius: 10,
            }}>
              View All 100+ Articles →
            </Link>
          </div>

          <div className="three-col" style={{ display: 'grid', gap: 24 }}>
            {BLOG_POSTS.map((post, i) => (
              <Link key={i} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                <article className="blog-card" style={{
                  background: '#fff', borderRadius: 20, overflow: 'hidden',
                  border: '1px solid #E4E8F8',
                }}>
                  <div style={{
                    height: 160, background: post.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
                  }}>
                    <p style={{
                      fontFamily: 'var(--font-poppins)', fontSize: 16, fontWeight: 700,
                      color: '#fff', textAlign: 'center', lineHeight: 1.4,
                    }}>
                      {post.title}
                    </p>
                  </div>
                  <div style={{ padding: '20px 22px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color: post.color,
                        background: `${post.color}15`, padding: '3px 10px', borderRadius: 20,
                      }}>
                        {post.tag}
                      </span>
                      <span style={{ fontSize: 11, color: '#9BA5CC' }}>{post.readTime} read</span>
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-poppins)', fontSize: 16, fontWeight: 700,
                      color: '#0A0F2E', marginBottom: 10, lineHeight: 1.4,
                    }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: 13, color: '#5A6490', lineHeight: 1.65 }}>{post.desc}</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#1B3FE8', marginTop: 14 }}>
                      Read Article →
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* FAQ                                                   */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section id="faq" style={{ padding: '100px 24px', background: '#F8F9FF' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>

          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#FEF3C7', borderRadius: 100, padding: '6px 16px', marginBottom: 16,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#92400e', letterSpacing: '1px', textTransform: 'uppercase' }}>
                FAQ
              </span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-poppins)', fontSize: 'clamp(30px, 4vw, 44px)',
              fontWeight: 800, color: '#0A0F2E', letterSpacing: '-0.5px', marginBottom: 16,
            }}>
              Frequently asked questions
            </h2>
            <p style={{ fontSize: 16, color: '#5A6490', lineHeight: 1.7 }}>
              Everything you need to know before getting started.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {FAQS.map((faq, i) => <Accordion key={i} faq={faq} i={i} />)}
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* FEEDBACK                                              */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section style={{ padding: '100px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#E6FAF2', borderRadius: 100, padding: '6px 16px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00856e', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Share Your Feedback
            </span>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 32, fontWeight: 800,
            color: '#0A0F2E', letterSpacing: '-0.5px', marginBottom: 10,
          }}>
            How are we doing?
          </h2>
          <p style={{ fontSize: 15, color: '#5A6490', marginBottom: 40, lineHeight: 1.7 }}>
            Your feedback helps us make BidGenius better for every freelancer.
          </p>

          {!feedbackSent ? (
            <form onSubmit={handleFeedback} style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <button key={i} type="button" onClick={() => setFeedbackRating(i + 1)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                    <svg width="36" height="36" viewBox="0 0 24 24"
                      fill={i < feedbackRating ? '#F59E0B' : '#E4E8F8'}
                      stroke={i < feedbackRating ? '#F59E0B' : '#D1D5DB'}
                      strokeWidth="1" style={{ transition: 'all 0.15s' }}>
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </button>
                ))}
              </div>
              <textarea
                value={feedbackText}
                onChange={e => setFeedbackText(e.target.value)}
                placeholder="Share your thoughts — features you love, things to improve, or bugs you found..."
                rows={4}
                style={{
                  width: '100%', padding: '16px', fontSize: 14, color: '#0A0F2E',
                  border: '1.5px solid #E4E8F8', borderRadius: 14, outline: 'none',
                  resize: 'none', lineHeight: 1.7, fontFamily: 'var(--font-jakarta)',
                  boxSizing: 'border-box',
                }}
              />
              <button type="submit" disabled={feedbackRating === 0} style={{
                width: '100%', padding: '15px', borderRadius: 12, border: 'none',
                background: feedbackRating > 0 ? '#1B3FE8' : '#E4E8F8',
                color: feedbackRating > 0 ? '#fff' : '#9BA5CC',
                fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700,
                cursor: feedbackRating > 0 ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
              }}>
                Submit Feedback
              </button>
            </form>
          ) : (
            <div style={{
              background: '#E6FAF2', border: '1px solid #00C07A',
              borderRadius: 20, padding: '40px 32px',
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
              <h3 style={{ fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700, color: '#065F46', marginBottom: 8 }}>
                Thank You!
              </h3>
              <p style={{ fontSize: 14, color: '#047857' }}>
                Your feedback has been received. We read every single submission and use it to improve BidGenius.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* CONTACT                                               */}
      {/* ══════════════════════════════════════════════════════ */}
      <Section id="contact" style={{ padding: '100px 24px', background: '#F8F9FF' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>

          <div className="hero-grid" style={{ display: 'grid', gap: 60, alignItems: 'center' }}>

            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#EEF2FF', borderRadius: 100, padding: '6px 16px', marginBottom: 18,
              }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#1B3FE8', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Contact Us
                </span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-poppins)', fontSize: 'clamp(30px, 4vw, 44px)',
                fontWeight: 800, color: '#0A0F2E', letterSpacing: '-0.5px', marginBottom: 18,
              }}>
                Have a question?
                <br />
                <span style={{ color: '#1B3FE8' }}>We are here to help.</span>
              </h2>
              <p style={{ fontSize: 16, color: '#5A6490', lineHeight: 1.8, marginBottom: 36 }}>
                Whether you have a question about features, need technical help, or just want
                to say hello — our team responds within a few hours.
              </p>

              {[
                { icon: '📧', label: 'Email', val: 'hello@bidgenius.pro' },
                { icon: '💬', label: 'WhatsApp Support', val: 'Available on Agency plan' },
                { icon: '⏱️', label: 'Response Time', val: 'Within 4 hours' },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: '#EEF2FF', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 20, flexShrink: 0,
                  }}>
                    {c.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: 12, color: '#9BA5CC', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {c.label}
                    </p>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#0A0F2E' }}>{c.val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <div style={{
              background: '#fff', borderRadius: 24, padding: 40,
              border: '1px solid #E4E8F8',
              boxShadow: '0 8px 32px rgba(27,63,232,0.08)',
            }}>
              {!contactSent ? (
                <form onSubmit={handleContact} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {[
                    { label: 'Your Name', key: 'name', type: 'text', placeholder: 'John Smith' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'john@example.com' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12.5, fontWeight: 600, color: '#0A0F2E', display: 'block', marginBottom: 6 }}>
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        value={contactForm[f.key as keyof typeof contactForm]}
                        onChange={e => setContactForm(p => ({ ...p, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        required
                        style={{
                          width: '100%', height: 44, padding: '0 14px', fontSize: 14,
                          border: '1.5px solid #E4E8F8', borderRadius: 12, outline: 'none',
                          fontFamily: 'var(--font-jakarta)', color: '#0A0F2E', boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 12.5, fontWeight: 600, color: '#0A0F2E', display: 'block', marginBottom: 6 }}>
                      Message
                    </label>
                    <textarea
                      value={contactForm.message}
                      onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      required
                      style={{
                        width: '100%', padding: '12px 14px', fontSize: 14,
                        border: '1.5px solid #E4E8F8', borderRadius: 12, outline: 'none',
                        resize: 'none', fontFamily: 'var(--font-jakarta)', color: '#0A0F2E',
                        lineHeight: 1.7, boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  <button type="submit" style={{
                    width: '100%', height: 50, background: 'linear-gradient(135deg, #1B3FE8, #2D52F0)',
                    color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer',
                    fontFamily: 'var(--font-poppins)', fontSize: 15, fontWeight: 700,
                    boxShadow: '0 6px 24px rgba(27,63,232,0.35)',
                  }}>
                    Send Message →
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: 'var(--font-poppins)', fontSize: 22, fontWeight: 700, color: '#0A0F2E', marginBottom: 10 }}>
                    Message Sent!
                  </h3>
                  <p style={{ fontSize: 14, color: '#5A6490', lineHeight: 1.7 }}>
                    We will get back to you within 4 hours. Thank you for reaching out!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* CTA BANNER                                            */}
      {/* ══════════════════════════════════════════════════════ */}
      <section style={{
        background: 'linear-gradient(135deg, #0A0F2E 0%, #1B3FE8 50%, #0A0F2E 100%)',
        padding: '80px 24px', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-poppins)', fontSize: 'clamp(30px, 5vw, 52px)',
            fontWeight: 800, color: '#fff', letterSpacing: '-1px', marginBottom: 20, lineHeight: 1.15,
          }}>
            Generate your first proposal
            <br />
            <span style={{ color: '#00D4AA' }}>for free — right now</span>
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', marginBottom: 40, lineHeight: 1.7 }}>
            Join 12,400+ freelancers already winning with BidGenius. Your turn.
          </p>
          <Link href="/sign-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 9,
            background: '#00D4AA', color: '#0A0F2E', textDecoration: 'none',
            padding: '18px 36px', borderRadius: 14,
            fontFamily: 'var(--font-poppins)', fontSize: 16, fontWeight: 800,
            boxShadow: '0 8px 32px rgba(0,212,170,0.4)',
          }}>
            Start Free — No Credit Card Required
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </Link>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginTop: 18 }}>
            Free plan · No credit card · Setup in under 2 minutes
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════ */}
      {/* FOOTER                                                */}
      {/* ══════════════════════════════════════════════════════ */}
      <footer style={{ background: '#0A0F2E', padding: '70px 24px 30px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <div className="footer-grid" style={{ display: 'grid', gap: 40, marginBottom: 56 }}>

            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16 }}>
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
                <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 18, fontWeight: 700, color: '#fff' }}>
                  Bid<span style={{ color: '#00D4AA' }}>Genius</span>
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, maxWidth: 260, marginBottom: 24 }}>
                AI-powered proposal generator for freelancers on Upwork, Fiverr, and 20+ platforms worldwide.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                {['T', 'in', 'ig'].map((s, i) => (
                  <a key={i} href="#" style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    fontSize: 11, fontWeight: 700,
                  }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {[
              {
                title: 'Product',
                links: [
                  { label: 'Features',  href: '#features'  },
                  { label: 'Pricing',   href: '#pricing'   },
                  { label: 'Blog',      href: '/blog'      },
                  { label: 'Changelog', href: '/changelog' },
                ],
              },
              {
                title: 'Support',
                links: [
                  { label: 'FAQ',          href: '#faq'     },
                  { label: 'Contact Us',   href: '#contact' },
                  { label: 'Help Center',  href: '/help'    },
                ],
              },
              {
                title: 'Legal',
                links: [
                  { label: 'Privacy Policy',   href: '/privacy'  },
                  { label: 'Terms of Service', href: '/terms'    },
                  { label: 'Refund Policy',    href: '/refunds'  },
                ],
              },
            ].map(col => (
              <div key={col.title}>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: 18 }}>
                  {col.title}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {col.links.map(l => (
                    <Link key={l.label} href={l.href} style={{
                      fontSize: 14, color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                      transition: 'color 0.15s',
                    }}
                      onMouseEnter={e => (e.target as HTMLElement).style.color = '#fff'}
                      onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)'}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.07)',
            paddingTop: 28,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 12,
          }}>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
              © 2026 BidGenius. Built for freelancers worldwide.
            </p>
            <div style={{ display: 'flex', gap: 20 }}>
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
              ].map(l => (
                <Link key={l.label} href={l.href} style={{
                  fontSize: 13, color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
                }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}