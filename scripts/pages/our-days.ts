import { image, media, rich, row, upsertPage } from '../lib'

const DAYS: [string, string][] = [
  ['bf3cecdb-6a0e-43ce-992a-0b5dcc208a83/snack+summer.jpg', 'Nourishment'],
  ['d9188878-784a-4aff-a14c-5a3fac5c4840/20240930_105829.jpg', 'Adventure Time'],
  ['e5debc35-1747-4d3e-b4f5-43fff155499b/20240903_112741.jpg', 'Storytime'],
  ['cc6afd68-fa9d-416b-8ea8-707a0bd43b2e/Screenshot_20241203_092512_Photos.jpg', 'Garden Time'],
  ['134d49e0-4884-4313-8a4d-84c0457236ce/20240903_165534.jpg', 'Exploratory Free Play'],
  ['5764b2fe-34a3-428a-9ba2-287c05f5272d/Sego+Lily+Branded+Instagram+Post+Template+%286%29.png', 'Music & Movement'],
  ['446b0ae2-8072-4e6e-b660-edeef04eef0e/Sego+Lily+Branded+Instagram+Post+Template+%2810%29.png', 'Baking Day'],
  ['caef88c1-7272-437a-9322-62e49b9cd739/20240827_150210.jpg', 'Crafts'],
  ['77c37b9c-d457-4821-9b49-f983d7bade8f/yoga+1.jpg', 'Yoga'],
]

export default async function seed() {
  const cards = await Promise.all(
    DAYS.map(async ([file, name]) => ({
      size: 'oneThird',
      richText: rich({ h: 3, t: name }),
      blocks: [image(await media(file, name), { square: true })],
    })),
  )
  await upsertPage({
    slug: 'our-days',
    title: 'Our Days',
    description: 'A look at a day at Sego Lily Children’s Garden: nourishment, adventure, storytime, gardening, play, music, baking, crafts and yoga.',
    hero: { heading: 'Our Days' },
    layout: [row(...cards.slice(0, 3)), row(...cards.slice(3, 6)), row(...cards.slice(6, 9))],
  })
}
