'use client'

import { useState } from 'react'
import type { FollowupEmail } from '@/types'

type Tab = 'proposal' | 'contract' | 'emails'

interface ProposalOutputProps {
  proposalText: string
  contractText: string
  followupEmails: FollowupEmail[]
  isStreaming: boolean
  isLoadingExtras: boolean
}

export default function ProposalOutput({
  proposalText,
  contractText,
  followupEmails,
  isStreaming,
  isLoadingExtras,
}: ProposalOutputProps) {
  const [activeTab, setActiveTab] = useState<Tab>('proposal')
  const [copied, setCopied] = useState(false)

  async function handleCopy(text: string) {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'proposal', label: 'Proposal' },
    { key: 'contract', label: 'Contract' },
    { key: 'emails',   label: 'Follow-up Emails' },
  ]

  return (
    <div className="flex flex-col gap-0 card">

      {/* Tabs */}
      <div className="flex border-b border-[--color-border]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`
              px-5 py-3.5 text-[13.5px] font-semibold transition-all duration-150
              border-b-2 -mb-px
              ${activeTab === tab.key
                ? 'border-[--color-primary] text-[--color-primary]'
                : 'border-transparent text-[--color-text-muted] hover:text-[--color-text-primary]'
              }
            `}
          >
            {tab.label}
            {tab.key === 'proposal' && isStreaming && (
              <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-[--color-accent]">
                <span className="w-1.5 h-1.5 bg-[--color-accent] rounded-full animate-pulse"/>
                Live
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Proposal Tab */}
        {activeTab === 'proposal' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-[--color-text-secondary]">
                  {proposalText.split(' ').length} words
                </span>
                {isStreaming && (
                  <span className="flex items-center gap-1.5 text-[12px] text-[--color-accent] font-medium">
                    <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Generating...
                  </span>
                )}
              </div>
              {proposalText && !isStreaming && (
                <button
                  onClick={() => handleCopy(proposalText)}
                  className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[--color-primary] hover:text-[--color-primary-hover] transition-colors"
                >
                  {copied ? '✓ Copied!' : 'Copy'}
                </button>
              )}
            </div>

            <div className={`
              min-h-[200px] p-4 bg-[--color-surface-2] rounded-lg
              text-[14px] text-[--color-text-primary] leading-relaxed whitespace-pre-wrap
              ${isStreaming ? 'border-l-2 border-[--color-accent]' : ''}
            `}>
              {proposalText || (
                <span className="text-[--color-text-muted] italic">
                  Your proposal will appear here...
                </span>
              )}
              {isStreaming && (
                <span className="inline-block w-0.5 h-4 bg-[--color-primary] animate-pulse ml-0.5 align-middle" />
              )}
            </div>
          </div>
        )}

        {/* Contract Tab */}
        {activeTab === 'contract' && (
          <div>
            <div className="flex justify-end mb-4">
              {contractText && (
                <button
                  onClick={() => handleCopy(contractText)}
                  className="text-[12.5px] font-semibold text-[--color-primary] hover:text-[--color-primary-hover] transition-colors"
                >
                  {copied ? '✓ Copied!' : 'Copy'}
                </button>
              )}
            </div>
            <div className="min-h-[200px] p-4 bg-[--color-surface-2] rounded-lg text-[13.5px] text-[--color-text-primary] leading-relaxed whitespace-pre-wrap">
              {isLoadingExtras ? (
                <div className="flex items-center gap-2 text-[--color-text-muted]">
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Generating contract...
                </div>
              ) : contractText || (
                <span className="text-[--color-text-muted] italic">
                  Contract will appear after proposal is generated...
                </span>
              )}
            </div>
          </div>
        )}

        {/* Follow-up Emails Tab */}
        {activeTab === 'emails' && (
          <div className="flex flex-col gap-4">
            {isLoadingExtras ? (
              <div className="flex items-center gap-2 text-[--color-text-muted] p-4">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Generating follow-up emails...
              </div>
            ) : followupEmails.length > 0 ? (
              followupEmails.map((email, i) => (
                <div key={i} className="border border-[--color-border] rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-[--color-surface-2] border-b border-[--color-border]">
                    <div>
                      <span className="text-[11px] font-bold text-[--color-primary] uppercase tracking-wide">
                        Email {i + 1} · Day {email.send_after_days}
                      </span>
                      <p className="text-[13px] font-semibold text-[--color-text-primary] mt-0.5">
                        {email.subject}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopy(`Subject: ${email.subject}\n\n${email.body}`)}
                      className="text-[12px] font-semibold text-[--color-primary] hover:text-[--color-primary-hover]"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="px-4 py-3 text-[13px] text-[--color-text-secondary] leading-relaxed whitespace-pre-wrap">
                    {email.body}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[--color-text-muted] italic p-4">
                Follow-up emails will appear after proposal is generated...
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}