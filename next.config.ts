import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        formats: ['image/webp', 'image/avif'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    allowedDevOrigins: ["*.replit.dev", "*.repl.co"],
    // Enable compression and optimization
    compress: true,
    poweredByHeader: false,
    // Optimize bundle splitting
    experimental: {
        optimizePackageImports: ['framer-motion', 'lucide-react'],
    },
    // Remove cache headers for development to fix initial load issues
};

export default nextConfig;
