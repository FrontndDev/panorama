import type { NextConfig } from 'next'
// import withBundleAnalyzer from '@next/bundle-analyzer'
//
// const withAnalyzer = withBundleAnalyzer({
//   enabled: process.env.ANALYZE === 'true',
// })

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // remotePatterns: [],
  },
  turbopack: {
    resolveAlias: {
      underscore: 'lodash',
    },
    resolveExtensions: ['.mdx', '.tsx', '.ts', '.jsx', '.js', '.json'],
  },
  compress: true,
  poweredByHeader: false,
  // compiler: {
  //   removeConsole: process.env.NODE_ENV === 'production',
  // },
  experimental: {
    optimizePackageImports: ['react-aria-components'],
  },
  httpAgentOptions: {
    keepAlive: true,
  },
}

export default nextConfig
