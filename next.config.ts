import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    serverActions: {
      // CMS publishes send a whole section (e.g. every blog post) to a Server Action. The 1 MB default
      // blocked long posts; Vercel caps request bodies at 4.5 MB, so allow just under that.
      bodySizeLimit: "4400kb",
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "**.blob.vercel-storage.com" },
      // CMS uploads stored on the cms-data branch when Blob storage is not configured.
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/mahadevrollwin/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/about-manifest", destination: "/about-manifest-business-setup-experts/", permanent: true },
      { source: "/services/company-formation", destination: "/services/company-formation-in-dubai-experts/", permanent: true },
      { source: "/services/pro-services", destination: "/services/pro-services-dubai/", permanent: true },
      { source: "/services/visa-services", destination: "/services/visa-services-dubai/", permanent: true },
      { source: "/dubai-company-formation-services", destination: "/", permanent: true },
      { source: "/blog", destination: "/dubai-business-setup-blog/", permanent: false },
      // Arabic locale mirrors of the legacy redirects above
      { source: "/ar/about-manifest", destination: "/ar/about-manifest-business-setup-experts/", permanent: true },
      {
        source: "/ar/services/company-formation",
        destination: "/ar/services/company-formation-in-dubai-experts/",
        permanent: true,
      },
      { source: "/ar/services/pro-services", destination: "/ar/services/pro-services-dubai/", permanent: true },
      { source: "/ar/services/visa-services", destination: "/ar/services/visa-services-dubai/", permanent: true },
      { source: "/ar/dubai-company-formation-services", destination: "/ar/", permanent: true },
      { source: "/ar/blog", destination: "/ar/dubai-business-setup-blog/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
