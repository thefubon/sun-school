import type { NextConfig } from 'next'

const assetVersion =
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ??
  (process.env.NODE_ENV === 'development' ? 'dev' : '1')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_ASSET_VERSION: assetVersion,
  },
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    minimumCacheTTL: 60,
    localPatterns: [
      {
        pathname: '/assets/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static-maps.yandex.ru',
        pathname: '/1.x/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ]
  },
}

export default nextConfig
