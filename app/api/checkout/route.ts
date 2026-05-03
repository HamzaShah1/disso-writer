import { NextRequest, NextResponse } from 'next/server'
import { getStripe, STRIPE_PRICE_ID } from '@/lib/stripe'
import { auth } from '@clerk/nextjs/server'

export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  const origin = req.headers.get('origin') ?? process.env.NEXT_PUBLIC_APP_URL!

  const session = await getStripe().checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
    client_reference_id: userId,
    success_url: `${origin}/dashboard?upgraded=true`,
    cancel_url: `${origin}/pricing?cancelled=true`,
  })

  return NextResponse.redirect(session.url!, 303)
}
