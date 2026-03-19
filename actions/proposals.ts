'use server'

import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import type { ClientAnalysis, FollowupEmail, ServiceType } from '@/types'

export async function getOrCreateUser() {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')

  const { data: existing } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('clerk_id', userId)
    .single()

  if (existing) return existing

  const { data: newUser, error } = await supabaseAdmin
    .from('users')
    .insert({
      clerk_id: userId,
      email: '',
      plan: 'free',
      proposals_used: 0,
      proposals_limit: 3,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return newUser
}

export async function checkUsageLimit() {
  const user = await getOrCreateUser()
  if (user.plan === 'free' && user.proposals_used >= user.proposals_limit) {
    return { allowed: false, used: user.proposals_used, limit: user.proposals_limit }
  }
  return { allowed: true, used: user.proposals_used, limit: user.proposals_limit }
}

export async function saveProposal({
  title,
  brief,
  serviceType,
  clientUrl,
  clientAnalysis,
  proposalText,
  contractText,
  followupEmails,
  clientEmail,
}: {
  title?: string
  brief: string
  serviceType: ServiceType
  clientUrl?: string
  clientAnalysis?: ClientAnalysis | null
  proposalText: string
  contractText?: string
  followupEmails?: FollowupEmail[]
  clientEmail?: string   // ✅ client ka email — scheduling ke liye
}) {
  const user = await getOrCreateUser()

  const { data, error } = await supabaseAdmin
    .from('proposals')
    .insert({
      user_id:        user.id,
      title:          title || brief.slice(0, 60) + '...',
      brief,
      service_type:   serviceType,
      client_url:     clientUrl  || null,
      client_analysis: clientAnalysis || null,
      proposal_text:  proposalText,
      contract_text:  contractText  || null,
      followup_emails: followupEmails || null,
      status:         'draft',
    })
    .select()
    .single()

  if (error) throw new Error(error.message)

  // ✅ Schedule follow-up emails agar client email hai aur emails generated hain
  if (clientEmail && followupEmails && followupEmails.length > 0) {
    await scheduleFollowupEmails({
      userId:     user.id,
      proposalId: data.id,
      clientEmail,
      followupEmails,
      senderEmail: user.email,
    })
  }

  await supabaseAdmin
    .from('users')
    .update({ proposals_used: user.proposals_used + 1 })
    .eq('id', user.id)

  return data
}

// ✅ Schedule emails in DB
async function scheduleFollowupEmails({
  userId,
  proposalId,
  clientEmail,
  followupEmails,
  senderEmail,
}: {
  userId: string
  proposalId: string
  clientEmail: string
  followupEmails: FollowupEmail[]
  senderEmail: string
}) {
  const now = new Date()

  const emailsToSchedule = followupEmails.map((email, i) => {
    const sendAt = new Date(now)
    sendAt.setDate(sendAt.getDate() + email.send_after_days)
    sendAt.setHours(9, 0, 0, 0) // 9 AM pe send karo

    return {
      user_id:      userId,
      proposal_id:  proposalId,
      to_email:     clientEmail,
      subject:      email.subject,
      body:         email.body,
      send_at:      sendAt.toISOString(),
      status:       'pending',
      email_number: i + 1,
    }
  })

  const { error } = await supabaseAdmin
    .from('scheduled_emails')
    .insert(emailsToSchedule)

  if (error) console.error('Failed to schedule emails:', error.message)
}

export async function getUserProposals() {
  const user = await getOrCreateUser()
  const { data, error } = await supabaseAdmin
    .from('proposals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return data ?? []
}

export async function getProposalById(id: string) {
  const user = await getOrCreateUser()
  const { data, error } = await supabaseAdmin
    .from('proposals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateProposalStatus(
  id: string,
  status: 'draft' | 'sent' | 'won' | 'lost'
) {
  const user = await getOrCreateUser()
  const { error } = await supabaseAdmin
    .from('proposals')
    .update({ status })
    .eq('id', id)
    .eq('user_id', user.id)
  if (error) throw new Error(error.message)
}

export async function deleteProposal(id: string) {
  const user = await getOrCreateUser()
  const { error } = await supabaseAdmin
    .from('proposals')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)
  if (error) throw new Error(error.message)
}

// ✅ Get scheduled emails for a proposal
export async function getScheduledEmails(proposalId: string) {
  const user = await getOrCreateUser()
  const { data, error } = await supabaseAdmin
    .from('scheduled_emails')
    .select('*')
    .eq('proposal_id', proposalId)
    .eq('user_id', user.id)
    .order('email_number', { ascending: true })
  if (error) throw new Error(error.message)
  return data ?? []
}

// ✅ Cancel scheduled emails
export async function cancelScheduledEmails(proposalId: string) {
  const user = await getOrCreateUser()
  const { error } = await supabaseAdmin
    .from('scheduled_emails')
    .update({ status: 'cancelled' })
    .eq('proposal_id', proposalId)
    .eq('user_id', user.id)
    .eq('status', 'pending')
  if (error) throw new Error(error.message)
}