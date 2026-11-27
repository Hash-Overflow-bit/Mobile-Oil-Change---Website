import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root: a stray lockfile higher up the disk otherwise confuses Next's root detection.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
