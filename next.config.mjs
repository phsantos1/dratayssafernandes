import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const config = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: false,
};

export default config;
