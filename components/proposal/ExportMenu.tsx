'use client'

import { useState, useRef, useEffect } from 'react'
import { generateImage } from '@/lib/export/image'

interface ExportMenuProps {
  proposalId: string
  proposalTitle: string
  previewElementId?: string
}

const FORMATS = [
  {
    group:   'Document',
    options: [
      { format: 'pdf',  label: 'PDF',           ext: '.pdf',  icon: '📄', desc: 'Best for sharing' },
      { format: 'docx', label: 'Word Document',  ext: '.docx', icon: '📝', desc: 'Editable in Word' },
      { format: 'xlsx', label: 'Excel Sheet',    ext: '.xlsx', icon: '📊', desc: 'Spreadsheet format' },
    ]
  },
  {
    group:   'Image',
    options: [
      { format: 'png', label: 'PNG Image', ext: '.png', icon: '🖼️', desc: 'Transparent background' },
      { format: 'jpg', label: 'JPG Image', ext: '.jpg', icon: '📷', desc: 'Smaller file size' },
    ]
  },
]

export default function ExportMenu({
  proposalId,
  proposalTitle,
  previewElementId = 'proposal-preview',
}: ExportMenuProps) {
  const [open, setOpen]               = useState(false)
  const [loading, setLoading]         = useState<string | null>(null)
  const [success, setSuccess]         = useState<string | null>(null)
  const [error, setError]             = useState('')
  const menuRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  async function handleExport(format: string) {
    setLoading(format)
    setError('')
    setSuccess(null)
    setOpen(false)

    try {
      // PNG / JPG — client side
      if (format === 'png' || format === 'jpg') {
        await generateImage(previewElementId, format as 'png' | 'jpg')
        setSuccess(format)
        setTimeout(() => setSuccess(null), 3000)
        return
      }

      // PDF / DOCX / XLSX — server side
      const res = await fetch('/api/export', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ proposalId, format }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Export failed')
      }

      // Download file
      const blob     = await res.blob()
      const url      = URL.createObjectURL(blob)
      const link     = document.createElement('a')
      const filename = `${proposalTitle.slice(0, 40).replace(/[^a-z0-9]/gi, '_')}.${format}`

      link.href     = url
      link.download = filename
      link.click()
      URL.revokeObjectURL(url)

      setSuccess(format)
      setTimeout(() => setSuccess(null), 3000)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed')
      setTimeout(() => setError(''), 4000)
    } finally {
      setLoading(null)
    }
  }

  const isAnyLoading = loading !== null

  return (
    <div className="relative" ref={menuRef}>

      {/* Trigger button */}
      <button
        onClick={() => setOpen(!open)}
        disabled={isAnyLoading}
        className="btn-secondary h-9 px-4 text-[13px] flex items-center gap-2 disabled:opacity-60"
      >
        {isAnyLoading ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Exporting...
          </>
        ) : success ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span style={{ color: '#00C07A' }}>Downloaded!</span>
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export
            <svg
              width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform .15s' }}
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </>
        )}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[220px] bg-white border border-[#E4E8F8] rounded-2xl shadow-[0_8px_32px_rgba(27,63,232,0.12)] overflow-hidden">

          {FORMATS.map((group, gi) => (
            <div key={group.group}>
              {gi > 0 && <div className="h-px bg-[#E4E8F8]" />}
              <div className="px-3 pt-2.5 pb-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#9BA5CC]">
                  {group.group}
                </p>
              </div>
              {group.options.map((opt) => (
                <button
                  key={opt.format}
                  onClick={() => handleExport(opt.format)}
                  disabled={isAnyLoading}
                  className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-[#F8F9FF] transition-colors text-left disabled:opacity-50"
                >
                  <span className="text-[18px] w-7 text-center shrink-0">{opt.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#0A0F2E]">{opt.label}</p>
                    <p className="text-[11px] text-[#9BA5CC]">{opt.desc}</p>
                  </div>
                  <span className="text-[10px] text-[#9BA5CC] font-mono shrink-0">{opt.ext}</span>
                </button>
              ))}
            </div>
          ))}

          <div className="px-3 py-2.5 bg-[#F8F9FF] border-t border-[#E4E8F8]">
            <p className="text-[10.5px] text-[#9BA5CC] text-center">
              All formats include proposal, contract & emails
            </p>
          </div>
        </div>
      )}

      {/* Error toast */}
      {error && (
        <div className="absolute right-0 top-[calc(100%+6px)] z-50 flex items-center gap-2 px-3.5 py-2.5 bg-red-50 border border-red-100 rounded-xl whitespace-nowrap shadow-sm">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-[12px] text-red-600 font-medium">{error}</p>
        </div>
      )}
    </div>
  )
}