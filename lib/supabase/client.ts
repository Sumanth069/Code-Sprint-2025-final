import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error(
      "[v0] Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY",
    )
    throw new Error("Missing Supabase environment variables")
  }

  try {
    new URL(supabaseUrl)
  } catch (error) {
    console.error("[v0] Invalid Supabase URL format:", supabaseUrl)
    throw new Error("Invalid Supabase URL format. Please check your NEXT_PUBLIC_SUPABASE_URL environment variable.")
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
