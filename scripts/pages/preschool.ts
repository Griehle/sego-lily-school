import { button, image, media, rich, row, upsertPage } from '../lib'

const BRIGHTWHEEL =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/266e4d9c-a1ae-4c69-b160-aaf422c64909/self-service'

export default async function seed() {
  const [hero, a, b, c] = await Promise.all([
    media('1b067060-cd56-4934-9ff6-bc5eae151da1/20240930_105143.jpg', 'Preschoolers outdoors at Sego Lily'),
    media('3021281b-0b0a-4ef2-8942-997f8f40f5ae/FullSizeRender-4.JPEG', 'Preschool children at play'),
    media('219af0db-2f17-4354-a2c0-5654c834d6c8/20240903_133948.jpg', 'Preschool children exploring the farm'),
    media('20166ee8-1fb8-4df4-851f-33ecce1e1a7c/20240916_141327.jpg', 'Preschool children learning outdoors'),
  ])

  await upsertPage({
    slug: 'kindercare-1',
    title: 'Preschool',
    description: 'Waldorf inspired, nature based preschool for ages 3-6 in Moab, Utah. Monday-Thursday, morning and afternoon sessions.',
    hero: { image: hero, heading: 'Preschool Programs', subheading: 'Join us for our Waldorf Inspired Nature Based preschool program, full of exploration, and hands on learning!' },
    layout: [
      row(
        { size: 'half', richText: rich({ h: 2, t: 'Morning Preschool' }, { h: 3, t: 'Serving children ages 3-5 years old' }, '**8:45 am - 11:45 am**') },
        { size: 'half', richText: rich({ h: 2, t: 'Afternoon Preschool' }, { h: 3, t: 'Serving children ages 4-6 years old' }, '**12:45 pm - 3:45 pm**') },
      ),
      row({ size: 'full', richText: rich({ h: 3, t: 'Monday-Thursday · 3 - 4 day options available' }) }),
      row({
        size: 'twoThirds',
        richText: rich(
          'Our Waldorf inspired and nature based Preschool is a great way to offer your 3-6 year old child an opportunity to learn outdoors all year long. We believe nature is the best teacher!',
          "Sego Lily Children's Garden aims to nurture each child's innate curiosity and their reverence for nature. The child's relationship to the natural world is honored through exploratory play, adventure, movement, song and story, following the rhythm of each day and celebrating each season.",
        ),
        blocks: [button('Inquire Now!', BRIGHTWHEEL)],
      }),
      row(
        { size: 'oneThird', blocks: [image(a, { square: true })] },
        { size: 'oneThird', blocks: [image(b, { square: true })] },
        { size: 'oneThird', blocks: [image(c, { square: true })] },
      ),
      row({
        size: 'full',
        richText: rich({ h: 2, t: 'Waitlist Enrollment' }),
        blocks: [button('Submit Inquiry', BRIGHTWHEEL)],
      }),
      row({
        size: 'full',
        richText: rich(
          { quote: '“A child’s world is fresh and new and beautiful, full of wonder and excitement. It is our misfortune that for most of us that clear-eyed vision, that true instinct for what is beautiful and awe-inspiring, is dimmed and even lost before we reach adulthood. If I had influence with the good fairy who is supposed to preside over the christening of all children, I should ask that her gift to each child in the world be a sense of wonder so indestructible that it would last throughout life, as an unfailing antidote against the boredom and disenchantment of later years … the alienation from the sources of our strength.”' },
          '― Rachel Carson, *The Sense of Wonder*',
        ),
      }),
    ],
  })
}
