import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Admin Supabase client — uses the SERVICE ROLE key, which bypasses Row
 * Level Security entirely. This must NEVER be imported into client code or
 * exposed to the browser (the "server-only" import above throws at build
 * time if anything tries to bundle this into a Client Component).
 *
 * Why this exists: our /admin/* routes are protected by a simple cookie
 * gate (see middleware.ts + app/actions/admin.ts), not a real Supabase Auth
 * session. That means requests from admin server actions don't carry a
 * Supabase "authenticated" role, so RLS policies scoped `to authenticated`
 * would silently reject them. Once middleware has already confirmed the
 * request is from an authenticated admin, it's correct and standard
 * practice to use the service role for that mutation server-side.
 *
 * Every function that uses this client MUST only ever be called from code
 * already behind the admin cookie gate (server actions in app/actions/, or
 * pages under app/admin/). Never call it from a publicly reachable action.
 *
 * If you upgrade to real Supabase Auth later (see README), you can drop
 * this file and rely on RLS `to authenticated` policies instead.
 */
export function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) return null;

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

export function hasSupabaseAdminConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
