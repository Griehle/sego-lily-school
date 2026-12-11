import { button, image, media, rich, row, upsertPage } from '../lib'

const INQUIRY =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/266e4d9c-a1ae-4c69-b160-aaf422c64909/self-service'

export default async function seed() {
  const [hero, a, b, c] = await Promise.all([
    media('4818ff4d-3a3a-4bdb-bf78-c6d8091c4d26/20240827_150210.jpg', 'Children at After School on the Farm'),
    media('94a2b7cd-f8c7-4478-9aab-bf7f7b9011ba/20240903_165534.jpg', 'Children exploring the farm after school'),
    media('78978fec-e883-4a34-bf78-3be7f2f3a38b/FullSizeRender-3.JPEG', 'Children at KinderCare'),
    media('48f7eecb-a625-4451-bc2d-5c8ab8fd4c91/IMG_1807.JPEG', 'Children enjoying the farm'),
  ])

  await upsertPage({
    slug: 'kindercare',
    title: 'Afterschool-KinderCare',
    description: 'K-1 On the Farm and After School on the Farm KinderCare programs in Moab, Utah.',
    hero: {
      image: hero,
      heading: 'KinderCare',
      subheading: 'K–1 On the Farm & After School KinderCare offers two unique experiences for young children to thrive in nature-based learning and exploration.',
    },
    layout: [
      row(
        { size: 'half', richText: rich(
          { h: 2, t: '🌱 K–1 On the Farm (Day Program)' },
          'Our KinderCare day program blends gentle academics with nature-based learning to support the whole child in their early school years. Through daily rhythms and seasonal themes, children explore foundational skills in literacy, math, and science—naturally woven into play, storytelling, and hands-on discovery. Animal care, art, and time in nature encourage responsibility, creativity, and connection. Each session includes a nourishing meal shared in community.',
          '**Monday–Thursday**',
          { ul: ['8:45 AM – 11:45 AM (Morning)', '12:45 PM – 3:45 PM (Afternoon)', '3–4 day options available', 'Ages 5–7'] },
        ) },
        { size: 'half', richText: rich(
          { h: 2, t: '🌿 After School on the Farm' },
          'After a busy day at school, children arrive ready to release energy and reconnect to themselves through movement, creativity, and the rhythms of the farm. With Adventure Time, Animal Care, Crafts, Storytime, and shared meals, each afternoon becomes a grounding, joyful close to the day.',
          '**Monday–Thursday**',
          { ul: ['2:15 PM – 5:30 PM', 'Serving elementary-aged children (Ages 5+)'] },
        ), blocks: [button('Enroll Now!', INQUIRY)] },
      ),
      row(
        { size: 'oneThird', blocks: [image(a, { square: true })] },
        { size: 'oneThird', blocks: [image(b, { square: true })] },
        { size: 'oneThird', blocks: [image(c, { square: true })] },
      ),
      row({
        size: 'full',
        richText: rich(
          { quote: '“Receive the children in reverence, educate them in love, and send them forth in freedom.”' },
          '― Rudolf Steiner',
        ),
      }),
    ],
  })
}
