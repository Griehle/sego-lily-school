import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'media', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
    { name: 'square', type: 'checkbox', label: 'Crop to a square' },
    {
      name: 'rounded',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
