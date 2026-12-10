import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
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