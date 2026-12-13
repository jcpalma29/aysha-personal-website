import type { NextConfig } from "next";
import type { RemotePattern } from "next/dist/shared/lib/image-config";

/** Media can be served by Cloudinary, the Strapi server itself or Strapi Cloud's media CDN. */
function strapiImagePatterns(): RemotePattern[] {
  const cloudinaryCloud = process.env.CLOUDINARY_CLOUD_NAME;
  const patterns: RemotePattern[] = [
    {
      protocol: "https",
      hostname: "res.cloudinary.com",
      pathname: cloudinaryCloud ? `/${cloudinaryCloud}/**` : "/**",
    },
    { protocol: "https", hostname: "**.strapiapp.com", pathname: "/**" },
    { protocol: "https", hostname: "**.media.strapiapp.com", pathname: "/**" },
  ];

  const configured = [process.env.STRAPI_URL, process.env.STRAPI_MEDIA_URL].filter(Boolean) as string[];
  for (const value of configured) {
    try {
      const url = new URL(value);
      patterns.push({
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        port: url.port,
        pathname: "/uploads/**",
      });
    } catch {
      console.warn(`[next.config] Ignoring invalid media URL: ${value}`);
    }
  }

  return patterns;
}

const strapiHost = (() => {
  try {
    return new URL(process.env.STRAPI_URL ?? "http://localhost:1337").hostname;
  } catch {
    return "localhost";
  }
})();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    remotePatterns: strapiImagePatterns(),
    qualities: [70, 80],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920, 2400],
    // Local development serves media from localhost:1337; never enabled for remote hosts.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(strapiHost),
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
      { source: "/projects", destination: "/properties", permanent: true },
      { source: "/projects/:slug", destination: "/properties/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
