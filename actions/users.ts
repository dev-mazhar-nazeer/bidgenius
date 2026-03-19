'use server'

import { auth, currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'

export async function syncUser() {
  const { userId } = await auth()
  if (!userId) throw new Error('Unauthorized')

  const clerkUser = await currentUser()
  if (!clerkUser) throw new Error('User not found')

  const email = clerkUser.emailAddresses[0]?.emailAddress ?? ''
  const name  = `${clerkUser.firstName ?? ''} ${clerkUser.lastName ?? ''}`.trim()

  // Upsert — agar user hai update karo, nahi hai insert karo
  const { data, error } = await supabaseAdmin
    .from('users')
    .upsert(
      { clerk_id: userId, email, name, plan: 'free', proposals_limit: 3 },
      { onConflict: 'clerk_id', ignoreDuplicates: false }
    )
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function getUserPlan() {
  const { userId } = await auth()
  if (!userId) return { plan: 'free', proposals_used: 0, proposals_limit: 3 }

  const { data } = await supabaseAdmin
    .from('users')
    .select('plan, proposals_used, proposals_limit')
    .eq('clerk_id', userId)
    .single()

  return data ?? { plan: 'free', proposals_used: 0, proposals_limit: 3 }
}