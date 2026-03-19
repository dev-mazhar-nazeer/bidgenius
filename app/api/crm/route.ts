import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'

async function getUser(userId: string) {
  const { data } = await supabaseAdmin
    .from('users').select('id').eq('clerk_id', userId).single()
  return data
}

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const user = await getUser(userId)
    if (!user) return NextResponse.json({ clients: [] })

    const { data } = await supabaseAdmin
      .from('crm_clients').select('*').eq('user_id', user.id)
      .order('created_at', { ascending: false })

    return NextResponse.json({ clients: data ?? [] })
  } catch {
    return NextResponse.json({ clients: [] })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const user = await getUser(userId)
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const body = await req.json()
    const { data, error } = await supabaseAdmin
      .from('crm_clients')
      .insert({ ...body, user_id: user.id })
      .select().single()

    if (error) throw new Error(error.message)
    return NextResponse.json({ client: data })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 })
  }
}