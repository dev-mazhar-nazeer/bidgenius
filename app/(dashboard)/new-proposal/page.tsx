'use client'

import { useState } from 'react'
import { useCompletion } from '@ai-sdk/react'
import { useRouter } from 'next/navigation'
import ProposalForm from '@/components/proposal/ProposalForm'
import ProposalOutput from '@/components/proposal/ProposalOutput'
// import { generateContract, generateFollowupEmails } from '@/lib/ai/generate'
import { saveProposal, checkUsageLimit } from '@/actions/proposals'
import type { ClientAnalysis, FollowupEmail, ServiceType } from '@/types'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

export default function NewProposalPage() {
  const router = useRouter()
  // Component ke andar:
const searchParams = useSearchParams()
const prefillBrief = searchParams.get('brief') ?? ''

  const [contractText, setContractText]       = useState('')
  const [followupEmails, setFollowupEmails]   = useState<FollowupEmail[]>([])
  const [isLoadingExtras, setIsLoadingExtras] = useState(false)
  const [isSaving, setIsSaving]               = useState(false)
  const [savedId, setSavedId]                 = useState<string | null>(null)
  const [limitError, setLimitError]           = useState('')
  const [serviceType, setServiceType] = useState<ServiceType>('web-dev')



  
const { completion, isLoading, complete } = useCompletion({
  api: '/api/generate',
  streamProtocol: 'text',
  onFinish: async (_, completion) => {
    if (!formData) return
    setIsLoadingExtras(true)
    try {
      // ✅ Server API route call karo — direct import nahi
      const res = await fetch('/api/generate-extras', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brief:          formData.brief,
          serviceType:    formData.serviceType,
          proposalText:   completion,
          clientAnalysis: formData.clientAnalysis,
        }),
      })

      if (!res.ok) throw new Error('Failed to generate extras')

      const { contract, emails } = await res.json()
      setContractText(contract)
      setFollowupEmails(emails)
    } catch (err) {
      console.error('Failed to generate extras:', err)
    } finally {
      setIsLoadingExtras(false)
    }
  },
})

  // types update
const [formData, setFormData] = useState<{
  brief: string
  serviceType: ServiceType
  clientAnalysis: ClientAnalysis | null
  clientUrl: string
  platform: string
  targetType: 'freelance' | 'direct_client' | 'agency'
  clientEmail: string
} | null>(null)

// handleGenerate update
async function handleGenerate(data: {
  brief: string
  serviceType: ServiceType
  clientAnalysis: ClientAnalysis | null
  clientUrl: string
  platform: string
  targetType: 'freelance' | 'direct_client' | 'agency'
}) {
  setLimitError('')
  setSavedId(null)

  const { allowed, used, limit } = await checkUsageLimit()
  if (!allowed) {
    setLimitError(`Free plan limit reached (${used}/${limit}). Please upgrade to Pro.`)
    return
  }

  setFormData(data)
  setContractText('')
  setFollowupEmails([])

  await complete('', {
    body: {
      brief:          data.brief,
      serviceType:    data.serviceType,
      clientAnalysis: data.clientAnalysis,
      platform:       data.platform,        // ✅ add
      targetType:     data.targetType,      // ✅ add
    },
  })
}

async function handleSave() {
  if (!formData || !completion) return
  setIsSaving(true)
  try {
    const saved = await saveProposal({
      brief:          formData.brief,
      serviceType:    formData.serviceType,
      clientUrl:      formData.clientUrl,
      clientAnalysis: formData.clientAnalysis,
      proposalText:   completion,
      contractText:   contractText,
      followupEmails: followupEmails,
      clientEmail:    formData.clientEmail,  // ✅ add
    })
    setSavedId(saved.id)
  } catch (err) {
    console.error('Save failed:', err)
  } finally {
    setIsSaving(false)
  }
}

  const showOutput    = completion || isLoading || isLoadingExtras
  const canSave       = completion && !isLoading && !isLoadingExtras && !savedId
  const isAnythingLoading = isLoading || isLoadingExtras

  return (
    <div className="max-w-[1100px]">

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h2 className="font-[--font-poppins] text-[22px] font-bold text-[--color-text-primary] tracking-[-0.3px]">
            Generate New Proposal
          </h2>
          <p className="text-[13.5px] text-[--color-text-muted] mt-1">
            Paste the project brief and let AI write a winning proposal in 60 seconds
          </p>
        </div>

        {/* Save Button */}
        {canSave && (
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                  <polyline points="17 21 17 13 7 13 7 21"/>
                  <polyline points="7 3 7 8 15 8"/>
                </svg>
                Save Proposal
              </span>
            )}
          </button>
        )}

        {/* Saved confirmation */}
        {savedId && (
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-[--color-success]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Saved!
            </span>
            <button
              onClick={() => router.push(`/proposals/${savedId}`)}
              className="btn-secondary h-9 px-3.5 text-[13px]"
            >
              View →
            </button>
          </div>
        )}
      </div>

      {/* Limit Error */}
      {limitError && (
        <div className="flex items-center gap-3 p-4 mb-5 bg-red-50 border border-red-200 rounded-xl">
          <span className="text-[--color-danger] text-[20px]">⚠️</span>
          <div className="flex-1">
            <p className="text-[13.5px] font-semibold text-[--color-danger]">{limitError}</p>
          </div>
          <button
            onClick={() => router.push('/settings')}
            className="btn-primary text-[13px] h-9 px-4"
          >
            Upgrade
          </button>
        </div>
      )}

      {/* Main Grid */}
      <div className={`grid gap-6 transition-all duration-300 ${showOutput ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-[640px]'}`}>
        <div className="card p-6">
          <ProposalForm
            onGenerate={handleGenerate}
            isGenerating={isAnythingLoading}
          />
        </div>
        {showOutput && (
          <ProposalOutput
            proposalText={completion}
            contractText={contractText}
            followupEmails={followupEmails}
            isStreaming={isLoading}
            isLoadingExtras={isLoadingExtras}
          />
        )}
      </div>
    </div>
  )
}