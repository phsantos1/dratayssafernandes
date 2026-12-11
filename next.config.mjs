import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const config = {
  async headers() {
    return [{ source: "/media/clinico/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }] }];
  },
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: false,
};

export default config;
