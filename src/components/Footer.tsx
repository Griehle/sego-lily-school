import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import type { SiteSetting } from '@/payload-types'

export function Footer({ settings }: { settings: SiteSetting }) {
  return (
    <footer className="mt-24 border-t bg-muted/40">
      <div className="container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-semibold">{settings.siteName}</p>
          <p className="mt-2 text-sm text-muted-foreground">Moab, Utah</p>
          {settings.phone && <p className="mt-2 text-sm text-muted-foreground">{settings.phone}</p>}
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          {settings.footerLinks?.map((l) =>
            /^https?:/.test(l.url) ? (
              <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {l.label}
              </a>
            ) : (
              <Link key={l.id} href={l.url} className="hover:underline">
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex flex-col items-start gap-3 text-sm">
          {settings.donate?.url && (
            <a href={settings.donate.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'outline' })}>
              {settings.donate.label}
            </a>
          )}
          <div className="flex gap-4">
            {settings.social?.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
