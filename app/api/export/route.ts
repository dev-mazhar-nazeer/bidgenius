import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getProposalById } from '@/actions/proposals'
import { generatePDF  } from '@/lib/export/pdf'
import { generateDOCX } from '@/lib/export/docx'
import { generateExcel } from '@/lib/export/excel'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { proposalId, format } = await req.json()

    if (!proposalId || !format) {
      return NextResponse.json({ error: 'proposalId and format required' }, { status: 400 })
    }

    const proposal = await getProposalById(proposalId)

    const exportData = {
      title:         proposal.title         ?? 'Untitled Proposal',
      serviceType:   proposal.service_type  ?? 'General',
      status:        proposal.status        ?? 'draft',
      createdAt:     new Date(proposal.created_at).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
      }),
      proposalText:  proposal.proposal_text ?? '',
      contractText:  proposal.contract_text ?? undefined,
      followupEmails: proposal.followup_emails as Array<{
        subject: string; body: string; send_after_days: number
      }> | undefined,
    }

    let blob:        Blob
    let filename:    string
    let contentType: string

    switch (format) {
      case 'pdf':
        blob        = await generatePDF(exportData)
        filename    = `${exportData.title.slice(0, 40).replace(/[^a-z0-9]/gi, '_')}.pdf`
        contentType = 'application/pdf'
        break

      case 'docx':
        blob        = await generateDOCX(exportData)
        filename    = `${exportData.title.slice(0, 40).replace(/[^a-z0-9]/gi, '_')}.docx`
        contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        break

      case 'xlsx':
        blob        = generateExcel(exportData)
        filename    = `${exportData.title.slice(0, 40).replace(/[^a-z0-9]/gi, '_')}.xlsx`
        contentType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        break

      default:
        return NextResponse.json({ error: 'Invalid format' }, { status: 400 })
    }

    const buffer = await blob.arrayBuffer()

    return new NextResponse(buffer, {
      headers: {
        'Content-Type':        contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length':      buffer.byteLength.toString(),
      }
    })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Export failed' },
      { status: 500 }
    )
  }
}