import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase URL and/or anonymous key are missing. Make sure to set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file.'
    )
  }
  
  if (supabaseUrl.includes('YOUR_SUPABASE_PROJECT_URL')) {
      throw new Error('Supabase URL is not configured. Please replace the placeholder in your .env.local file.')
  }

  return createBrowserClient(
    supabaseUrl,
    supabaseAnonKey
  )
}
