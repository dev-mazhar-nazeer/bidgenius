'use client'

import { UserProfile } from '@clerk/nextjs'
import { useState } from 'react'

interface Props {
  user: {
    name:           string
    email:          string
    imageUrl:       string
    plan:           string
    proposalsUsed:  number
    proposalsLimit: number
    memberSince:    string
  }
}

const PLANS = [
  {
    key: 'free', name: 'Free', price: '$0', period: '/month',
    features: ['3 proposals/month', 'Basic contract', 'PDF export', 'Email support'],
    cta: 'Current Plan', current: true,
  },
  {
    key: 'pro', name: 'Pro', price: '$19', period: '/month',
    features: ['Unlimited proposals', 'AI contract + follow-ups', 'Brand voice training', 'Job scanner', 'Win rate analytics', 'Priority support'],
    cta: 'Upgrade to Pro', current: false, highlight: true,
  },
  {
    key: 'agency', name: 'Agency', price: '$39', period: '/month',
    features: ['Everything in Pro', 'Up to 5 team members', 'White-label PDFs', 'Advanced CRM', 'WhatsApp support'],
    cta: 'Upgrade to Agency', current: false,
  },
]

export default function SettingsClient({ user }: Props) {
  const [activeTab, setActiveTab] = useState<'profile' | 'billing' | 'plan'>('profile')

  const usagePct = Math.round((user.proposalsUsed / user.proposalsLimit) * 100)

  return (
    <div className="max-w-[860px]">

      {/* Header */}
      <div className="mb-6">
        <h2 className="font-[--font-poppins] text-[22px] font-bold text-[#0A0F2E] tracking-[-0.3px]">
          Settings
        </h2>
        <p className="text-[13.5px] text-[#9BA5CC] mt-1">
          Manage your profile, plan, and billing
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[#F1F3FC] rounded-xl w-fit mb-6">
        {[
          { key: 'profile', label: '👤 Profile'   },
          { key: 'plan',    label: '⚡ Plan'       },
          { key: 'billing', label: '💳 Billing'   },
        ].map(t => (
          <button key={t.key}
            onClick={() => setActiveTab(t.key as typeof activeTab)}
            className={`px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all
              ${activeTab === t.key
                ? 'bg-white text-[#1B3FE8] shadow-sm'
                : 'text-[#9BA5CC] hover:text-[#5A6490]'
              }`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="flex flex-col gap-5">

          {/* User summary card */}
          <div className="card p-6">
            <div className="flex items-center gap-5 mb-6">
              {user.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.imageUrl} alt={user.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#E4E8F8]"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B3FE8] to-[#00D4AA]
                  flex items-center justify-center text-white text-[22px] font-bold">
                  {user.name?.[0] ?? user.email?.[0] ?? 'U'}
                </div>
              )}
              <div>
                <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">
                  {user.name || 'Your Name'}
                </p>
                <p className="text-[13.5px] text-[#9BA5CC] mt-0.5">{user.email}</p>
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full mt-2
                  ${user.plan === 'pro'
                    ? 'bg-[#EEF2FF] text-[#1B3FE8]'
                    : user.plan === 'agency'
                    ? 'bg-[#F3E8FF] text-[#7C3AED]'
                    : 'bg-[#F1F3FC] text-[#9BA5CC]'
                  }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#E4E8F8]">
              {[
                { label: 'Proposals Used',     value: `${user.proposalsUsed}/${user.proposalsLimit}` },
                { label: 'Member Since',        value: new Date(user.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
                { label: 'Account Status',      value: 'Active' },
              ].map(s => (
                <div key={s.label} className="text-center p-3 bg-[#F8F9FF] rounded-xl">
                  <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">{s.value}</p>
                  <p className="text-[11px] text-[#9BA5CC] mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Clerk UserProfile */}
          <div className="card overflow-hidden">
            <div className="card-header">
              <p className="card-title">Profile Settings</p>
              <p className="card-subtitle">Update name, email, password, and connected accounts</p>
            </div>
            <div className="p-4">
              <UserProfile
                appearance={{
                  elements: {
                    card:             'shadow-none border-0 !bg-transparent',
                    navbar:           '!hidden',
                    pageScrollBox:    '!p-0',
                    rootBox:          '!w-full',
                    headerTitle:      '!hidden',
                    headerSubtitle:   '!hidden',
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Plan Tab */}
      {activeTab === 'plan' && (
        <div className="flex flex-col gap-5">

          {/* Usage */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="card-title">Monthly Usage</p>
              <span className="text-[13px] font-semibold text-[#1B3FE8]">
                {user.proposalsUsed} / {user.proposalsLimit} proposals
              </span>
            </div>
            <div className="h-3 bg-[#F1F3FC] rounded-full overflow-hidden">
              <div
                className="h-3 rounded-full transition-all duration-700"
                style={{
                  width: `${Math.min(usagePct, 100)}%`,
                  background: usagePct >= 90
                    ? '#EF4444'
                    : usagePct >= 60
                    ? '#F59E0B'
                    : '#1B3FE8'
                }}
              />
            </div>
            <p className="text-[12px] text-[#9BA5CC] mt-2">
              {user.proposalsLimit - user.proposalsUsed > 0
                ? `${user.proposalsLimit - user.proposalsUsed} proposals remaining this month`
                : 'Monthly limit reached — upgrade to continue'
              }
            </p>
          </div>

          {/* Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANS.map(plan => (
              <div key={plan.key}
                className={`rounded-2xl border overflow-hidden transition-all
                  ${plan.highlight
                    ? 'border-[#1B3FE8] shadow-[0_4px_20px_rgba(27,63,232,0.15)]'
                    : 'border-[#E4E8F8]'
                  }
                  ${user.plan === plan.key ? 'ring-2 ring-[#00C07A]' : ''}
                `}>

                {plan.highlight && (
                  <div className="bg-[#1B3FE8] text-white text-[11px] font-bold text-center py-2 uppercase tracking-widest">
                    Most Popular
                  </div>
                )}

                <div className={`p-5 ${plan.highlight ? 'bg-white' : 'bg-white'}`}>
                  <p className="font-[--font-poppins] text-[15px] font-bold text-[#0A0F2E] mb-1">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-0.5 mb-4">
                    <span className="font-[--font-poppins] text-[30px] font-bold text-[#0A0F2E]">
                      {plan.price}
                    </span>
                    <span className="text-[13px] text-[#9BA5CC]">{plan.period}</span>
                  </div>

                  <ul className="flex flex-col gap-2 mb-5">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                          stroke="#00C07A" strokeWidth="2.5" strokeLinecap="round"
                          className="mt-0.5 shrink-0">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        <span className="text-[12.5px] text-[#5A6490]">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {user.plan === plan.key ? (
                    <button disabled
                      className="w-full h-10 rounded-xl text-[13px] font-semibold
                        bg-[#E6FAF2] text-[#00C07A] border border-[#00C07A]/30 cursor-default">
                      ✓ Current Plan
                    </button>
                  ) : (
                    <button
                      onClick={() => window.location.href = `${process.env.NEXT_PUBLIC_APP_URL}/api/upgrade?plan=${plan.key}`}
                      className={`w-full h-10 rounded-xl text-[13px] font-semibold transition-all
                        ${plan.highlight
                          ? 'bg-[#1B3FE8] text-white hover:bg-[#1535CC] shadow-[0_4px_12px_rgba(27,63,232,0.3)]'
                          : 'bg-[#F1F3FC] text-[#0A0F2E] hover:bg-[#E4E8F8]'
                        }`}>
                      {plan.cta}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="card p-8 flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[28px]">
            💳
          </div>
          <div>
            <p className="font-[--font-poppins] text-[18px] font-bold text-[#0A0F2E]">
              Billing Management
            </p>
            <p className="text-[13.5px] text-[#9BA5CC] mt-1.5 max-w-[360px] leading-relaxed">
              Manage your subscription, update payment method, and view invoices through our billing portal.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button
              onClick={() => window.open('https://app.lemonsqueezy.com/my-orders', '_blank')}
              className="btn-primary">
              Open Billing Portal →
            </button>
            <button
              onClick={() => setActiveTab('plan')}
              className="btn-secondary">
              View Plans
            </button>
          </div>
          <div className="mt-4 p-4 bg-[#F8F9FF] rounded-xl border border-[#E4E8F8] text-left w-full max-w-[400px]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#9BA5CC]">Current Plan</span>
              <span className="text-[13px] font-semibold text-[#0A0F2E] capitalize">{user.plan}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[12px] text-[#9BA5CC]">Billing</span>
              <span className="text-[13px] font-semibold text-[#0A0F2E]">
                {user.plan === 'free' ? 'No charge' : 'Monthly'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}