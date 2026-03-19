import { auth, currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'
import SettingsClient from '@/components/shared/SettingsClient'

export default async function SettingsPage() {
  const { userId } = await auth()
  const clerkUser  = await currentUser()

  let dbUser = null
  if (userId) {
    const { data } = await supabaseAdmin
      .from('users').select('*').eq('clerk_id', userId).single()
    dbUser = data
  }

  return (
    <SettingsClient
      user={{
        name:      `${clerkUser?.firstName ?? ''} ${clerkUser?.lastName ?? ''}`.trim(),
        email:     clerkUser?.emailAddresses?.[0]?.emailAddress ?? '',
        imageUrl:  clerkUser?.imageUrl ?? '',
        plan:      dbUser?.plan ?? 'free',
        proposalsUsed:  dbUser?.proposals_used ?? 0,
        proposalsLimit: dbUser?.proposals_limit ?? 3,
        memberSince:    dbUser?.created_at ?? new Date().toISOString(),
      }}
    />
  )
}