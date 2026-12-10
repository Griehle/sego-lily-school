import { button, image, media, rich, row, upsertPage } from '../lib'

const BRIGHTWHEEL =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/266e4d9c-a1ae-4c69-b160-aaf422c64909/self-service'

export default async function seed() {
  const [explore, nourish, create, grow, festival] = await Promise.all([
    media('acce7064-0483-4271-87d2-3f0d0bc81538/20240903_165534.jpg', 'Children exploring at Sego Lily'),
    media('08a3e22c-6c3d-4e9e-ac27-ec1800ebd6ab/IMG_4483.JPEG', 'Children nourishing themselves with garden food'),
    media('3b4e4686-9180-415d-b530-0ec3af6981bb/IMG_1964.jpg', 'Children creating'),
    media('6d79ba9d-138d-49d7-97a1-10d6bb332bd7/Sego+Lily+Branded+Instagram+Post+Template+%281%29.png', 'Children growing in the garden'),
    media('f03b6573-26a0-4a78-9cf1-38041d553a11/Sego+Lily+Branding+%283%29.jpg', 'Moab Music Festival Education and Engagement logo'),
  ])

  await upsertPage({
    slug: 'home',
    title: 'Home',
    description: "A Waldorf inspired, nature based farm forest school serving children and families in Moab, Utah.",
    hero: { image: explore, heading: 'A Waldorf Inspired Nature Based School', subheading: 'Preschool · KinderGarden-1st Grade · After School-KinderCare · Summer Camps' },
    layout: [
      row(
        { size: 'half', richText: rich({ h: 2, t: 'Our programs' }, { ul: [
          '[Preschool](/kindercare-1)',
          '[KinderGarden-1st Grade](/kindergarden-1st)',
          '[After School-KinderCare](/kindercare)',
          '[Summer Camps](/summer-camps-1)',
        ] }) },
        { size: 'half', richText: rich({ h: 2, t: 'Explore · Nourish · Create · Grow' }, 'Every day children explore the farm and forest, nourish themselves with food they help grow, create with natural materials, and grow in confidence and curiosity.'), blocks: [button('Enrollment Inquiry', BRIGHTWHEEL)] },
      ),
      row(
        ...(
          [['Explore', explore], ['Nourish', nourish], ['Create', create], ['Grow', grow]] as const
        ).map(([name, id]) => ({ size: 'oneQuarter', richText: rich({ h: 2, t: name }), blocks: [image(id, { square: true })] })),
      ),
      row({
        size: 'full',
        richText: rich(
          { h: 2, t: 'A Farm Forest School Program' },
          { h: 3, t: 'Serving Children and Families in Moab, Utah' },
          "**Sego Lily Children's Garden aims to nurture each child's innate curiosity and their reverence for nature, to provide a bridge from home to school, and to establish skills for emotional, social, physical, and intellectual growth to last a lifetime.**",
        ),
      }),
      row({
        size: 'full',
        richText: rich(
          { h: 2, t: 'Testimonials' },
          { quote: '“Sego Lily Preschool has been an incredible experience for our son over the past two years. This nature-based outdoor preschool is truly one of a kind. Not only does it foster a love for the outdoors, but it also teaches valuable life skills like caring for animals, baking, farming, and gardening. It’s amazing to see how much my son has grown in confidence and curiosity through hands-on activities and exploration.' },
          'The dedicated and caring staff create a nurturing environment where children thrive. We’ve been so impressed with the thoughtful balance between play, education, and connecting with nature. It’s a joy to watch our son come home excited to share what he’s learned each day.',
          'If you’re looking for a preschool that goes beyond traditional learning and provides unforgettable experiences, I highly recommend Sego Lily!”',
          { quote: '“I feel so thankful for the opportunity to have my kids attend Sego Lily. The focus on nature, play, adventure time, healthy snack and free time to be kids in the orchard, the garden and around animals is such a high value for our family. The creative art they made with a focus on natural resources made us feel so happy and connected to the natural world. I highly recommend Sego Lily!”' },
          { quote: '“Sego Lily is an amazing resource right here in Moab! I am very grateful for the experience my child has had there over the years, from their Waldorf inspired preschool, to summer camp programs. The natural, hands-on learning environment fosters creativity, independence, and a deep connection with nature. The dedicated staff are so caring, and developed an individual relationship with my child, and every student, allowing them to explore and learn at their own pace. The outdoor setting is unique in today\'s concrete world, and the farm and school yard provide endless opportunities for play, problem-solving, and growth. I wholeheartedly recommend all of Sego Lily\'s programming to any parent looking for an outdoor, nature-based, safe and nurturing early education experience!”' },
          { quote: '“I cannot sing enough praises for the care my family has received at Sego Lily Children\'s Garden. It has been a really supportive and enriching place for all of us. The teachers have gotten to know my son and appreciate exactly what makes him him. They understand childhood development, are non-judgemental and have been able to use tools like reading, play, work on the farm, sensory experiences and music to meet him where he is. And in that environment he\'s learned a lot and gained invaluable social skills, school skills and life skills. For our kiddo Sego has been the perfect positive start to the "school" experience.”' },
        ),
      }),
      row(
        { size: 'half', richText: rich(
          { h: 2, t: 'Thank you Moab Music Festival!' },
          'We are a proud recipient of the 2024-25 Moab Music Festival Education Initiative Award.',
          "An integral part of the Moab Music Festivals mission is to cultivate generations of music enthusiasts through various Education & Engagement programs.",
          'We are thrilled to offer music teacher training for our educators with these funds.',
        ) },
        { size: 'half', blocks: [image(festival)] },
      ),
    ],
  })
}
