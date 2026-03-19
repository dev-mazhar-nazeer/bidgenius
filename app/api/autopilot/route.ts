import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/server'

// ── GET: settings + draft queue ───────────────────────────────────────────
export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users').select('id').eq('clerk_id', userId).single()
    if (!user) return NextResponse.json({ settings: null, drafts: [] })

    const [{ data: settings }, { data: drafts }] = await Promise.all([
      supabaseAdmin
        .from('autopilot_settings')
        .select('*')
        .eq('user_id', user.id)
        .single(),
      supabaseAdmin
        .from('autopilot_drafts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(30),
    ])

    return NextResponse.json({ settings: settings ?? null, drafts: drafts ?? [] })
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Failed' }, { status: 500 })
  }
}

// ── POST: save/update settings ────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users').select('id').eq('clerk_id', userId).single()
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const body = await req.json()

    const { data: settings, error } = await supabaseAdmin
      .from('autopilot_settings')
      .upsert({
        user_id:           user.id,
        active:            body.active           ?? true,
        min_fit_score:     body.minFitScore       ?? 70,
        auto_send:         body.autoSend          ?? false,
        max_per_day:       body.maxPerDay         ?? 5,
        tone:              body.tone              ?? 'professional',
        review_window_hrs: body.reviewWindowHrs   ?? 12,
        notify_email:      body.notifyEmail       ?? true,
        updated_at:        new Date().toISOString(),
      }, { onConflict: 'user_id' })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return NextResponse.json({ settings })

  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Save failed' }, { status: 500 })
  }
}

// ── PATCH: approve / reject / edit a draft ────────────────────────────────
export async function PATCH(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: user } = await supabaseAdmin
      .from('users').select('id').eq('clerk_id', userId).single()
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const { draftId, action, editedText } = await req.json()
    // action: 'approve' | 'reject' | 'edit'

    const updateData: Record<string, unknown> = {
      status:     action === 'reject' ? 'rejected' : action === 'approve' ? 'approved' : 'edited',
      updated_at: new Date().toISOString(),
    }
    if (editedText) updateData.proposal_text = editedText

    const { data: draft, error } = await supabaseAdmin
      .from('autopilot_drafts')
      .update(updateData)
      .eq('id', draftId)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) throw new Error(error.message)
    return NextResponse.json({ draft })

  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Update failed' }, { status: 500 })
  }
}