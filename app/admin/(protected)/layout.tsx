import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME } from "@/lib/constants";

/**
 * Auth gate for everything under /admin EXCEPT /admin/login (that page lives
 * outside this route group on purpose, so it isn't gated by itself).
 *
 * This intentionally runs as a Server Component (part of the regular
 * Next.js Server Handler / Node.js function), NOT in middleware.ts /
 * Netlify's Edge Function runtime. Edge Functions on Netlify have their own
 * environment-variable access model (`Netlify.env.*` instead of a
 * guaranteed `process.env` passthrough), which made this check unreliable
 * in practice. Server Components don't have that ambiguity.
 */
export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const expected = process.env.ADMIN_ACCESS_CODE;
  const cookie = cookies().get(ADMIN_COOKIE_NAME)?.value;

  if (!expected || cookie !== expected) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
