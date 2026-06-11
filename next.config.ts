import type { NextConfig } from "next";

import { PRODUCT_IMAGE_REMOTE_PATTERNS } from "./src/lib/product-images";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  distDir: isDevelopment ? ".next-dev" : ".next",
  images: {
    remotePatterns: PRODUCT_IMAGE_REMOTE_PATTERNS,
  },
};

export default nextConfig;
