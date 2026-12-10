import { Media } from '@/components/Media'
import { cn } from '@/lib/utils'

type Props = { media?: unknown; caption?: string | null; rounded?: boolean | null; square?: boolean | null; nested?: boolean }

export function MediaBlockComponent({ media, caption, rounded, square, nested }: Props) {
  return (
    <figure className={cn(!nested && 'container')}>
      <Media resource={media} className={cn(rounded && 'overflow-hidden rounded-xl')} imgClassName={cn('w-full object-cover', square && 'aspect-square', rounded && 'rounded-xl')} />
      {caption && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}
