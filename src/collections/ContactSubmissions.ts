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
