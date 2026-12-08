import type { NextConfig } from "next";

// Basic security headers sent with every page and file.
// A Content-Security-Policy is intentionally left out for now: it needs careful
// setup so it doesn't block the inline theme script in app/layout.tsx.
const securityHeaders = [
  // Don't let the browser guess file types (blocks MIME-sniffing attacks).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Don't allow other sites to show this site inside a frame (clickjacking).
  { key: "X-Frame-Options", value: "DENY" },
  // Send only the domain (not the full URL) when linking to other sites.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // This site doesn't need these browser features, so turn them off.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
