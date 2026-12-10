'use client'
import { LayoutClientProvider } from 'payload-page-layout/client'

import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'

export function LayoutSlots({ children }: { children: React.ReactNode }) {
  return (
    <LayoutClientProvider link={CMSLink} media={Media}>
      {children}
    </LayoutClientProvider>
  )
}
