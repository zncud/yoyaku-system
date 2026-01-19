import { NextConfig } from "next";
import { setupDevPlatform } from "@cloudflare/next-on-pages/next-dev";

const nextConfig: NextConfig = {
  /* config options here */
};

// 開発環境の時だけCloudflareのシミュレーターを動かす設定
if (process.env.NODE_ENV === "development") {
  setupDevPlatform();
}

export default nextConfig;