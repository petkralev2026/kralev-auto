import { createClient } from "@supabase/supabase-js";

/**
 * Browser-side Supabase client. Used by the public review submission form.
 * Relies entirely on the `anon` key + Row Level Security — never expose the
 * service role key to the client.
 *
 * Requires:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 * (see .env.example)
 */
export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: true },
  });
}
