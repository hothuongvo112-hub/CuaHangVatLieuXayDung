import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CẤU HÌNH CHO PHÉP TẢI ẢNH TỪ TRANG UNSPLASH
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  
  /* Giữ nguyên toàn bộ cấu hình cũ bên dưới của bạn */
  experimental: {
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