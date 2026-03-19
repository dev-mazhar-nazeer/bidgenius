// app/api/cron/send-emails/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

// Yeh route Vercel Cron se har din 9 AM pe call hoga
export async function GET(req: NextRequest) {

  // Security: sirf Vercel Cron ya CRON_SECRET se call allow karo
  const authHeader = req.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const now = new Date().toISOString()

    // Pending emails jo abhi send hone chahiye
    const { data: dueEmails, error } = await supabaseAdmin
      .from('scheduled_emails')
      .select(`
        *,
        users!inner(email, name),
        proposals!inner(title, proposal_text)
      `)
      .eq('status', 'pending')
      .lte('send_at', now)
      .limit(50) // batch size

    if (error) throw new Error(error.message)
    if (!dueEmails || dueEmails.length === 0) {
      return NextResponse.json({ sent: 0, message: 'No emails due' })
    }

    let sentCount  = 0
    let failCount  = 0
    const results: { id: string; status: string; error?: string }[] = []

    for (const email of dueEmails) {
      try {
        const senderName = (email.users as { name: string; email: string }).name || 'A Freelancer'
        const senderEmail = process.env.FROM_EMAIL || 'noreply@bidgenius.io'

        await resend.emails.send({
          from:    `${senderName} via BidGenius <${senderEmail}>`,
          to:      [email.to_email],
          subject: email.subject,
          html:    formatEmailHtml(email.body, email.email_number, senderName),
          text:    email.body,
        })

        // Mark as sent
        await supabaseAdmin
          .from('scheduled_emails')
          .update({
            status:  'sent',
            sent_at: new Date().toISOString(),
          })
          .eq('id', email.id)

        sentCount++
        results.push({ id: email.id, status: 'sent' })

      } catch (emailError) {
        // Mark as failed
        await supabaseAdmin
          .from('scheduled_emails')
          .update({ status: 'failed' })
          .eq('id', email.id)

        failCount++
        results.push({
          id: email.id,
          status: 'failed',
          error: emailError instanceof Error ? emailError.message : 'Unknown error',
        })
      }
    }

    return NextResponse.json({
      sent:    sentCount,
      failed:  failCount,
      total:   dueEmails.length,
      results,
    })

  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Cron failed' },
      { status: 500 }
    )
  }
}

function formatEmailHtml(body: string, emailNumber: number, senderName: string): string {
  const paragraphs = body
    .split('\n')
    .filter(Boolean)
    .map(p => `<p style="margin:0 0 14px;color:#374151;font-size:15px;line-height:1.7;">${p}</p>`)
    .join('')

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F3F4F6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F3F4F6;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">

        <!-- Header -->
        <tr>
          <td style="background:#1B3FE8;padding:24px 32px;">
            <p style="margin:0;color:rgba(255,255,255,0.6);font-size:12px;text-transform:uppercase;letter-spacing:1px;">
              Follow-up ${emailNumber} of 3
            </p>
            <p style="margin:4px 0 0;color:#fff;font-size:18px;font-weight:600;">
              ${senderName}
            </p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:32px;">
            ${paragraphs}
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 32px;border-top:1px solid #E5E7EB;background:#F9FAFB;">
            <p style="margin:0;color:#9CA3AF;font-size:12px;">
              This follow-up was scheduled via <a href="https://bidgenius.io" style="color:#1B3FE8;text-decoration:none;">BidGenius</a> — AI Proposal Engine for Freelancers
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
  `.trim()
}