import type { NextConfig } from "next";

/**
 * Normal builds target Vercel. For GitHub Pages we produce a static export
 * under the repository subpath (`/allstuffdata`), which Pages serves directly.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const repo = "allstuffdata-course";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isPages ? "export" : undefined,
  basePath: isPages ? `/${repo}` : undefined,
  assetPrefix: isPages ? `/${repo}/` : undefined,
  trailingSlash: isPages,
  images: { unoptimized: true },
};

export default nextConfig;
