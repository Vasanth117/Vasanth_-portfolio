import os from "node:os";
import type { NextConfig } from "next";

function lanDevOrigins() {
  const origins = new Set<string>();
  const hostname = os.hostname().replace(/\.local$/i, "");
  if (hostname) {
    origins.add(hostname);
    origins.add(`${hostname}.local`);
  }

  for (const addrs of Object.values(os.networkInterfaces())) {
    for (const addr of addrs ?? []) {
      const ipv4 = addr.family === "IPv4";
      if (!ipv4 || addr.internal || addr.address.startsWith("169.254.")) continue;
      origins.add(addr.address);
    }
  }

  return [...origins];
}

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
  allowedDevOrigins: lanDevOrigins(),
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
