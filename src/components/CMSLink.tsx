import Link from 'next/link'
import React from 'react'
import type { LayoutLinkProps } from 'payload-page-layout'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function hrefOf(link: LayoutLinkProps): string | null {
  const ref = link.reference
  if (link.type === 'reference' && ref && typeof ref.value === 'object' && ref.value.slug) {
    return ref.value.slug === 'home' ? '/' : `/${ref.value.slug}`
  }
  return link.url || null
}

export const CMSLink: React.FC<LayoutLinkProps> = ({ appearance = 'inline', children, className, label, newTab, size, ...link }) => {
  const href = hrefOf(link)
  if (!href) return null
  const external = /^https?:\/\//.test(href)
  const props = newTab || external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const variant = appearance === 'outline' ? 'outline' : appearance === 'default' ? 'default' : 'link'
  const btnSize = size === 'sm' || size === 'lg' ? size : 'default'
  const classes =
    appearance === 'inline' || !appearance
      ? cn('underline underline-offset-4 hover:opacity-80', className)
      : cn(buttonVariants({ variant, size: btnSize }), className)
  if (external) {
    return (
      <a href={href} className={classes} {...props}>
        {label}
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...props}>
      {label}
      {children}
    </Link>
  )
}
