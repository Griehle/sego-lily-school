import { image, media, rich, row, upsertPage } from '../lib'

const PEOPLE: [string, string, string, string?][] = [
  ['325882f8-a6fa-4ca8-ae00-bb995d8d9979/SL02.jpg', 'Ms. Laura Hines', 'Teacher', 'Parent Child Support'],
  ['420f8dac-8cf0-4fed-abca-2935e4c8f499/Staff.jpg', 'Ms. Ques', 'Teacher'],
  ['134a0e5f-f5e4-4af5-ab31-6f5412284a00/Annie.jpg', 'Ms. Annie', 'Director'],
  ['9406d3e7-d7b3-42de-abe1-defe5949a62b/Ari.jpg', 'Ms. Ariana', 'Admin Assistant'],
  ['b5c07602-fcca-4650-9831-86e540ab10c9/Screenshot_20250123_141511_Messages.jpg', 'Ms. Christina', 'Teacher'],
  ['78e2aaab-5091-40d9-a25c-18f082a71ae6/Thee.jpg', 'Ms. Tiger', 'Founder'],
]

export default async function seed() {
  const cards = await Promise.all(
    PEOPLE.map(async ([file, name, role, extra]) => {
      const id = await media(file, `${name}, ${role}`)
      return {
        size: 'oneThird',
        richText: rich({ h: 3, t: `${name} - ${role}` }, ...(extra ? [extra] : [])),
        blocks: [image(id, { square: true })],
      }
    }),
  )

  await upsertPage({
    slug: 'staff',
    title: 'Staff',
    description: 'Meet the teachers and staff of Sego Lily Children’s Garden.',
    hero: { heading: 'Our Staff' },
    layout: [row(...cards.slice(0, 3)), row(...cards.slice(3))],
  })
}
