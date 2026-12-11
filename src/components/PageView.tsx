import { notFound } from 'next/navigation'
import { RenderBlocks } from 'payload-page-layout/rsc'
import { ContactFormComponent } from '@/blocks/ContactForm/Component'
import { MediaBlockComponent } from '@/blocks/MediaBlock/Component'

import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { getClient } from '@/lib/payload'

export async function getPage(slug: string) {
  const payload = await getClient()
  const res = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
  return res.docs[0] ?? null
}

export async function PageView({ slug }: { slug: string }) {
  const page = await getPage(slug)
  if (!page) notFound()
  const hero = page.hero
  return (
    <>
      {hero?.image && typeof hero.image === 'object' && (
        <section className="relative">
          <Media resource={hero.image} fill priority className="h-72 w-full md:h-96" />
          {(hero.heading || hero.subheading) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center text-white">
              {hero.heading && <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{hero.heading}</h1>}
              {hero.subheading && <p className="mt-3 max-w-2xl text-lg">{hero.subheading}</p>}
            </div>
          )}
        </section>
      )}
      {!hero?.image && (
        <div className="container pt-12">
          <h1 className="text-4xl font-bold tracking-tight">{hero?.heading || page.title}</h1>
          {hero?.subheading && <p className="mt-2 text-lg text-muted-foreground">{hero.subheading}</p>}
        </div>
      )}
      <RenderBlocks blocks={page.layout as never} renderLink={CMSLink} renderRichText={RichText} blockComponents={{ mediaBlock: MediaBlockComponent, contactForm: ContactFormComponent }} />
    </>
  )
}
