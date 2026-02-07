import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    reactStrictMode: true,
    images: {
        unoptimized: true, // Useful for static exports or if images are external
    },
};

export default nextConfig;
