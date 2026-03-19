export type Plan = 'free' | 'pro' | 'agency'
export type ProposalStatus = 'draft' | 'sent' | 'won' | 'lost'
export type ServiceType =
  | 'web-dev'
  | 'mobile-dev'
  | 'design'
  | 'writing'
  | 'marketing'
  | 'other'

export interface User {
  id: string
  clerk_id: string
  email: string
  name?: string
  plan: Plan
  proposals_used: number
  proposals_limit: number
  lemon_squeezy_customer_id?: string
  created_at: string
  updated_at: string
}

export interface Proposal {
  id: string
  user_id: string
  title?: string
  client_url?: string
  client_analysis?: ClientAnalysis
  service_type?: ServiceType
  brief: string
  proposal_text?: string
  contract_text?: string
  followup_emails?: FollowupEmail[]
  pdf_url?: string
  status: ProposalStatus
  created_at: string
  updated_at: string
  won_at?: any
}

export interface ClientAnalysis {
  business_name?: string
  industry?: string
  pain_points?: string[]
  keywords?: string[]
  tone?: string
  summary?: string
}

export interface FollowupEmail {
  subject: string
  body: string
  send_after_days: number
}

export interface BrandVoice {
  id: string
  user_id: string
  sample_proposals?: string[]
  voice_summary?: string
  updated_at: string
}
export interface ScheduledEmail {
  id: string
  user_id: string
  proposal_id: string
  to_email: string
  subject: string
  body: string
  send_at: string
  sent_at: string | null
  status: 'pending' | 'sent' | 'failed' | 'cancelled'
  email_number: number
  created_at: string
}