import type { NextConfig } from "next";
import path from "path";

// Old raw-microgreens journal URLs -> their tea-focused replacements (301 keeps any link equity).
const RETIRED_JOURNAL_SLUGS: Record<string, string> = {
  "how-to-grow-microgreens-at-home-in-india": "can-you-make-tea-from-microgreens",
  "best-microgreens-and-their-benefits": "best-microgreens-for-tea",
  "buy-microgreens-in-bangalore": "buy-herbal-tea-in-bangalore",
  "broccoli-microgreens-benefits-nutrition-recipes": "broccoli-microgreen-tea",
  "microgreens-vs-sprouts": "microgreen-tea-benefits-when-to-drink",
  "do-microgreens-have-protein": "best-microgreens-for-tea",
  "microgreens-for-weight-loss": "herbal-tea-for-weight-loss",
  "best-microgreens-recipes-salads-smoothies": "herbal-tea-recipes-hot-iced-and-masala",
  "microgreens-for-diabetes": "guava-leaf-tea-benefits-and-side-effects",
  "microgreens-side-effects-and-safety": "herbal-tea-side-effects-and-safety",
  "how-to-store-microgreens": "how-to-store-herbal-tea",
  "sunflower-and-pea-shoots-benefits": "sunflower-microgreen-tea",
  "microgreens-for-kids": "herbal-tea-for-kids",
  "why-microgreens-beat-full-grown-vegetables": "why-we-put-microgreens-in-tea",
  "keeping-your-greens-alive-for-a-week": "how-to-store-herbal-tea",
  "five-ways-we-use-pea-shoots-at-home": "herbal-tea-recipes-hot-iced-and-masala",
};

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
      ...Object.entries(RETIRED_JOURNAL_SLUGS).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: true,
      })),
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