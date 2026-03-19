import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth()

  if (!userId || userId !== process.env.NEXT_PUBLIC_ADMIN_CLERK_ID) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F8F9FF]">

      {/* Admin Topbar */}
      <header className="bg-[#0A0F2E] border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-[1100px] mx-auto px-6 h-[60px] flex items-center justify-between">

          <div className="flex items-center gap-6">
            {/* Logo */}
            <Link href="/admin/blogs" className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#1B3FE8] rounded-lg flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
                  <path d="M4 16 L11 4 L18 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.5 11.5 L15.5 11.5" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="17" cy="15" r="3" fill="#00D4AA"/>
                </svg>
              </div>
              <span className="font-[--font-poppins] text-[14px] font-bold text-white">
                BidGenius <span className="text-[#00D4AA]">Admin</span>
              </span>
            </Link>

            {/* Nav */}
            <nav className="flex items-center gap-1">
              <Link href="/admin/blogs">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14,2 14,8 20,8"/>
                  </svg>
                  Blog Posts
                </div>
              </Link>
              <Link href="/admin/blogs/new">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#00D4AA] hover:bg-white/10 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  New Post
                </div>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold px-2.5 py-1 bg-[#1B3FE8]/30 text-[#1B3FE8] rounded-full border border-[#1B3FE8]/40">
              Super Admin
            </span>
            <Link href="/dashboard">
              <button className="text-[12px] text-white/50 hover:text-white transition-colors">
                ← App
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[1100px] mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}