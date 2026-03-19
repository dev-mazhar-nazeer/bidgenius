'use client'

import { useState } from 'react'
import { updateProposalStatusWithEvent } from '@/actions/analytics'
import { useRouter } from 'next/navigation'

interface Props {
  proposalId: string
  currentStatus: string
  proposalTitle: string
}

const STATUSES = [
  { value: 'sent', label: 'Sent',    emoji: '📤', color: '#1B3FE8', bg: '#EEF2FF', desc: 'Proposal submitted' },
  { value: 'won',  label: 'Won! 🎉', emoji: '🏆', color: '#00C07A', bg: '#E6FAF2', desc: 'Client accepted'   },
  { value: 'lost', label: 'Lost',    emoji: '❌', color: '#EF4444', bg: '#FEE2E2', desc: 'Client declined'   },
]

export default function ProposalStatusUpdater({ proposalId, currentStatus, proposalTitle }: Props) {
  const router = useRouter()
  const [updating, setUpdating] = useState(false)
  const [selected, setSelected] = useState(currentStatus)

  async function handleUpdate(newStatus: string) {
    if (newStatus === selected || newStatus === 'draft') return
    setUpdating(true)
    try {
      await updateProposalStatusWithEvent(
        proposalId,
        newStatus as 'sent' | 'won' | 'lost'
      )
      setSelected(newStatus)
      router.refresh()
    } catch (err) {
      console.error(err)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Update Status</p>
          <p className="card-subtitle truncate max-w-[260px]">{proposalTitle}</p>
        </div>
        {updating && (
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2">
        {STATUSES.map((s) => {
          const isActive = selected === s.value
          return (
            <button
              key={s.value}
              onClick={() => handleUpdate(s.value)}
              disabled={updating}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl border
                transition-all duration-150 text-left disabled:opacity-60 disabled:cursor-not-allowed
                ${isActive
                  ? 'border-transparent font-semibold'
                  : 'bg-white border-[#E4E8F8] hover:border-[#1B3FE8] hover:bg-[#F8F9FF]'
                }
              `}
              style={isActive ? { background: s.bg, borderColor: s.color + '40' } : {}}
            >
              <span className="text-[18px]">{s.emoji}</span>
              <div className="flex-1">
                <p
                  className="text-[13.5px] font-semibold leading-tight"
                  style={{ color: isActive ? s.color : '#0A0F2E' }}
                >
                  {s.label}
                </p>
                <p className="text-[11.5px] text-[#9BA5CC] mt-0.5">{s.desc}</p>
              </div>
              {isActive && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" style={{ stroke: s.color }}>
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          )
        })}
      </div>

      <div className="px-4 pb-4">
        <p className="text-[11px] text-[#9BA5CC] text-center">
          Status updates improve your AI win rate analysis
        </p>
      </div>
    </div>
  )
}