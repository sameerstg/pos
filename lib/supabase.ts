import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

// Only initialize if URL is provided to avoid crashing the app before setup
export const supabase = (supabaseUrl && supabaseUrl !== "yoursupabaseurl")
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null as any
