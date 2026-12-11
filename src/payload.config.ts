import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { resendAdapter } from '@payloadcms/email-resend'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { layoutPlugin } from 'payload-page-layout'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { ContactFormBlock } from './blocks/ContactForm/config'
import { ContactSubmissions } from './collections/ContactSubmissions'
import { MediaBlock } from './blocks/MediaBlock/config'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) } },
  collections: [Pages, Media, ContactSubmissions, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./sego-lily.db', authToken: process.env.DATABASE_AUTH_TOKEN } }),
  // Sends contact-form notifications when RESEND_API_KEY is set; otherwise Payload logs emails to the console.
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          defaultFromAddress: process.env.EMAIL_FROM || 'onboarding@resend.dev',
          defaultFromName: 'Sego Lily Website',
          apiKey: process.env.RESEND_API_KEY,
        }),
      }
    : {}),
  sharp,
  plugins: [
    // Uploads go to Vercel Blob when a token is present (production); otherwise to public/media (local dev).
    ...(process.env.BLOB_READ_WRITE_TOKEN
      ? [vercelBlobStorage({ collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN })]
      : []),
    layoutPlugin({ collections: ['pages'], linkRelationTo: ['pages'], extraBlocks: [MediaBlock, ContactFormBlock] }),
  ],
})
