import type { Metadata } from 'next'

import { getPage, PageView } from '@/components/PageView'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  return { title: page?.title, description: page?.description ?? undefined }
}

export default async function Page({ params }: Args) {
  const { slug } = await params
  return <PageView slug={slug} />
}
