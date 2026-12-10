import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  admin: { useAsTitle: 'alt' },
  fields: [
    { name: 'alt', type: 'text', required: true },
    { name: 'sourceUrl', type: 'text', admin: { description: 'Original Squarespace URL, used by the seed script.' } },
  ],
  upload: {
    staticDir: 'public/media',
    mimeTypes: ['image/*'],
  },
}
