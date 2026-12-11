import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'createdAt'] },
  access: {
    create: () => true, // public contact form
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        const to = process.env.CONTACT_TO_EMAIL
        if (operation !== 'create' || !to) return doc
        const esc = (v: unknown) =>
          String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
        const rows: [string, unknown][] = [
          ['Name', doc.name],
          ['Email', doc.email],
          ['Phone', doc.phone],
          ['Interested in', Array.isArray(doc.services) ? doc.services.join(', ') : ''],
          ['Heard about us', doc.heardFrom],
          ['Message', doc.message],
        ]
        try {
          await req.payload.sendEmail({
            to,
            replyTo: doc.email,
            subject: `New inquiry from ${String(doc.name).replace(/[\r\n]/g, ' ')}`,
            html: `<table>${rows
              .filter(([, v]) => v)
              .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
              .join('')}</table>`,
          })
        } catch (err) {
          // Never fail the visitor's submission because email failed; it is still saved.
          req.payload.logger.error({ err, msg: 'Contact notification email failed' })
        }
        return doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    {
      name: 'services',
      type: 'select',
      hasMany: true,
      options: [
        'Morning Preschool',
        'Afternoon Preschool',
        'KinderCare Afterschool care',
        'Summer Camps',
        'Family Farm Programs',
        'Other',
      ],
    },
    { name: 'heardFrom', type: 'select', options: ['Word of Mouth', 'Google', 'Social Media', 'Local News'] },
    { name: 'message', type: 'textarea' },
  ],
}
