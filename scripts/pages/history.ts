import { image, media, rich, row, upsertPage } from '../lib'

export default async function seed() {
  const [table, playground, tiger, capes] = await Promise.all([
    media('95a25320-191b-4cf9-93be-375340089b0a/Sego+Tigers+table.jpg', 'Sego Tigers gathered at the table'),
    media('c026838c-7612-4f4b-90c2-304020bbd133/Sego+Tigers+playground.jpg', 'Sego Tigers on the playground'),
    media('89233621-dfc6-4e79-8111-accb8237e4a6/Sego+Lily+Tiger+Photos.jpg', 'Sego Lily Tigers on an adventure'),
    media('a0fd56e5-065e-4fb3-a973-11326a1b3fab/Kinder+Capes+Tiger.jpg', 'Kinder Capes celebration'),
  ])
  const pillar = (name: string, id: number) => ({ size: 'oneQuarter', richText: rich({ h: 2, t: name }), blocks: [image(id, { square: true })] })

  await upsertPage({
    slug: 'history',
    title: 'History',
    description: 'The history of Sego Lily Children’s Garden, founded by Tiger Keogh in 2008 and nurtured by Annie Thomas and the Our Village Initiative.',
    hero: { heading: 'History' },
    layout: [
      row({ size: 'full', richText: rich(
        'Tiger Keogh is the founder and creator of Sego Lily. She started Sego Lily in 2008, where she created a children\'s oasis in her big yard near Old City Park. Sego Lily Children\'s Garden aims to nurture each child\'s innate curiosity and reverence for nature. The child\'s relationship to the natural world is honored through song and story, following the rhythm of each day and celebrating each season.',
        'Unbeknownst to each other, Annie Thomas also started a nature based preschool in 2008, reviving Sprouts Preschool at the Youth Garden Project. She created the Our Village Initiative at the same time, creating a village like atmosphere where preschool held the space for programming to invite new parents to come interact and invite elders in to read with the children.',
        'Annie joined Tiger at Sego Lily in 2014 and discovered the beauty and magic of Waldorf Education. She trained under Tiger for 2 years, taking over in 2016 and moving the school to her home. The preschool began visiting Ray Alger, Annie\'s neighbor, every Tuesday and going on adventure time around his farm. He loved the visits from the children! The special interaction and intergenerational connection of a 93 year old and 3 year olds reinforced the original ideas of the Our Village Initiative. Sego Lily looked forward to their visits every week with Farmer Ray and began to fall in love with the farm. It\'s a special place in the heart of Moab.',
      ) }),
      row(pillar('Nourish', table), pillar('Explore', playground), pillar('Adventure', tiger), pillar('Celebrate', capes)),
    ],
  })
}
