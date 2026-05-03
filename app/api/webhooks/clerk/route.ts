import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

// TODO: Install svix and add CLERK_WEBHOOK_SECRET to .env.local to verify webhook signatures
// import { Webhook } from 'svix'

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    const eventType: string = payload.type

    if (eventType === 'user.created') {
      const { id: clerkId, email_addresses, primary_email_address_id } = payload.data
      const primaryEmail = email_addresses.find(
        (e: { id: string; email_address: string }) => e.id === primary_email_address_id
      )?.email_address

      await getSupabaseAdmin().from('users').insert({
        clerk_id: clerkId,
        email: primaryEmail ?? '',
        plan: 'free',
        reports_generated_this_month: 0,
        billing_period_start: null,
      })
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Clerk webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}
