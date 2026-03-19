import { getProposalById } from '@/actions/proposals'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CopyButton from '@/components/proposal/CopyButton'
import ScheduledEmailsStatus from '@/components/proposal/ScheduledEmailsStatus'
import ProposalStatusUpdater from '@/components/analytics/ProposalStatusUpdater'
import ExportMenu from '@/components/proposal/ExportMenu'
import ExportButton from '@/components/proposal/ExportButton'

const statusColors: Record<string, string> = {
  won:   'badge-won',
  sent:  'badge-sent',
  draft: 'badge-draft',
  lost:  'badge-lost',
}

export default async function ProposalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  let proposal
  try {
    proposal = await getProposalById(id)
  } catch {
    notFound()
  }

  const followupEmails = proposal.followup_emails as Array<{
    subject: string
    body: string
    send_after_days: number
  }> | null

  return (
    <div className="max-w-[1100px]">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <Link href="/proposals">
            <span className="text-[13px] text-[#9BA5CC] hover:text-[#1B3FE8] transition-colors cursor-pointer">
              ← Back to Proposals
            </span>
          </Link>
          <h2 className="font-[--font-poppins] text-[20px] font-bold text-[#0A0F2E] tracking-[-0.3px] mt-2">
            {proposal.title}
          </h2>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className={`badge ${statusColors[proposal.status] ?? 'badge-draft'}`}>
              {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
            </span>
            <span className="text-[12px] text-[#9BA5CC]">{proposal.service_type}</span>
            <span className="text-[#E4E8F8] text-[12px]">·</span>
            <span className="text-[12px] text-[#9BA5CC]">
              {new Date(proposal.created_at).toLocaleDateString('en-US', {
                month: 'long', day: 'numeric', year: 'numeric',
              })}
            </span>
          </div>
        </div>

        <ExportMenu
          proposalId={proposal.id}
          proposalTitle={proposal.title ?? 'proposal'}
          previewElementId="proposal-preview"
        />
      </div>

      {/* 2 Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">

        {/* LEFT */}
        <div id="proposal-preview" className="flex flex-col gap-5">

          {proposal.proposal_text && (
            <div className="card">
              <div className="card-header">
                <div>
                  <p className="card-title">Proposal</p>
                  <p className="card-subtitle">
                    {proposal.proposal_text.split(' ').length} words
                  </p>
                </div>
                <CopyButton text={proposal.proposal_text} />
              </div>
              <div className="p-5 text-[14px] text-[#0A0F2E] leading-relaxed whitespace-pre-wrap">
                {proposal.proposal_text}
              </div>
            </div>
          )}

          {proposal.contract_text && (
            <div className="card">
              <div className="card-header">
                <p className="card-title">Contract</p>
                <CopyButton text={proposal.contract_text} />
              </div>
              <div className="p-5 text-[14px] text-[#0A0F2E] leading-relaxed whitespace-pre-wrap">
                {proposal.contract_text}
              </div>
            </div>
          )}

          {followupEmails && followupEmails.length > 0 && (
            <div className="card">
              <div className="card-header">
                <div>
                  <p className="card-title">Follow-up Emails</p>
                  <p className="card-subtitle">{followupEmails.length} emails</p>
                </div>
              </div>
              <div className="divide-y divide-[#E4E8F8]">
                {followupEmails.map((email, i) => (
                  <div key={i} className="p-5">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <span className="text-[11px] font-bold text-[#1B3FE8] uppercase tracking-wide">
                          Email {i + 1} · Day {email.send_after_days}
                        </span>
                        <p className="text-[14px] font-semibold text-[#0A0F2E] mt-0.5">
                          {email.subject}
                        </p>
                      </div>
                      <CopyButton text={`Subject: ${email.subject}\n\n${email.body}`} />
                    </div>
                    <p className="text-[13.5px] text-[#5A6490] leading-relaxed whitespace-pre-wrap">
                      {email.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <ScheduledEmailsStatus proposalId={proposal.id} />

        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-4">

          <ProposalStatusUpdater
            proposalId={proposal.id}
            currentStatus={proposal.status}
            proposalTitle={proposal.title ?? 'Proposal'}
          />

          {/* Details card */}
          <div className="card">
            <div className="card-header">
              <p className="card-title">Details</p>
            </div>
            <div className="divide-y divide-[#E4E8F8]">

              <div className="flex items-start justify-between gap-3 px-4 py-3">
                <span className="text-[12px] text-[#9BA5CC] shrink-0">Service</span>
                <span className="text-[12px] font-semibold text-[#0A0F2E] text-right">
                  {proposal.service_type
                    ? proposal.service_type.replace('-', ' ').replace(/\b\w/g, (c: string) => c.toUpperCase())
                    : 'General'}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 px-4 py-3">
                <span className="text-[12px] text-[#9BA5CC] shrink-0">Platform</span>
                <span className="text-[12px] font-semibold text-[#0A0F2E] text-right">
                  {(proposal as typeof proposal & { platform?: string }).platform ?? 'Not specified'}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 px-4 py-3">
                <span className="text-[12px] text-[#9BA5CC] shrink-0">Client URL</span>
                {proposal.client_url ? (
                  <a
                    href={proposal.client_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-medium text-[#1B3FE8] text-right truncate max-w-[160px] hover:underline"
                  >
                    {proposal.client_url.replace('https://', '').slice(0, 25)}...
                  </a>
                ) : (
                  <span className="text-[12px] text-[#9BA5CC] text-right">Not provided</span>
                )}
              </div>

              <div className="flex items-start justify-between gap-3 px-4 py-3">
                <span className="text-[12px] text-[#9BA5CC] shrink-0">Created</span>
                <span className="text-[12px] font-semibold text-[#0A0F2E] text-right">
                  {new Date(proposal.created_at).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric',
                  })}
                </span>
              </div>

            </div>
          </div>

          {/* Export card */}
          <div className="card">
            <div className="card-header">
              <p className="card-title">Export</p>
            </div>
            <div className="p-4 flex flex-col gap-2">
              {[
                { format: 'pdf',  label: 'Download PDF',   icon: '📄', desc: 'Best for sharing'   },
                { format: 'docx', label: 'Download Word',  icon: '📝', desc: 'Editable in Word'   },
                { format: 'xlsx', label: 'Download Excel', icon: '📊', desc: 'Spreadsheet format' },
                { format: 'png',  label: 'Save as PNG',    icon: '🖼️', desc: 'High quality image' },
                { format: 'jpg',  label: 'Save as JPG',    icon: '📷', desc: 'Smaller file size'  },
              ].map((opt) => (
                <ExportButton
                  key={opt.format}
                  proposalId={proposal.id}
                  proposalTitle={proposal.title ?? 'proposal'}
                  format={opt.format}
                  label={opt.label}
                  icon={opt.icon}
                  desc={opt.desc}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}