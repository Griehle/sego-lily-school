import { image, media, row, upsertPage } from '../lib'

export default async function seed() {
  const cal = await media('502f797b-0d4d-4470-966c-200c7b3b5e94/0.png', 'Sego Lily Children’s Garden school calendar')
  await upsertPage({
    slug: 'calendar',
    title: 'Calendar',
    description: 'The Sego Lily Children’s Garden school calendar.',
    hero: { heading: 'Calendar' },
    layout: [row({ size: 'full', blocks: [{ ...image(cal), rounded: false }] })],
  })
}
