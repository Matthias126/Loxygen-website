import { fileURLToPath } from "node:url";

// Keep in sync with ELEARNING_URL in lib/seo.js.
const ELEARNING_URL = "https://academy.loxygen.world/academy/#e-learning";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this folder. A stray package-lock.json in the
  // user's home folder otherwise makes Turbopack treat the whole home folder
  // as the project, and the dev server runs out of memory.
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
  },
  async redirects() {
    return [
      // loxygen.world (bare domain) is canonical everywhere else in the
      // codebase (SITE_URL) — redirect www so Google doesn't index both as
      // separate pages.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.loxygen.world" }],
        destination: "https://loxygen.world/:path*",
        permanent: true,
      },
      // North Africa Learning Trip 2026 replaced "Africa Roadtrip 2026" —
      // that name now belongs to a separate February trip.
      {
        source: "/africa-roadtrip-2026",
        destination: "/north-africa-learning-trip-2026",
        permanent: true,
      },
      {
        source: "/north-africa-tour-2026",
        destination: "/north-africa-learning-trip-2026",
        permanent: true,
      },
      // Old GoDaddy URLs still indexed by Google (Search Console → "Not
      // found (404)"). Explicit 301s rather than `permanent` (308) since
      // that's what SEO tools check for. Any old blog URL (/start/..., /f/...)
      // not listed here falls through to lib/legacyRedirects.js, which matches
      // it to a blog post by slug.
      {
        source: "/battery-energy-logistics",
        destination: "/bess-logistics-training",
        statusCode: 301,
      },
      {
        source: "/breakbulk-rotterdam",
        destination: "/breakbulk-training",
        statusCode: 301,
      },
      {
        source: "/breakbulk",
        destination: "/breakbulk-training",
        statusCode: 301,
      },
      // Old GoDaddy online store, served at both /ols/... and
      // /e-learning/ols/... (products and categories). Anything without a
      // direct equivalent goes to the e-learning platform.
      {
        source: "/:store(e-learning/ols|ols)/products/incoterms-2020",
        destination: "/courses/mastering-incoterms-2020-for-cross-border-delivery-teams",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/products/europe-learning-tour-live-7-12062026-benelux",
        destination: "/courses/benelux-immersion-week",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/products/breakbulk-shipping-essentials-for-freight-forwarders",
        destination: "/courses/mastering-breakbulk-shipping-for-freight-forwarders",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/products/international-trade-and-transport-english",
        destination: "/courses/international-trade-and-transport",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/products/extra-battery-energy-storage-systems-logistics-3092026-9-am-cet",
        destination: "/bess-logistics-training",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/categories/micro-learning",
        destination: "/micro-learnings",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/categories/europe-learning-experience",
        destination: "/young-forwarders-benelux",
        statusCode: 301,
      },
      {
        source: "/:store(e-learning/ols|ols)/:path*",
        destination: ELEARNING_URL,
        statusCode: 301,
      },
      // The e-learning page was replaced by the separate academy platform.
      {
        source: "/e-learning",
        destination: ELEARNING_URL,
        statusCode: 301,
      },
      {
        source: "/start/f/the-2025-loxygen-sustainability-award-goes-to-zufall",
        destination: "/sustainable-forwarding",
        statusCode: 301,
      },
      {
        source: "/africa-road-trip",
        destination: "/north-africa-learning-trip-2026",
        statusCode: 301,
      },
      {
        source: "/contactform",
        destination: "/contact",
        statusCode: 301,
      },
      // No equivalent on the new site — homepage rather than a 404.
      {
        source: "/tribes-explained",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/share-your-expertise-1",
        destination: "/share-your-expertise",
        statusCode: 301,
      },
      {
        source: "/m/login",
        destination: "/login",
        statusCode: 301,
      },
      {
        source: "/m/create-account",
        destination: "/signup",
        statusCode: 301,
      },
      {
        source: "/m/create",
        destination: "/signup",
        statusCode: 301,
      },
      {
        source: "/m/reset",
        destination: "/forgot-password",
        statusCode: 301,
      },
      // Course slug typo, corrected in the Supabase courses table.
      {
        source: "/courses/mastering-trade-documnetation-for-logistics-coordinators",
        destination: "/courses/mastering-trade-documentation-for-logistics-coordinators",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
