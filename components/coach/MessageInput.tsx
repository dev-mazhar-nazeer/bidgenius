'use client'

import { useState } from 'react'

const QUICK_SCENARIOS = [
  { label: 'Price too high',    icon: '💰', text: 'Your rate is too expensive. Other freelancers are offering the same for much less. Can you lower your price?' },
  { label: 'Gone silent',       icon: '👻', text: 'Hi, just following up on the proposal I sent 5 days ago. Wanted to check if you had any questions.' },
  { label: 'Extra work',        icon: '➕', text: 'Hey, while you are at it can you also add a blog section and a contact form? Should not take long right?' },
  { label: 'Wants revision',    icon: '✏️', text: 'This is not what I had in mind. I need you to redo the whole design. The colors are wrong and layout needs to change.' },
  { label: 'Payment delay',     icon: '⏰', text: 'Invoice received. We will process it next month when budget opens up. Hope that is okay.' },
  { label: 'Chose someone else', icon: '❌', text: 'Thanks for your proposal but we decided to go with another freelancer. The price was more competitive.' },
]

interface MessageInputProps {
  onAnalyze: (message: string, context: string) => void
  isLoading: boolean
}

export default function MessageInput({ onAnalyze, isLoading }: MessageInputProps) {
  const [message, setMessage]   = useState('')
  const [context, setContext]   = useState('')
  const [showContext, setShowContext] = useState(false)

  function handleQuickScenario(text: string) {
    setMessage(text)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    onAnalyze(message, context)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Quick scenarios */}
      <div>
        <p className="text-[12px] font-semibold text-[#9BA5CC] uppercase tracking-wide mb-2.5">
          Common situations — click to load
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {QUICK_SCENARIOS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => handleQuickScenario(s.text)}
              className={`
                flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left
                transition-all duration-150 cursor-pointer
                ${message === s.text
                  ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                  : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:bg-[#EEF2FF]'
                }
              `}
            >
              <span className="text-[15px] shrink-0">{s.icon}</span>
              <span className="text-[12px] font-medium leading-tight">{s.label}</span>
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
            placeholder="Paste exactly what the client said — email, chat message, Upwork message..."
            rows={5}
            required
            className="w-full px-4 py-3.5 text-[13.5px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent resize-none leading-relaxed rounded-t-xl"
          />
          <div className="flex items-center justify-between px-4 py-2 border-t border-[#E4E8F8] bg-[#F8F9FF] rounded-b-xl">
            <p className="text-[11px] text-[#9BA5CC]">
              Copy-paste verbatim for best results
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

      {/* Optional context */}
      <div>
        <button
          type="button"
          onClick={() => setShowContext(!showContext)}
          className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1B3FE8] hover:underline"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          {showContext ? 'Hide context' : 'Add context (optional — for better advice)'}
        </button>

        {showContext && (
          <div className="mt-2.5">
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. This is a $2000 web project, we agreed on 3 pages, I delivered on time, client has been difficult throughout..."
              rows={3}
              className="w-full px-4 py-3 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-white border border-[#E4E8F8] rounded-xl resize-none leading-relaxed focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08 transition-all"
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
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Analyzing message...
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Get Coaching Advice
          </>
        )}
      </button>

    </form>
  )
}