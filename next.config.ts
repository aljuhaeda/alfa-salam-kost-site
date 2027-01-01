import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mmzurbsrpbmfkqufwejd.supabase.co",
        pathname: "/storage/v1/object/public/room-photos/**",
      },
    ],
  },
  // No framing by other sites, no MIME sniffing. Not no-referrer: native form posts would send `Origin: null`.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
  // The redesign folded /about into the homepage and /rukost into /rooms.
  // Keep old links (and the portfolio case study) alive.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/rukost", destination: "/rooms#rukost", permanent: true },
    ];
  },
};

export default nextConfig;
