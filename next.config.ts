import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/programs', destination: '/kindercare-1', permanent: true },
      { source: '/about-1', destination: '/about', permanent: true },
      { source: '/summer-camps', destination: '/summer-camps-1', permanent: true },
    ]
  },
  transpilePackages: ['payload-page-layout'],
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/media/**' }],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
