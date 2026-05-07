import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        formats: ['image/webp', 'image/avif'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        qualities: [75, 85],
        minimumCacheTTL: 60 * 60 * 24, // 24 hours instead of 30 days
    },
    // allowedDevOrigins: ["*.replit.dev", "*.repl.co"], // Removed - no longer using Replit
    // Enable compression and optimization
    compress: true,
    poweredByHeader: false,
    
    // Fix turbopack root warning
    turbopack: {
        root: process.cwd(),
    },
    
    // Optimize bundle splitting and reduce unused code
    experimental: {
        optimizePackageImports: ['framer-motion', 'lucide-react', 'three'],
        // optimizeCss: true, // Disabled to prevent critters module error
        optimizeServerReact: true,
    },
    
    // Configure webpack for better optimization
    webpack: (config, { dev, isServer }) => {
        // Handle Three.js properly
        if (!isServer) {
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
            };
        }

        // Reduce bundle size by optimizing imports
        if (!dev && !isServer) {
            config.optimization.splitChunks = {
                chunks: 'all',
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendors',
                        chunks: 'all',
                        priority: 10,
                        enforce: true,
                    },
                    common: {
                        name: 'common',
                        minChunks: 2,
                        chunks: 'all',
                        priority: 5,
                        reuseExistingChunk: true,
                        enforce: true,
                    },
                    // Split framer-motion separately as it's large
                    framer: {
                        test: /[\\/]node_modules[\\/]framer-motion/,
                        name: 'framer-motion',
                        chunks: 'all',
                        priority: 20,
                        enforce: true,
                    },
                    // Split lucide-react icons
                    icons: {
                        test: /[\\/]node_modules[\\/]lucide-react/,
                        name: 'icons',
                        chunks: 'all',
                        priority: 15,
                        enforce: true,
                    },
                },
            };
            
            // Reduce unused code
            config.optimization.usedExports = true;
            config.optimization.sideEffects = false;
        }
        
        return config;
    },
    
    // Headers for efficient caching with dynamic clearing
    async headers() {
        return [
            {
                source: '/_next/static/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            // Allow back/forward cache but prevent stale content
            {
                source: '/projects',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'private, max-age=0, must-revalidate',
                    },
                ],
            },
            {
                source: '/project-detail',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'private, max-age=0, must-revalidate',
                    },
                ],
            },
            {
                source: '/Assets/Images/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, must-revalidate', // 24 hours
                    },
                ],
            },
            {
                source: '/:path*.(css|js|woff|woff2|ttf|eot)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=86400, must-revalidate', // 24 hours with revalidation
                    },
                ],
            },
            {
                source: '/api/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
                    },
                    {
                        key: 'Pragma',
                        value: 'no-cache',
                    },
                    {
                        key: 'Expires',
                        value: '0',
                    },
                ],
            },
        ];
    },
    
    // Redirects for better SEO and performance
    async redirects() {
        return [];
    },
    
    // API routes for cache management
    async rewrites() {
        return [
            {
                source: '/api/cache/clear',
                destination: '/api/cache-clear',
            },
        ];
    },
};

export default nextConfig;
