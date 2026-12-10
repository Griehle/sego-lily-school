import Image from 'next/image'
import React from 'react'

import { cn } from '@/lib/utils'

type MediaDoc = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }

export function Media({ resource, className, imgClassName, alt, priority, fill }: {
  resource?: unknown
  className?: string
  imgClassName?: string
  alt?: string
  priority?: boolean
  fill?: boolean
  [k: string]: unknown
}) {
  if (!resource || typeof resource !== 'object') return null
  const m = resource as MediaDoc
  if (!m.url) return null
  const text = alt ?? m.alt ?? ''
  if (fill) {
    return (
      <div className={cn('relative', className)}>
        <Image src={m.url} alt={text} fill sizes="100vw" priority={priority} className={cn('object-cover', imgClassName)} />
      </div>
    )
  }
  return (
    <Image
      src={m.url}
      alt={text}
      width={m.width || 1200}
      height={m.height || 800}
      sizes="(min-width: 1024px) 50vw, 100vw"
      priority={priority}
      className={cn('h-auto w-full', className, imgClassName)}
    />
  )
}
