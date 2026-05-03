import { createClient, SupabaseClient } from '@supabase/supabase-js'

let _supabase: SupabaseClient | null = null
let _supabaseAdmin: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    _supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  }
  return _supabase
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
  }
  return _supabaseAdmin
}

// Database types
export interface UserRecord {
  id: string
  clerk_id: string
  email: string
  plan: 'free' | 'pro'
  reports_generated_this_month: number
  billing_period_start: string | null
  created_at: string
}

export interface ReportRecord {
  id: string
  user_id: string
  title: string
  subject: string
  model_used: string
  content: string
  is_partial: boolean
  created_at: string
}
