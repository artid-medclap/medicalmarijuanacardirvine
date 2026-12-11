import type { NextConfig } from "next";

const policyRedirects = [
  "privacy-policy",
  "hipaa-compliance",
  "consent-for-telehealth",
  "terms-of-use",
  "refund-policy",
  "accessibility-statement",
  "editorial-policy",
  "disclaimer",
].map((slug) => ({
  source: `/${slug}`,
  destination: `/policy/${slug}`,
  permanent: true,
}));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/legal-policy", destination: "/policy", permanent: true },
      { source: "/policy/term-of-use", destination: "/policy/terms-of-use", permanent: true },
      ...policyRedirects,
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
