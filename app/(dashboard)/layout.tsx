'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/shared/Sidebar'
import DashboardTopbar from '@/components/shared/DashboardTopBar'
import DashboardFooter from '@/components/shared/DashboardFooter'

const SIDEBAR_EXPANDED  = 240
const SIDEBAR_COLLAPSED = 64

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // ── Sidebar state (lifted here so layout margin stays in sync) ──
  const [collapsed, setCollapsed]   = useState(false)
  const [mounted, setMounted]       = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Read localStorage on mount (avoids SSR mismatch)
  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('sidebar-collapsed')
    if (saved !== null) setCollapsed(saved === 'true')
  }, [])

  function handleToggle() {
    setCollapsed(prev => {
      const next = !prev
      localStorage.setItem('sidebar-collapsed', String(next))
      return next
    })
  }

  // Width of the sidebar — used to offset the main content
  const sidebarWidth = mounted
    ? (collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED)
    : SIDEBAR_EXPANDED  // SSR safe default

  return (
    // h-screen + overflow-hidden on the ROOT — nothing escapes the viewport
    <div className="flex h-screen overflow-hidden bg-[#F8F9FF]">

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[90] bg-[#0A0F2E]/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar — fixed position, never in flow */}
      <Sidebar
        collapsed={collapsed}
        onToggle={handleToggle}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/*
        Single main column.
        - margin-left tracks sidebar width on desktop (dynamic via <style>)
        - flex-col + overflow-hidden keeps header/footer pinned
        - only <main> scrolls
      */}

      <div className="dashboard-main flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Header — never scrolls */}
        <DashboardTopbar onMenuClick={() => setMobileOpen(true)} />

        {/* Content — only this scrolls */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 md:p-6 xl:p-8">
            {children}
          </div>
        </main>

        {/* Footer — never scrolls */}
        <DashboardFooter />

      </div>
    </div>
  )
}