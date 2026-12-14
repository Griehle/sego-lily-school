import { Fredoka, Nunito } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LayoutSlots } from '@/components/LayoutSlots'
import { getClient } from '@/lib/payload'

import './globals.css'

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' })
const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka', display: 'swap' })

export const metadata = {
  title: { default: "Sego Lily Children's Garden", template: "%s | Sego Lily Children's Garden" },
  description: 'A Waldorf inspired, nature based farm forest school serving children and families in Moab, Utah.',
}

export const dynamic = 'force-dynamic'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const payload = await getClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
  return (
    <html lang="en" className={`${nunito.variable} ${fredoka.variable}`}>
      <body>
        <LayoutSlots>
          <Header settings={settings} />
          <main>{children}</main>
          <Footer settings={settings} />
        </LayoutSlots>
      </body>
    </html>
  )
}
