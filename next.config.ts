import type { NextConfig } from "next";

// Security headers applied to every response. These address the Lighthouse
// "Best Practices" trust-and-safety checks (HSTS, clickjacking, MIME sniffing,
// referrer, permissions) without a strict CSP (which would break GTM/Pixel).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()"
  }
];

/*
 * Hostname allowed for next/image optimisation of remote blog images.
 * Set NEXT_PUBLIC_IMAGE_HOST to your image CDN's hostname (e.g.
 * "res.cloudinary.com"). Left unset, only local /public images are optimised
 * and remote CMS URLs fall back to a plain <img> (see components/blog/BlogImage.tsx).
 */
const imageHost = process.env.NEXT_PUBLIC_IMAGE_HOST?.trim();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF first, WebP second — both far smaller than the source at the same
    // quality; the browser negotiates whichever it supports.
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageHost ? [{ protocol: "https", hostname: imageHost }] : []
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  webpack(config, { dev }) {
    if (dev) {
      config.cache = false;
    }

    return config;
  }
};

export default nextConfig;
