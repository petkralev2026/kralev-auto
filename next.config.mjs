/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vehicle photos are now admin-pasted URLs (see /admin/vehicles), so we
    // can't pin this to one host the way a hardcoded mock-data list could.
    // Wildcard is safe here because only the cookie-gated /admin panel can
    // ever set these URLs — it's not public user-generated content.
    // If you'd rather lock this down, replace with the specific host(s)
    // you actually store images on, e.g. '*.supabase.co'.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
