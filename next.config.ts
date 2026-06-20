import type { NextConfig } from "next"
import path from "path"
import { fileURLToPath } from "url"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const isGithubPages = process.env.GITHUB_PAGES === "true"

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/profile" : "",
  assetPrefix: isGithubPages ? "/profile/" : undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: projectRoot,
}

export default nextConfig