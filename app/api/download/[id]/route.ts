import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// TODO: Fetch real report from Supabase + verify user owns it + is pro
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { userId } = auth()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  // Placeholder content until Supabase is wired up
  const content = `Report ID: ${params.id}\n\n[Report content will appear here once Supabase is connected]`
  const filename = `report-${params.id}.txt`

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
    },
  })
}
