'use client'

import { useState } from 'react'

const EXAMPLE_MESSAGES = [
  {
    label: 'Extra feature',
    icon: '➕',
    text: 'Hey, while you\'re building the dashboard, can you also add a full reporting module with CSV export, email scheduling, and user permissions? Should be straightforward right?',
  },
  {
    label: 'Endless revisions',
    icon: '✏️',
    text: 'I\'ve reviewed the design again and I think we need to completely redo the color scheme, move all the navigation elements, and change the typography across all 12 pages. Also can we try 3 more layout concepts?',
  },
  {
    label: 'Free support',
    icon: '🆓',
    text: 'The website is live, great work! Quick question — can you monitor it weekly and fix any bugs that come up? Nothing major, just occasional maintenance. Shouldn\'t take you long.',
  },
  {
    label: 'Rush deadline',
    icon: '⚡',
    text: 'Hi, change of plans — we need everything done by Friday (3 days earlier than agreed). Our investors are visiting and we NEED this ready. Can you make it happen?',
  },
]

interface ScopeCreepInputProps {
  onCheck: (message: string, context: string) => void
  isLoading: boolean
}

export default function ScopeCreepInput({ onCheck, isLoading }: ScopeCreepInputProps) {
  const [message,     setMessage]     = useState('')
  const [context,     setContext]     = useState('')
  const [showContext, setShowContext] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    onCheck(message, context)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Example messages */}
      <div>
        <p className="text-[12px] font-semibold text-[#9BA5CC] uppercase tracking-wide mb-2.5">
          Common scope creep — click to load
        </p>
        <div className="grid grid-cols-2 gap-2">
          {EXAMPLE_MESSAGES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => setMessage(ex.text)}
              className={`
                flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left
                transition-all duration-150
                ${message === ex.text
                  ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                  : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:bg-[#EEF2FF]'
                }
              `}
            >
              <span className="text-[15px] shrink-0">{ex.icon}</span>
              <span className="text-[12px] font-medium leading-tight">{ex.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Client message */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[13.5px] font-semibold text-[#0A0F2E]">
            Paste client message
            <span className="text-[#EF4444] ml-0.5">*</span>
          </label>
          <span className="text-[11px] text-[#9BA5CC]">{message.length} chars</span>
        </div>
        <div className={`border rounded-xl transition-all ${message ? 'border-[#1B3FE8] ring-[3px] ring-[#1B3FE8]/08' : 'border-[#E4E8F8]'}`}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste the client message exactly as they sent it — email, Slack, Upwork message, WhatsApp..."
            rows={6}
            required
            className="w-full px-4 py-3.5 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
              outline-none bg-transparent resize-none leading-relaxed rounded-t-xl"
          />
          <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
            <p className="text-[11px] text-[#9BA5CC]">
              Copy-paste verbatim for best detection
            </p>
            {message && (
              <button type="button" onClick={() => setMessage('')}
                className="text-[11px] text-[#9BA5CC] hover:text-[#EF4444] transition-colors">
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Optional project context */}
      <div>
        <button
          type="button"
          onClick={() => setShowContext(!showContext)}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1B3FE8] hover:underline"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {showContext
              ? <><line x1="5" y1="12" x2="19" y2="12"/></>
              : <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>
            }
          </svg>
          {showContext ? 'Hide context' : 'Add project context (recommended for better accuracy)'}
        </button>

        {showContext && (
          <div className="mt-2.5">
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. Agreed scope: 5-page website, 3 revision rounds, $1,500 fixed price, delivery in 2 weeks. We are now in week 2. Client has already used all 3 revisions..."
              rows={3}
              className="w-full px-4 py-3 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC]
                outline-none bg-white border border-[#E4E8F8] rounded-xl resize-none leading-relaxed
                focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all"
            />
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!message.trim() || isLoading}
        className={`
          w-full h-[52px] rounded-xl text-[15px] font-semibold
          flex items-center justify-center gap-2.5
          transition-all duration-200 border-none cursor-pointer
          disabled:cursor-not-allowed
          ${message.trim() && !isLoading
            ? 'bg-[#1B3FE8] text-white shadow-[0_4px_20px_rgba(27,63,232,0.3)] hover:shadow-[0_6px_24px_rgba(27,63,232,0.4)] hover:-translate-y-0.5'
            : 'bg-[#E4E8F8] text-[#9BA5CC]'
          }
        `}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Analyzing message...
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Detect Scope Creep
          </>
        )}
      </button>
    </form>
  )
}