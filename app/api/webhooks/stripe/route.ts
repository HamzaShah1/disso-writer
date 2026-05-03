import { NextRequest, NextResponse } from 'next/server'
import { getStripe } from '@/lib/stripe'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error('Stripe webhook signature error:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as { client_reference_id?: string; customer?: string }
      const clerkId = session.client_reference_id
      if (clerkId) {
        await getSupabaseAdmin()
          .from('users')
          .update({
            plan: 'pro',
            billing_period_start: new Date().toISOString(),
            stripe_customer_id: session.customer,
          })
          .eq('clerk_id', clerkId)
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object as { customer?: string }
      if (subscription.customer) {
        await getSupabaseAdmin()
          .from('users')
          .update({ plan: 'free' })
          .eq('stripe_customer_id', subscription.customer)
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Stripe webhook handler error:', error)
    return NextResponse.json({ error: 'Handler failed' }, { status: 500 })
  }
}
