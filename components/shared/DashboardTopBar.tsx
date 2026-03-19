'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { supabase } from '@/lib/supabase/client'

// ── Page title map ─────────────────────────────────────────────────────────
const PAGE_TITLES: Record<string, string> = {
  '/dashboard':    'Dashboard',
  '/new-proposal': 'New Proposal',
  '/proposals':    'My Proposals',
  '/scanner':      'Job Scanner',
  '/brand-voice':  'Brand Voice',
  '/coach':        'Message Coach',
  '/analytics':    'Win Rate',
  '/crm':          'Client CRM',
  '/settings':     'Settings',
}

// ── Search result types ────────────────────────────────────────────────────
interface SearchResult {
  id:       string
  type:     'proposal' | 'client' | 'page'
  title:    string
  subtitle: string
  href:     string
  status?:  string
}

const PAGE_SHORTCUTS: SearchResult[] = [
  { id: 'p1', type: 'page', title: 'New Proposal',  subtitle: 'Generate a new AI proposal',  href: '/new-proposal' },
  { id: 'p2', type: 'page', title: 'Job Scanner',   subtitle: 'Scan and score job listings', href: '/scanner'      },
  { id: 'p3', type: 'page', title: 'Brand Voice',   subtitle: 'Train your writing style',    href: '/brand-voice'  },
  { id: 'p4', type: 'page', title: 'Message Coach', subtitle: 'Craft the perfect message',   href: '/coach'        },
  { id: 'p5', type: 'page', title: 'Win Rate',      subtitle: 'View your analytics',         href: '/analytics'    },
  { id: 'p6', type: 'page', title: 'Client CRM',    subtitle: 'Manage your clients',         href: '/crm'          },
  { id: 'p7', type: 'page', title: 'Settings',      subtitle: 'Account & billing settings',  href: '/settings'     },
]

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  won:   { bg: '#E6FAF2', text: '#00856e' },
  lost:  { bg: '#FEE2E2', text: '#EF4444' },
  sent:  { bg: '#EEF2FF', text: '#1B3FE8' },
  draft: { bg: '#F1F3FC', text: '#9BA5CC' },
}

function TypeIcon({ type }: { type: SearchResult['type'] }) {
  if (type === 'proposal') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
    </svg>
  )
  if (type === 'client') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  )
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
    </svg>
  )
}

interface TopbarProps {
  onMenuClick: () => void
}

export default function DashboardTopbar({ onMenuClick }: TopbarProps) {
  const { user } = useUser()
  const pathname = usePathname()
  const router   = useRouter()

  const [query,   setQuery]   = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [open,    setOpen]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [active,  setActive]  = useState(-1)

  const inputRef    = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const pageTitle = Object.entries(PAGE_TITLES).find(
    ([key]) => key === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(key)
  )?.[1] ?? 'Dashboard'

  const hour      = new Date().getHours()
  const greeting  = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const firstName = user?.firstName ?? user?.emailAddresses[0]?.emailAddress?.split('@')[0] ?? ''

  // supabase is a stable module-level singleton — no need in deps array
  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults(PAGE_SHORTCUTS.slice(0, 5))
      setLoading(false)
      return
    }
    setLoading(true)
    const lower = q.toLowerCase()
    try {
      const [proposalsRes, clientsRes] = await Promise.all([
        supabase
          .from('proposals')
          .select('id, title, status, service_type, created_at')
          .ilike('title', `%${q}%`)
          .order('created_at', { ascending: false })
          .limit(5),
        supabase
          .from('clients')
          .select('id, name, platform, status')
          .ilike('name', `%${q}%`)
          .limit(3),
      ])

      const proposalResults: SearchResult[] = (proposalsRes.data ?? []).map(p => ({
        id:       p.id,
        type:     'proposal' as const,
        title:    p.title ?? 'Untitled Proposal',
        subtitle: `${p.service_type ?? 'General'} · ${new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
        href:     `/proposals/${p.id}`,
        status:   p.status,
      }))

      const clientResults: SearchResult[] = (clientsRes.data ?? []).map(c => ({
        id:       c.id,
        type:     'client' as const,
        title:    c.name,
        subtitle: `${c.platform ?? 'Client'} · ${c.status ?? 'Active'}`,
        href:     `/crm`,
      }))

      const pageResults = PAGE_SHORTCUTS.filter(
        p => p.title.toLowerCase().includes(lower) || p.subtitle.toLowerCase().includes(lower)
      )

      setResults([...proposalResults, ...clientResults, ...pageResults].slice(0, 8))
    } catch {
      setResults(PAGE_SHORTCUTS.filter(p => p.title.toLowerCase().includes(lower)))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => search(query), 220)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, search])

  function handleFocus() {
    setOpen(true)
    setActive(-1)
    if (!query) search('')
  }

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current   && !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
        setActive(-1)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive(a => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(a => Math.max(a - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (active >= 0 && results[active]) {
        router.push(results[active].href)
        setOpen(false); setQuery(''); inputRef.current?.blur()
      } else if (query.trim()) {
        router.push(`/proposals?search=${encodeURIComponent(query)}`)
        setOpen(false); setQuery('')
      }
    } else if (e.key === 'Escape') {
      setOpen(false); setQuery(''); inputRef.current?.blur()
    }
  }

  function handleSelect(href: string) {
    router.push(href)
    setOpen(false); setQuery(''); inputRef.current?.blur()
  }

  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
        if (!query) search('')
      }
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [query, search])

  return (
    <header className="h-[57px] flex items-center px-4 md:px-6 gap-4 bg-white border-b border-[#E4E8F8]">

      {/* Mobile hamburger */}
      <button onClick={onMenuClick}
        className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center
          text-[#9BA5CC] hover:text-[#0A0F2E] hover:bg-[#F1F3FC] transition-all flex-shrink-0"
        aria-label="Open menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      {/* Greeting + title — desktop */}
      <div className="hidden md:flex flex-col justify-center flex-shrink-0">
        <p className="text-[11px] text-[#9BA5CC] leading-none">
          {greeting}{firstName ? `, ${firstName}` : ''} 👋
        </p>
        <p className="text-[14px] font-semibold text-[#0A0F2E] leading-tight mt-0.5">
          {pageTitle}
        </p>
      </div>

      {/* Title — mobile */}
      <p className="md:hidden text-[15px] font-semibold text-[#0A0F2E] flex-shrink-0">
        {pageTitle}
      </p>

      {/* Search */}
      <div className="flex-1 relative max-w-[480px] mx-auto md:mx-0 md:ml-6">
        <div className={`
          flex items-center gap-2.5 h-9 px-3 rounded-xl border transition-all duration-150
          ${open
            ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/10 bg-white'
            : 'border-[#E4E8F8] bg-[#F8F9FF] hover:border-[#C7D4FB] hover:bg-white'
          }
        `}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke={open ? '#1B3FE8' : '#9BA5CC'} strokeWidth="2" strokeLinecap="round"
            className="flex-shrink-0 transition-colors">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setActive(-1) }}
            onFocus={handleFocus}
            onKeyDown={handleKeyDown}
            placeholder="Search proposals, clients, pages…"
            className="flex-1 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
              bg-transparent outline-none leading-none"
          />

          {loading && (
            <svg className="animate-spin flex-shrink-0" width="12" height="12"
              viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
          )}

          {query && !loading && (
            <button onClick={() => { setQuery(''); search(''); inputRef.current?.focus() }}
              className="flex-shrink-0 text-[#9BA5CC] hover:text-[#0A0F2E] transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}

          {!open && !query && (
            <kbd className="hidden md:flex items-center gap-0.5 text-[10px] text-[#C0C8E8] font-mono flex-shrink-0">
              <span>⌘</span><span>K</span>
            </kbd>
          )}
        </div>

        {/* Dropdown */}
        {open && (
          <div ref={dropdownRef}
            className="absolute top-[calc(100%+6px)] left-0 right-0 z-[150]
              bg-white border border-[#E4E8F8] rounded-2xl
              shadow-[0_8px_32px_rgba(27,63,232,0.12)] overflow-hidden">

            {results.length === 0 && !loading && (
              <div className="px-4 py-6 text-center">
                <p className="text-[13px] text-[#9BA5CC]">
                  {query ? `No results for "${query}"` : 'Start typing to search…'}
                </p>
              </div>
            )}

            {results.length > 0 && (
              <>
                {results.some(r => r.type === 'proposal') && (
                  <div>
                    <p className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.07em] text-[#9BA5CC]">Proposals</p>
                    {results.filter(r => r.type === 'proposal').map(r => {
                      const idx = results.indexOf(r)
                      const sc  = STATUS_COLORS[r.status ?? 'draft'] ?? STATUS_COLORS.draft
                      return (
                        <button key={r.id} onClick={() => handleSelect(r.href)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors
                            ${active === idx ? 'bg-[#F1F3FC]' : 'hover:bg-[#F8F9FF]'}`}>
                          <span className="text-[#9BA5CC] flex-shrink-0"><TypeIcon type="proposal"/></span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-medium text-[#0A0F2E] truncate">{r.title}</p>
                            <p className="text-[11px] text-[#9BA5CC]">{r.subtitle}</p>
                          </div>
                          {r.status && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                              style={{ background: sc.bg, color: sc.text }}>
                              {r.status}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {results.some(r => r.type === 'client') && (
                  <div>
                    <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.07em] text-[#9BA5CC]">Clients</p>
                    {results.filter(r => r.type === 'client').map(r => {
                      const idx = results.indexOf(r)
                      return (
                        <button key={r.id} onClick={() => handleSelect(r.href)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors
                            ${active === idx ? 'bg-[#F1F3FC]' : 'hover:bg-[#F8F9FF]'}`}>
                          <span className="text-[#9BA5CC] flex-shrink-0"><TypeIcon type="client"/></span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-medium text-[#0A0F2E] truncate">{r.title}</p>
                            <p className="text-[11px] text-[#9BA5CC]">{r.subtitle}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}

                {results.some(r => r.type === 'page') && (
                  <div>
                    <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.07em] text-[#9BA5CC]">Pages</p>
                    {results.filter(r => r.type === 'page').map(r => {
                      const idx = results.indexOf(r)
                      return (
                        <button key={r.id} onClick={() => handleSelect(r.href)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors
                            ${active === idx ? 'bg-[#F1F3FC]' : 'hover:bg-[#F8F9FF]'}`}>
                          <span className="text-[#9BA5CC] flex-shrink-0"><TypeIcon type="page"/></span>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-medium text-[#0A0F2E]">{r.title}</p>
                            <p className="text-[11px] text-[#9BA5CC]">{r.subtitle}</p>
                          </div>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                            stroke="#C0C8E8" strokeWidth="2" strokeLinecap="round">
                            <polyline points="9 18 15 12 9 6"/>
                          </svg>
                        </button>
                      )
                    })}
                  </div>
                )}

                {query && (
                  <div className="border-t border-[#F1F3FC] px-3 py-2.5">
                    <button
                      onClick={() => {
                        router.push(`/proposals?search=${encodeURIComponent(query)}`)
                        setOpen(false); setQuery('')
                      }}
                      className="w-full flex items-center gap-2 text-[12px]
                        text-[#1B3FE8] font-medium hover:underline text-left">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                      </svg>
                      Search all proposals for &ldquo;{query}&rdquo;
                    </button>
                  </div>
                )}
              </>
            )}

            <div className="flex items-center gap-3 px-3 py-2 bg-[#F8F9FF] border-t border-[#F1F3FC]">
              {[
                { key: '↑↓',  label: 'navigate' },
                { key: '↵',   label: 'select'   },
                { key: 'Esc', label: 'close'    },
              ].map(h => (
                <div key={h.key} className="flex items-center gap-1">
                  <kbd className="text-[10px] font-mono text-[#9BA5CC] bg-white
                    border border-[#E4E8F8] px-1.5 py-0.5 rounded">{h.key}</kbd>
                  <span className="text-[10px] text-[#C0C8E8]">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto flex-shrink-0">

        <Link href="/new-proposal"
          className="hidden sm:flex items-center gap-2 h-8 px-3 rounded-lg
            bg-[#1B3FE8] text-white text-[12.5px] font-semibold
            hover:bg-[#1635d0] transition-colors no-underline">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Proposal
        </Link>

        <Link href="/new-proposal"
          className="sm:hidden w-8 h-8 rounded-lg flex items-center justify-center
            bg-[#1B3FE8] text-white hover:bg-[#1635d0] transition-colors no-underline"
          aria-label="New Proposal">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </Link>

        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center
            text-[#9BA5CC] hover:text-[#0A0F2E] hover:bg-[#F1F3FC] transition-all"
          title="Notifications — coming soon"
          aria-label="Notifications">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full
            bg-[#00C07A] ring-2 ring-white" />
        </button>

        <div className="hidden md:flex items-center gap-2 pl-1">
          <div className="text-right">
            <p className="text-[12.5px] font-semibold text-[#0A0F2E] leading-tight">
              {user?.firstName ?? user?.emailAddresses[0]?.emailAddress?.split('@')[0] ?? 'User'}
            </p>
            <p className="text-[10.5px] text-[#9BA5CC] leading-tight">
              {user?.emailAddresses[0]?.emailAddress ?? ''}
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}