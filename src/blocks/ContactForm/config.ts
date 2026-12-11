import type { Block } from 'payload'

export const ContactFormBlock: Block = {
  slug: 'contactForm',
  interfaceName: 'ContactFormBlock',
  labels: { singular: 'Contact form', plural: 'Contact forms' },
  fields: [
    { name: 'successMessage', type: 'text', defaultValue: 'Thank you!' },
    { name: 'submitLabel', type: 'text', defaultValue: 'Submit' },
  ],
}
