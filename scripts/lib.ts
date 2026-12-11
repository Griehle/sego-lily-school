import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'

try {
  process.loadEnvFile(path.resolve('.env'))
} catch {}

export const BASE = 'https://images.squarespace-cdn.com/content/v1/666b6466a09a6e06e2ef3ff9'
const CACHE = path.resolve('scripts/.cache')

let payloadP: Promise<Payload> | null = null
export async function client(): Promise<Payload> {
  if (!payloadP) {
    const { default: config } = await import('../src/payload.config')
    payloadP = getPayload({ config })
  }
  return payloadP
}

const MIME: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' }

/** Download a Squarespace image into the Media collection (idempotent by source URL). Returns the media id. */
export async function media(urlOrPath: string, alt: string): Promise<number> {
  const url = urlOrPath.startsWith('http') ? urlOrPath : `${BASE}/${urlOrPath}`
  const payload = await client()
  const existing = await payload.find({ collection: 'media', where: { sourceUrl: { equals: url } }, limit: 1 })
  if (existing.docs[0]) return existing.docs[0].id as number

  fs.mkdirSync(CACHE, { recursive: true })
  const name = decodeURIComponent(url.split('/').pop()!.split('?')[0]).replace(/[^\w.\-]+/g, '_')
  const file = path.join(CACHE, name)
  if (!fs.existsSync(file)) {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error(`Image ${url} -> ${res.status}`)
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  }
  const ext = name.split('.').pop()!.toLowerCase()
  const doc = await payload.create({
    collection: 'media',
    data: { alt, sourceUrl: url },
    file: { data: fs.readFileSync(file), name, mimetype: MIME[ext] ?? 'image/jpeg', size: fs.statSync(file).size },
  })
  return doc.id as number
}

/* ---------- tiny Lexical builder ---------- */
type Inline = { type: string; [k: string]: unknown }
const text = (t: string, format = 0): Inline => ({ type: 'text', version: 1, text: t, format, detail: 0, mode: 'normal', style: '' })

/** Supports **bold**, *italic* and [label](url). */
function inline(src: string): Inline[] {
  const out: Inline[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(text(src.slice(last, m.index)))
    if (m[1]) {
      out.push({
        type: 'link', version: 3, format: '', indent: 0, direction: 'ltr',
        fields: { linkType: 'custom', url: m[2], newTab: /^https?:\/\//.test(m[2]) },
        children: [text(m[1])],
      })
    } else if (m[3]) out.push(text(m[3], 1))
    else out.push(text(m[4], 2))
    last = re.lastIndex
  }
  if (last < src.length) out.push(text(src.slice(last)))
  return out
}

const node = (type: string, extra: object, children: Inline[]) => ({
  type, version: 1, format: '', indent: 0, direction: 'ltr', children, ...extra,
})

export type Md = string | { h: 2 | 3 | 4; t: string } | { ul: string[] } | { ol: string[] } | { quote: string }

export function rich(...items: Md[]) {
  const children = items.map((it) => {
    if (typeof it === 'string') return node('paragraph', { textFormat: 0, textStyle: '' }, inline(it))
    if ('h' in it) return node('heading', { tag: `h${it.h}` }, inline(it.t))
    if ('quote' in it) return node('quote', {}, inline(it.quote))
    const ordered = 'ol' in it
    const list = ordered ? it.ol : it.ul
    return {
      type: 'list', version: 1, format: '', indent: 0, direction: 'ltr', start: 1,
      listType: ordered ? 'number' : 'bullet', tag: ordered ? 'ol' : 'ul',
      children: list.map((li, i) => ({ type: 'listitem', version: 1, format: '', indent: 0, direction: 'ltr', value: i + 1, children: inline(li) })),
    }
  })
  return { root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children } }
}

type Col = { size?: string; richText?: unknown; blocks?: unknown[]; link?: { label: string; url: string; appearance?: 'default' | 'outline' } }
export const row = (...columns: Col[]) => ({
  blockType: 'content',
  columns: columns.map(({ link, ...c }) => ({
    size: 'oneThird',
    ...c,
    ...(link ? { enableLink: true, link: { type: 'custom', newTab: /^https?:/.test(link.url), appearance: 'default', ...link } } : {}),
  })),
})
export const button = (label: string, url: string, opts: { align?: 'left' | 'center' | 'right'; appearance?: 'default' | 'outline' } = {}) => ({
  blockType: 'button',
  link: { type: 'custom', url, label, newTab: /^https?:/.test(url), appearance: opts.appearance ?? 'default' },
  size: 'lg',
  align: opts.align ?? 'left',
})
export const image = (id: number, opts: { caption?: string; square?: boolean } = {}) => ({
  blockType: 'mediaBlock', media: id, caption: opts.caption, rounded: true, square: opts.square ?? false,
})
export const contactForm = () => ({ blockType: 'contactForm', successMessage: 'Thank you!', submitLabel: 'Submit' })
export const html = (value: string) => ({ blockType: 'html', html: value })

export async function upsertPage(data: { slug: string; title: string; description?: string; hero?: unknown; layout: unknown[] }) {
  const payload = await client()
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: data.slug } }, limit: 1 })
  const args = { collection: 'pages' as const, data: data as never }
  if (found.docs[0]) await payload.update({ ...args, id: found.docs[0].id })
  else await payload.create(args)
  console.log(`  page ${data.slug}: ${found.docs[0] ? 'updated' : 'created'}`)
}
