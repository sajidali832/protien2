/** @type {import('next').NextConfig} */
import withPWA from "next-pwa";

const isDev = process.env.NODE_ENV === "development";

const pwaConfig = {
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: isDev,
};

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default withPWA(pwaConfig)(nextConfig);
