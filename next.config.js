import path from 'path';
import { fileURLToPath } from 'url';
import bundleAnalyzer from '@next/bundle-analyzer';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  reactStrictMode: true,
  compress: true,
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Removing build-time ignore settings so TypeScript and ESLint issues
  // are surfaced and fixed rather than bypassed.
  experimental: {
    optimizePackageImports: [
      'framer-motion',
      'lucide-react',
      'gsap',
      '@radix-ui/react-accordion',
      '@radix-ui/react-avatar',
      '@radix-ui/react-checkbox',
      '@radix-ui/react-dialog',
      '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-label',
      '@radix-ui/react-navigation-menu',
      '@radix-ui/react-popover',
      '@radix-ui/react-scroll-area',
      '@radix-ui/react-select',
      '@radix-ui/react-separator',
      '@radix-ui/react-slot',
      '@radix-ui/react-switch',
      '@radix-ui/react-tabs',
      '@radix-ui/react-toast',
      '@radix-ui/react-tooltip',
      '@radix-ui/react-alert-dialog',
      '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-collapsible',
      '@radix-ui/react-context-menu',
      '@radix-ui/react-hover-card',
      '@radix-ui/react-menubar',
      '@radix-ui/react-progress',
      '@radix-ui/react-radio-group',
      '@radix-ui/react-slider',
      '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group'
    ]
  },
  webpack: (config, { isServer }) => {
    // Optimize bundle size
    config.optimization = {
      ...config.optimization,
      usedExports: true,
      sideEffects: true,
      moduleIds: 'deterministic',
      // Enable more aggressive tree shaking
      concatenateModules: true,
    };

    // Reduce chunk size for better performance
    config.optimization.splitChunks = {
      chunks: 'all',
      maxSize: 244000, // Limit chunks to ~244KB for better caching
      cacheGroups: {
        default: false,
        vendors: false,
        // Split framework chunks
        framework: {
          name: 'framework',
          test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
          priority: 40,
          enforce: true,
        },
        // Split animation libraries into smaller chunks
        framerMotion: {
          name: 'framer-motion',
          test: /[\\/]node_modules[\\/](framer-motion)[\\/]/,
          priority: 35,
          enforce: true,
        },
        gsap: {
          name: 'gsap',
          test: /[\\/]node_modules[\\/](gsap)[\\/]/,
          priority: 34,
          enforce: true,
        },
        lenis: {
          name: 'lenis',
          test: /[\\/]node_modules[\\/](lenis)[\\/]/,
          priority: 33,
          enforce: true,
        },
        // Split UI library chunks
        ui: {
          name: 'ui',
          test: /[\\/]node_modules[\\/](@radix-ui)[\\/]/,
          priority: 20,
          enforce: true,
        },
        // Split icon library
        icons: {
          name: 'icons',
          test: /[\\/]node_modules[\\/](lucide-react|react-icons)[\\/]/,
          priority: 25,
          enforce: true,
        },
        // Split other vendor chunks
        vendor: {
          name: 'vendor',
          chunks: 'all',
          test: /node_modules/,
          priority: 10
        },
        // Split common chunks
        common: {
          name: 'common',
          minChunks: 2,
          chunks: 'all',
          priority: 5,
          reuseExistingChunk: true,
          enforce: true
        }
      }
    };

    return config;
  },
};

export default withBundleAnalyzer(nextConfig);
