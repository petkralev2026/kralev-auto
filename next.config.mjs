/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Premium car photography typically lives on Supabase Storage or a CDN.
    // Add your real domains here once assets are hosted, e.g.:
    // remotePatterns: [{ protocol: 'https', hostname: '*.supabase.co' }],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;
