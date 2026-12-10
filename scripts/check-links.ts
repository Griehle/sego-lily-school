/**
 * Usage: pnpm check:links [path ...]   (default: /)
 * Needs the site running on SITE_URL (default http://localhost:3000).
 * Fails on: non-200 page, broken internal link, broken image (incl. /_next/image).
 * External links are checked too; blocked bots (401/403/429/999) are warnings, 4xx/5xx/network errors are failures.
 */
const SITE = process.env.SITE_URL ?? 'http://localhost:3000'
const UA = 'Mozilla/5.0 (compatible; link-check)'
const paths = process.argv.slice(2)
if (!paths.length) paths.push('/')

const PENDING = new Set((process.env.PENDING ?? '').split(',').filter(Boolean)) // pages not built yet (warn only)
const decode = (s: string) => s.replace(/&amp;/g, '&')
let failures = 0
const warn = (m: string) => console.log(`  WARN ${m}`)
const fail = (m: string) => { failures++; console.log(`  FAIL ${m}`) }

async function status(url: string, external: boolean) {
  for (const method of external ? ['HEAD', 'GET'] : ['GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) })
      if (r.status === 405 || (method === 'HEAD' && r.status >= 400)) continue
      return { code: r.status, type: r.headers.get('content-type') ?? '' }
    } catch (e) {
      if (method === 'GET' || !external) return { code: 0, type: String(e) }
    }
  }
  return { code: 0, type: 'no response' }
}

const seen = new Map<string, string>()
for (const p of paths) {
  console.log(`\n${p}`)
  const res = await fetch(SITE + p, { headers: { 'user-agent': UA } })
  if (res.status !== 200) { fail(`page ${p} -> ${res.status}`); continue }
  const html = await res.text()
  const hrefs = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => decode(m[1]))
  const imgs = [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => decode(m[1]))
  const empties = [...html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/g)].length
  if (empties) warn(`${empties} <img> without alt`)
  if (!/<h1[\s>]/.test(html)) warn('no <h1>')
  console.log(`  ${hrefs.length} links, ${imgs.length} images`)

  for (const raw of new Set([...hrefs, ...imgs])) {
    if (/^(mailto:|tel:|#|javascript:)/.test(raw)) continue
    const isImg = imgs.includes(raw)
    const url = raw.startsWith('http') ? raw : new URL(raw, SITE).toString()
    const external = !url.startsWith(SITE)
    if (url.includes('/_next/static/') || url.includes('/_next/') && !url.includes('/_next/image')) continue
    const key = `${isImg ? 'img' : 'a'} ${url}`
    if (!seen.has(key)) {
      const s = await status(url, external)
      const ok = s.code >= 200 && s.code < 300
      let verdict = ok ? 'ok' : [401, 403, 429, 999].includes(s.code) && external ? 'blocked' : 'bad'
      if (ok && isImg && !s.type.startsWith('image/')) verdict = 'bad'
      seen.set(key, `${verdict} ${s.code} ${s.type}`)
    }
    const [verdict, code, ...rest] = seen.get(key)!.split(' ')
    if (verdict === 'bad' && PENDING.has(new URL(url).pathname)) warn(`${raw} -> pending page (not built yet)`)
    else if (verdict === 'bad') fail(`${isImg ? 'image' : 'link'} ${raw} -> ${code} ${rest.join(' ')}`)
    else if (verdict === 'blocked') warn(`${raw} -> ${code} (site blocks bots; verify by hand)`)
  }
}
console.log(failures ? `\n${failures} failure(s)` : '\nAll links and images OK')
process.exit(failures ? 1 : 0)
export {}
