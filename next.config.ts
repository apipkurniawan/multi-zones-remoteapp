import type { NextConfig } from "next";

const remoteAppOrigin =
  process.env.NEXT_PUBLIC_REMOTE_APP_ORIGIN ??
  process.env.REMOTE_APP_ORIGIN ??
  "http://localhost:3002";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  assetPrefix: remoteAppOrigin,
};

export default nextConfig;
