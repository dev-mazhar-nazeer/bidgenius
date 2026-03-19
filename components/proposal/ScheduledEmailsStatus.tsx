'use client'

import { useEffect, useState } from 'react'
import { getScheduledEmails, cancelScheduledEmails } from '@/actions/proposals'

interface ScheduledEmail {
  id: string
  subject: string
  status: 'pending' | 'sent' | 'failed' | 'cancelled'
  send_at: string
  sent_at: string | null
  email_number: number
  to_email: string
}

const statusConfig = {
  pending:   { label: 'Scheduled', color: '#1B3FE8', bg: '#EEF2FF', icon: '🕐' },
  sent:      { label: 'Sent',      color: '#00C07A', bg: '#E6FAF2', icon: '✓'  },
  failed:    { label: 'Failed',    color: '#EF4444', bg: '#FEE2E2', icon: '✗'  },
  cancelled: { label: 'Cancelled', color: '#9BA5CC', bg: '#F1F3FC', icon: '—'  },
}

export default function ScheduledEmailsStatus({ proposalId }: { proposalId: string }) {
  const [emails, setEmails]       = useState<ScheduledEmail[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const data = await getScheduledEmails(proposalId)
        setEmails(data as ScheduledEmail[])
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [proposalId])

  async function handleCancel() {
    setCancelling(true)
    try {
      await cancelScheduledEmails(proposalId)
      setEmails(prev => prev.map(e =>
        e.status === 'pending' ? { ...e, status: 'cancelled' as const } : e
      ))
    } catch (err) {
      console.error(err)
    } finally {
      setCancelling(false)
    }
  }

  if (isLoading) return null
  if (emails.length === 0) return null

  const hasPending = emails.some(e => e.status === 'pending')
  const sentCount  = emails.filter(e => e.status === 'sent').length

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Auto Follow-up Schedule</p>
          <p className="card-subtitle">
            {sentCount > 0
              ? `${sentCount}/${emails.length} emails sent`
              : `Sending to ${emails[0]?.to_email}`
            }
          </p>
        </div>
        {hasPending && (
          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="text-[12px] font-semibold text-[#EF4444] hover:underline disabled:opacity-50"
          >
            {cancelling ? 'Cancelling...' : 'Cancel all'}
          </button>
        )}
      </div>

      <div className="divide-y divide-[#E4E8F8]">
        {emails.map((email) => {
          const cfg    = statusConfig[email.status]
          const sendAt = new Date(email.send_at)
          const isToday = sendAt.toDateString() === new Date().toDateString()

          return (
            <div key={email.id} className="flex items-center gap-4 px-5 py-3.5">

              {/* Number */}
              <div className="w-8 h-8 rounded-full bg-[#F1F3FC] flex items-center justify-center shrink-0">
                <span className="text-[12px] font-bold text-[#5A6490]">{email.email_number}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-[#0A0F2E] truncate">{email.subject}</p>
                <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">
                  {email.status === 'sent' && email.sent_at
                    ? `Sent ${new Date(email.sent_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                    : email.status === 'pending'
                    ? `Sends ${isToday ? 'today' : sendAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at 9:00 AM`
                    : `Scheduled for ${sendAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                  }
                </p>
              </div>

              {/* Status badge */}
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0"
                style={{ background: cfg.bg, color: cfg.color }}
              >
                {cfg.icon} {cfg.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Info bar */}
      {hasPending && (
        <div className="px-5 py-3 bg-[#EEF2FF] border-t border-[#E4E8F8] flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[11.5px] text-[#1B3FE8]">
            Emails send automatically — no action needed. BidGenius handles it.
          </p>
        </div>
      )}
    </div>
  )
}