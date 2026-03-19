'use client'

import { useState, useEffect } from 'react'

interface Client {
  id: string
  name: string
  email: string
  platform: string
  status: 'active' | 'prospect' | 'inactive' | 'won'
  total_earned: number
  proposals_sent: number
  last_contact: string
  notes: string
  created_at: string
}

const STATUS_CONFIG = {
  active:   { label: 'Active',    bg: '#E6FAF2', color: '#00C07A' },
  won:      { label: 'Won',       bg: '#EEF2FF', color: '#1B3FE8' },
  prospect: { label: 'Prospect',  bg: '#FEF3C7', color: '#92400e' },
  inactive: { label: 'Inactive',  bg: '#F1F3FC', color: '#9BA5CC' },
}

const PLATFORMS = ['Upwork', 'Fiverr', 'Direct', 'LinkedIn', 'PeoplePerHour', 'Other']

const EMPTY: Omit<Client, 'id' | 'created_at'> = {
  name: '', email: '', platform: 'Upwork',
  status: 'prospect', total_earned: 0,
  proposals_sent: 0, last_contact: '', notes: '',
}

export default function CRMPage() {
  const [clients, setClients]       = useState<Client[]>([])
  const [loading, setLoading]       = useState(true)
  const [showForm, setShowForm]     = useState(false)
  const [editing, setEditing]       = useState<Client | null>(null)
  const [form, setForm]             = useState(EMPTY)
  const [saving, setSaving]         = useState(false)
  const [search, setSearch]         = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [deleting, setDeleting]     = useState<string | null>(null)

  useEffect(() => { loadClients() }, [])

  async function loadClients() {
    try {
      const res = await fetch('/api/crm')
      if (res.ok) {
        const data = await res.json()
        setClients(data.clients ?? [])
      }
    } catch {}
    setLoading(false)
  }

  function openNew() {
    setEditing(null)
    setForm(EMPTY)
    setShowForm(true)
  }

  function openEdit(client: Client) {
    setEditing(client)
    setForm({ ...client })
    setShowForm(true)
  }

  async function handleSave() {
    if (!form.name.trim()) return
    setSaving(true)
    try {
      const method = editing ? 'PUT' : 'POST'
      const url    = editing ? `/api/crm/${editing.id}` : '/api/crm'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        await loadClients()
        setShowForm(false)
      }
    } catch {}
    setSaving(false)
  }

  async function handleDelete(id: string) {
    setDeleting(id)
    try {
      await fetch(`/api/crm/${id}`, { method: 'DELETE' })
      setClients(prev => prev.filter(c => c.id !== id))
    } catch {}
    setDeleting(null)
  }

  const filtered = clients.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || c.status === filterStatus
    return matchSearch && matchStatus
  })

  const totalEarned  = clients.reduce((s, c) => s + (c.total_earned ?? 0), 0)
  const activeCount  = clients.filter(c => c.status === 'active').length
  const wonCount     = clients.filter(c => c.status === 'won').length

  return (
    <div className="max-w-[1100px]">

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-9 h-9 rounded-xl bg-[#1B3FE8] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
              Client CRM
            </h2>
          </div>
          <p className="text-[13.5px] text-[#9BA5CC] ml-[46px]">
            Track clients, proposals, and relationships
          </p>
        </div>
        <button onClick={openNew} className="btn-primary shrink-0">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Clients',  value: clients.length,                         color: '#1B3FE8', bg: '#EEF2FF' },
          { label: 'Active',         value: activeCount,                             color: '#00C07A', bg: '#E6FAF2' },
          { label: 'Won',            value: wonCount,                                color: '#7C3AED', bg: '#F3E8FF' },
          { label: 'Total Earned',   value: `$${totalEarned.toLocaleString()}`,      color: '#F59E0B', bg: '#FEF3C7' },
        ].map(s => (
          <div key={s.label} className="card p-4">
            <p className="font-[--font-poppins] text-[26px] font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="text-[12px] text-[#9BA5CC] mt-1 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2 px-3.5 h-[40px] bg-white border border-[#E4E8F8] rounded-xl flex-1 min-w-[200px] focus-within:border-[#1B3FE8] transition-all">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9BA5CC" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search clients..."
            className="flex-1 text-[13px] text-[#0A0F2E] placeholder:text-[#9BA5CC] outline-none bg-transparent"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'active', 'won', 'prospect', 'inactive'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all capitalize
                ${filterStatus === s
                  ? 'bg-[#1B3FE8] border-[#1B3FE8] text-white'
                  : 'bg-white border-[#E4E8F8] text-[#5A6490] hover:border-[#1B3FE8] hover:text-[#1B3FE8]'
                }`}>
              {s === 'all' ? 'All' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Client List */}
      {loading ? (
        <div className="card flex items-center justify-center py-16">
          <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="#1B3FE8" strokeWidth="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
          </svg>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card flex flex-col items-center py-20 gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[28px]">
            👥
          </div>
          <div className="text-center">
            <p className="font-[--font-poppins] text-[17px] font-bold text-[#0A0F2E]">
              {clients.length === 0 ? 'No clients yet' : 'No results found'}
            </p>
            <p className="text-[13.5px] text-[#9BA5CC] mt-1">
              {clients.length === 0
                ? 'Add your first client to start tracking relationships'
                : 'Try adjusting your search or filter'}
            </p>
          </div>
          {clients.length === 0 && (
            <button onClick={openNew} className="btn-primary mt-2">
              Add First Client
            </button>
          )}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1fr_140px_100px_100px_120px] gap-4 px-5 py-3
            bg-[#F8F9FF] border-b border-[#E4E8F8]">
            {['Client', 'Platform', 'Status', 'Earned', 'Actions'].map(h => (
              <span key={h} className="text-[11px] font-bold uppercase tracking-wider text-[#9BA5CC]">
                {h}
              </span>
            ))}
          </div>
          <div className="divide-y divide-[#E4E8F8]">
            {filtered.map(client => {
              const cfg = STATUS_CONFIG[client.status]
              return (
                <div key={client.id}
                  className="flex flex-col sm:grid sm:grid-cols-[1fr_140px_100px_100px_120px] gap-2 sm:gap-4 px-5 py-4 hover:bg-[#F8F9FF] transition-colors">

                  {/* Name + email */}
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#0A0F2E] truncate">{client.name}</p>
                    <p className="text-[12px] text-[#9BA5CC] mt-0.5 truncate">{client.email}</p>
                    {client.notes && (
                      <p className="text-[11.5px] text-[#5A6490] mt-1 line-clamp-1">{client.notes}</p>
                    )}
                  </div>

                  {/* Platform */}
                  <span className="text-[13px] font-medium text-[#5A6490] flex items-center">
                    {client.platform}
                  </span>

                  {/* Status */}
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full w-fit h-fit"
                    style={{ background: cfg.bg, color: cfg.color }}>
                    {cfg.label}
                  </span>

                  {/* Earned */}
                  <span className="text-[13px] font-semibold text-[#0A0F2E] flex items-center">
                    ${client.total_earned?.toLocaleString() ?? 0}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(client)}
                      className="h-8 px-3 text-[12px] font-semibold text-[#1B3FE8] border border-[#1B3FE8]/30
                        bg-[#EEF2FF] rounded-lg hover:bg-[#1B3FE8] hover:text-white transition-all">
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(client.id)}
                      disabled={deleting === client.id}
                      className="h-8 w-8 flex items-center justify-center rounded-lg border border-[#EF4444]/20
                        bg-[#FEE2E2] text-[#EF4444] hover:bg-[#EF4444] hover:text-white transition-all
                        disabled:opacity-50">
                      {deleting === client.id ? (
                        <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24"
                          fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                        </svg>
                      ) : (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6l-1 14H6L5 6"/>
                          <path d="M10 11v6m4-6v6"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(10,15,46,0.5)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl w-full max-w-[520px] max-h-[90vh] overflow-y-auto
            shadow-[0_20px_60px_rgba(27,63,232,0.2)]">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4E8F8]">
              <h3 className="font-[--font-poppins] text-[17px] font-bold text-[#0A0F2E]">
                {editing ? 'Edit Client' : 'Add New Client'}
              </h3>
              <button onClick={() => setShowForm(false)}
                className="w-8 h-8 rounded-full bg-[#F1F3FC] flex items-center justify-center
                  text-[#9BA5CC] hover:text-[#EF4444] hover:bg-[#FEE2E2] transition-all">
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-4">
              {[
                { label: 'Full Name', key: 'name', placeholder: 'John Smith', required: true },
                { label: 'Email', key: 'email', placeholder: 'john@company.com' },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">
                    {f.label} {f.required && <span className="text-[#EF4444]">*</span>}
                  </label>
                  <input
                    value={(form as Record<string, string | number>)[f.key] as string}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E]
                      border border-[#E4E8F8] rounded-xl outline-none
                      focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08
                      placeholder:text-[#9BA5CC] transition-all"
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">Platform</label>
                  <select value={form.platform}
                    onChange={e => setForm(prev => ({ ...prev, platform: e.target.value }))}
                    className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E]
                      border border-[#E4E8F8] rounded-xl outline-none bg-white
                      focus:border-[#1B3FE8] transition-all">
                    {PLATFORMS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">Status</label>
                  <select value={form.status}
                    onChange={e => setForm(prev => ({ ...prev, status: e.target.value as Client['status'] }))}
                    className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E]
                      border border-[#E4E8F8] rounded-xl outline-none bg-white
                      focus:border-[#1B3FE8] transition-all">
                    {Object.keys(STATUS_CONFIG).map(s => (
                      <option key={s} value={s}>{STATUS_CONFIG[s as keyof typeof STATUS_CONFIG].label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">Total Earned ($)</label>
                  <input type="number" value={form.total_earned}
                    onChange={e => setForm(prev => ({ ...prev, total_earned: Number(e.target.value) }))}
                    placeholder="0"
                    className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E]
                      border border-[#E4E8F8] rounded-xl outline-none
                      focus:border-[#1B3FE8] transition-all placeholder:text-[#9BA5CC]"
                  />
                </div>
                <div>
                  <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">Last Contact</label>
                  <input type="date" value={form.last_contact}
                    onChange={e => setForm(prev => ({ ...prev, last_contact: e.target.value }))}
                    className="w-full h-[40px] px-3.5 text-[13px] text-[#0A0F2E]
                      border border-[#E4E8F8] rounded-xl outline-none
                      focus:border-[#1B3FE8] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12.5px] font-semibold text-[#0A0F2E] mb-1.5 block">Notes</label>
                <textarea value={form.notes}
                  onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Project type, client preferences, follow-up reminders..."
                  rows={3}
                  className="w-full px-3.5 py-3 text-[13px] text-[#0A0F2E]
                    border border-[#E4E8F8] rounded-xl outline-none resize-none
                    focus:border-[#1B3FE8] focus:ring-[3px] focus:ring-[#1B3FE8]/08
                    placeholder:text-[#9BA5CC] transition-all"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E4E8F8]">
              <button onClick={() => setShowForm(false)} className="btn-secondary h-10 px-5 text-[13px]">
                Cancel
              </button>
              <button onClick={handleSave} disabled={!form.name.trim() || saving}
                className="btn-primary h-10 px-5 text-[13px] disabled:opacity-60">
                {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Client'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}