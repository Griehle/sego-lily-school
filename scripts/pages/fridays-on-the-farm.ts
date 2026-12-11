import { button, image, media, rich, row, upsertPage } from '../lib'

const DONATE = 'https://secure.fundhero.com/ourvillage/preschoolscholarships'

export default async function seed() {
  const [hero, a, b, c] = await Promise.all([
    media('138523d0-2c8b-402b-8a3b-4e438e00b5f1/Sego+Lily+Branded+Instagram+Post+Template+%2814%29.png', 'Families gardening together on Fridays on the Farm'),
    media('436f7f26-6842-43ca-ab3a-8b88771e03c6/20240910_105432.jpg', 'Children playing at Fridays on the Farm'),
    media('b45cdef8-3455-4e1b-8b2c-8e95f588f599/Sego+Lily+Branded+Instagram+Post+Template+%2815%29.png', 'Parents and children at the farm'),
    media('96ab7dec-de20-4b21-b847-dd8ea5730ff0/Sego+Lily+Branded+Instagram+Post+Template+%2816%29.png', 'Teacher led activity on the farm'),
  ])

  await upsertPage({
    slug: 'fridays-on-the-farm',
    title: 'Fridays on the Farm',
    description: 'A free parent-child gathering on the first Friday of every month at Sego Lily Children’s Garden in Moab, Utah.',
    hero: { image: hero, heading: 'Fridays on the Farm', subheading: 'Join us the First Friday of every month' },
    layout: [
      row(
        { size: 'half', richText: rich(
          { h: 3, t: 'Come dig in the dirt with us for volunteer garden time' },
          '**9am - 10:30am**',
          { h: 3, t: 'Teacher led activities and free play' },
          '**10:30am - 12:00pm**',
          { h: 3, t: 'Friday on the farm is FREE!' },
        ), blocks: [button('Donate Now', DONATE, { appearance: 'outline' })] },
        { size: 'half', richText: rich(
          'Friday on the farm is a parent child gathering the first Friday of each month. Parents, grandparents, caregivers and children of all ages work on the farm followed by teacher led activities afterward. These parent child gatherings provide opportunities for new friendships, conversations, and sharing experiences and wisdom, all while children play.',
          'Teacher led activities include movement, story and song, adventures and a special activity each month. Monthly activities include music, yoga, gardening, candle making and more.',
        ) },
      ),
      row(
        { size: 'oneThird', blocks: [image(a, { square: true })] },
        { size: 'oneThird', blocks: [image(b, { square: true })] },
        { size: 'oneThird', blocks: [image(c, { square: true })] },
      ),
    ],
  })
}
