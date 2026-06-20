import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client (Server Components, Server Actions, Route
 * Handlers). Still uses the `anon` key — access control for the admin
 * moderation actions is enforced via RLS policies tied to an authenticated
 * Supabase Auth session (see /supabase/schema.sql), not via this client.
 *
 * Requires:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 */
export function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

export function hasSupabaseConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
