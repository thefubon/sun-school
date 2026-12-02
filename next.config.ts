import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  allowedDevOrigins: ['sun-lilia.ru'],
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_ASSET_VERSION: process.env.NODE_ENV === 'development' ? 'dev' : Date.now().toString(36),
  },
}

export default nextConfig
