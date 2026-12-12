import type { NextConfig } from "next";

const sectionRoutes = [
  "about",
  "experience",
  "skills",
  "projects",
  "research",
  "achievements",
  "certifications",
  "notes",
  "contact",
];

const nextConfig: NextConfig = {
  async redirects() {
    return sectionRoutes.map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: false,
    }));
  },
  cacheComponents: true,
  partialPrefetching: true,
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
