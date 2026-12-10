import Link from 'next/link'

import { Media } from '@/components/Media'
import { buttonVariants } from '@/components/ui/button'
import type { SiteSetting } from '@/payload-types'

const isExternal = (u: string) => /^https?:\/\//.test(u)

export function Header({ settings }: { settings: SiteSetting }) {
  const nav = settings.nav ?? []
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold" aria-label={settings.siteName}>
          {settings.logo && typeof settings.logo === 'object' ? (
            <Media resource={settings.logo} className="!w-auto" imgClassName="!h-12 !w-auto" alt={settings.siteName} priority />
          ) : null}
          <span className="hidden sm:inline">{settings.siteName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) =>
            item.children?.length ? (
              <div key={item.id} className="group relative">
                <button className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent" aria-haspopup="menu">
                  {item.label} <span aria-hidden>▾</span>
                </button>
                <div className="invisible absolute left-0 top-full min-w-56 rounded-md border bg-popover p-1 opacity-0 shadow-md transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c.id} href={c.url} className="block rounded-sm px-3 py-2 text-sm hover:bg-accent">
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.id} href={item.url ?? '/'} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent">
                {item.label}
              </Link>
            ),
          )}
          {settings.cta?.url && (
            <a
              href={settings.cta.url}
              {...(isExternal(settings.cta.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={buttonVariants({ className: 'ml-2' })}
            >
              {settings.cta.label}
            </a>
          )}
        </nav>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border px-3 py-2 text-sm font-medium">Menu</summary>
          <div className="absolute right-0 mt-2 w-64 rounded-md border bg-popover p-2 shadow-md">
            {nav.map((item) => (
              <div key={item.id}>
                {item.url ? (
                  <Link href={item.url} className="block rounded-sm px-3 py-2 text-sm font-medium hover:bg-accent">
                    {item.label}
                  </Link>
                ) : (
                  <div className="px-3 pt-2 text-xs font-semibold uppercase text-muted-foreground">{item.label}</div>
                )}
                {item.children?.map((c) => (
                  <Link key={c.id} href={c.url} className="block rounded-sm py-2 pl-6 pr-3 text-sm hover:bg-accent">
                    {c.label}
                  </Link>
                ))}
              </div>
            ))}
            {settings.cta?.url && (
              <a href={settings.cta.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: 'mt-2 w-full' })}>
                {settings.cta.label}
              </a>
            )}
          </div>
        </details>
      </div>
    </header>
  )
}
