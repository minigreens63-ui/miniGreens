import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  experimental: {
    // Barrel packages: only bundle the icons/modules actually used.
    optimizePackageImports: ["@phosphor-icons/react", "@supabase/supabase-js"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536, 1920],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xdjpwulpkuykxrxqalrh.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "minigreenscompany.com" }],
        destination: "https://b2greens.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.minigreenscompany.com" }],
        destination: "https://b2greens.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.b2greens.com" }],
        destination: "https://b2greens.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;