import { getUserProposals } from '@/actions/proposals'
import { updateProposalStatus, deleteProposal } from '@/actions/proposals'
import Link from 'next/link'

const statusColors: Record<string, string> = {
  won:   'badge-won',
  sent:  'badge-sent',
  draft: 'badge-draft',
  lost:  'badge-lost',
}

export default async function ProposalsPage() {
  const proposals = await getUserProposals()

  if (proposals.length === 0) {
    return (
      <div className="max-w-[900px]">
        <div className="mb-6">
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[--color-text-primary] tracking-[-0.3px]">
            My Proposals
          </h2>
          <p className="text-[13.5px] text-[--color-text-muted] mt-1">
            All your AI-generated proposals in one place
          </p>
        </div>

        {/* Empty State */}
        <div className="card flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 bg-[--color-primary-light] rounded-2xl flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="12" y1="11" x2="12" y2="17"/>
              <line x1="9" y1="14" x2="15" y2="14"/>
            </svg>
          </div>
          <div className="text-center">
            <p className="font-[--font-poppins] text-[16px] font-semibold text-[--color-text-primary]">
              No proposals yet
            </p>
            <p className="text-[13.5px] text-[--color-text-muted] mt-1">
              Generate your first AI proposal and save it here
            </p>
          </div>
          <Link href="/new-proposal">
            <button className="btn-primary mt-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Create First Proposal
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[900px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[--color-text-primary] tracking-[-0.3px]">
            My Proposals
          </h2>
          <p className="text-[13.5px] text-[--color-text-muted] mt-1">
            {proposals.length} proposal{proposals.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link href="/new-proposal">
          <button className="btn-primary">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New Proposal
          </button>
        </Link>
      </div>

      <div className="card">
        <ul className="divide-y divide-[--color-border]">
          {proposals.map((p) => (
            <li key={p.id} className="flex items-center gap-4 px-5 py-4 hover:bg-[--color-surface-2] transition-colors group">

              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-[--color-primary-light] flex items-center justify-center shrink-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14,2 14,8 20,8"/>
                </svg>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-[--color-text-primary] truncate">
                  {p.title}
                </p>
                <p className="text-[12px] text-[--color-text-muted] mt-0.5">
                  {p.service_type} · {new Date(p.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              {/* Status Badge */}
              <span className={`badge ${statusColors[p.status] ?? 'badge-draft'} shrink-0`}>
                {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
              </span>

              {/* View Button */}
              <Link href={`/proposals/${p.id}`}>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity btn-secondary h-8 px-3 text-[12px]">
                  View →
                </button>
              </Link>

            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}