import type { GlobalConfig } from 'payload'

const linkFields = [
  { name: 'label', type: 'text' as const, required: true },
  { name: 'url', type: 'text' as const, required: true },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: "Sego Lily Children's Garden" },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'phone', type: 'text' },
    {
      name: 'nav',
      type: 'array',
      admin: { description: 'Top-level nav. Items with children render as a dropdown.' },
      fields: [
        ...linkFields.map((f) => (f.name === 'url' ? { ...f, required: false } : f)),
        { name: 'children', type: 'array', fields: linkFields },
      ],
    },
    { name: 'cta', type: 'group', fields: linkFields },
    { name: 'footerLinks', type: 'array', fields: linkFields },
    { name: 'social', type: 'array', fields: linkFields },
    { name: 'donate', type: 'group', fields: linkFields },
  ],
}
