'use client'

import { useState } from 'react'
import { generateImage } from '@/lib/export/image'

interface ExportButtonProps {
  proposalId:    string
  proposalTitle: string
  format:        string
  label:         string
  icon:          string
  desc:          string
}

export default function ExportButton({
  proposalId, proposalTitle, format, label, icon, desc,
}: ExportButtonProps) {
  const [loading, setLoading] = useState(false)
  const [done,    setDone   ] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      if (format === 'png' || format === 'jpg') {
        await generateImage('proposal-preview', format as 'png' | 'jpg')
      } else {
        const res = await fetch('/api/export', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({ proposalId, format }),
        })
        if (!res.ok) throw new Error('Export failed')
        const blob     = await res.blob()
        const url      = URL.createObjectURL(blob)
        const link     = document.createElement('a')
        link.href      = url
        link.download  = `${proposalTitle.slice(0, 40).replace(/[^a-z0-9]/gi, '_')}.${format}`
        link.click()
        URL.revokeObjectURL(url)
      }
      setDone(true)
      setTimeout(() => setDone(false), 2500)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-[#E4E8F8] bg-white hover:border-[#1B3FE8] hover:bg-[#EEF2FF] transition-all text-left w-full disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span className="text-[16px] shrink-0 w-6 text-center">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className={`text-[12.5px] font-semibold ${done ? 'text-[#00C07A]' : 'text-[#0A0F2E]'}`}>
          {done ? 'Downloaded!' : label}
        </p>
        <p className="text-[11px] text-[#9BA5CC]">{desc}</p>
      </div>
      {loading ? (
        <svg className="animate-spin shrink-0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1B3FE8" strokeWidth="2">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>
      ) : done ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round" className="shrink-0">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
      )}
    </button>
  )
}