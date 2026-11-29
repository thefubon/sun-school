import type { NextConfig } from 'next'

const assetVersion =
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ??
  (process.env.NODE_ENV === 'development' ? 'dev' : '1')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['sun-lilia.ru'],
  env: {
    NEXT_PUBLIC_ASSET_VERSION: assetVersion,
  },
  images: {
    unoptimized: process.env.NODE_ENV === 'development',
    minimumCacheTTL: 60,
    // High quality defaults; first value is used when `quality` is omitted on <Image>.
    qualities: [92, 95, 100],
    // WebP only — less aggressive than AVIF at the same quality setting.
    formats: ['image/webp'],
    // Widths aligned with layout (max-w-7xl ≈ 1280px) and 2× retina, not 4K downscales.
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1920],
    imageSizes: [256, 384, 512, 640, 768, 960],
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
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        source: '/documents/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/pdf',
          },
          {
            key: 'Content-Disposition',
            value: 'inline',
          },
        ],
      },
    ]
  },
}

export default nextConfig
