import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import React from 'react'

import { cn } from '@/lib/utils'

export default function RichText({ data, className }: { data?: unknown; className?: string; enableGutter?: boolean }) {
  if (!data) return null
  return <LexicalRichText data={data as never} className={cn('prose prose-neutral max-w-none dark:prose-invert', className)} />
}
