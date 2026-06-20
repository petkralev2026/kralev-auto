"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME } from "@/lib/constants";

/**
 * Minimal cookie-based gate for /admin, suitable for a solo-owner business
 * that just needs the moderation queue kept private on day one.
 *
 * For production with multiple staff accounts, replace this with real
 * Supabase Auth (supabase.auth.signInWithPassword) and let the RLS policies
 * in /supabase/schema.sql do the authorization — the moderation UI itself
 * does not need to change.
 */
export async function adminLogin(formData: FormData) {
  const code = String(formData.get("code") ?? "");
  const expected = process.env.ADMIN_ACCESS_CODE;

  if (!expected || code !== expected) {
    redirect("/admin/login?error=1");
  }

  cookies().set(ADMIN_COOKIE_NAME, expected, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12, // 12 hours
  });

  redirect("/admin/reviews");
}

export async function adminLogout() {
  cookies().delete(ADMIN_COOKIE_NAME);
  redirect("/admin/login");
}
