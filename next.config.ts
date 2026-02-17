import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        unoptimized: true,
    },
    allowedDevOrigins: ["*.replit.dev", "*.repl.co"],
};

export default nextConfig;
