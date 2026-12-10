import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['payload-page-layout'],
  images: { localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/media/**' }] },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
