import { button, image, media, rich, row, upsertPage } from '../lib'

const REG =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/7e4d7cf7-b27e-4221-8796-9e1f47640fa4/self-service'

export default async function seed() {
  const [w1, w2, w3, w4, w5, reg] = await Promise.all([
    media('9e362bb7-d430-489c-ae89-ebe262ded8a5/FullSizeRender-5.JPEG', 'Nature Detectives campers exploring plants'),
    media('93df04eb-ffc4-42d2-b944-19104985f814/IMG_1943.JPEG', 'Birds, Bugs and Beasts campers with farm animals'),
    media('ff434835-5b4f-4c19-b40c-a90cb109f841/Sego+Lily+Branded+Instagram+Post+Template+%2817%29.png', 'Dig-n-Dino campers digging'),
    media('77c37b9c-d457-4821-9b49-f983d7bade8f/yoga+1.jpg', 'Run, Jump and Throw campers moving outdoors'),
    media('595f3f69-4376-4b64-baf2-c06d1a096b94/Screenshot_20241203_092434_Photos.jpg', 'Wonders of Water campers by the water'),
    media('5c7b8fa6-fbf5-447c-9a22-3ab4d658c3a3/IMG_2872.JPEG', 'Summer camp registration'),
  ])

  const week = (img: number, title: string, when: string, body: string) =>
    row(
      { size: 'oneThird', blocks: [image(img, { square: true })] },
      { size: 'twoThirds', richText: rich({ h: 2, t: title }, `**${when}**`, body), blocks: [button('Register Now!', REG)] },
    )

  await upsertPage({
    slug: 'summer-camps-1',
    title: 'Summer Camps',
    description: 'Summer Camps 2026: five weeks of all-outdoor, Waldorf-inspired farm camp in Moab, Utah, in June and July.',
    hero: { heading: 'Summer Camps 2026', subheading: 'Nature & Art in the Waldorf Tradition' },
    layout: [
      row({ size: 'full', richText: rich(
        { h: 3, t: 'Sego Lily Children’s Garden' },
        'Join us for five weeks of summer fun in June and July!',
        { h: 3, t: 'Hands-On Summer Farm Experiences Await!' },
        'Immerse your child in the wonders of nature with our all-outdoor farm camp! Rooted in Waldorf-inspired education, our program nurtures creativity, imagination, and a deep connection with the natural world. Children will explore life on a working farm through hands-on learning, storytelling, and artistic expression, allowing them to engage fully with their environment.',
        'Summer on the farm brings exciting new opportunities, endless exploration, and plenty of sunshine! Whether your child is a first-time camper or a seasoned adventurer, our dedicated staff will guide them through this enriching environment, surrounded by nature, animals, and a supportive community.',
      ) }),
      week(w1, 'Nature Detectives', 'Week 1 - 🌱 June 8-11', 'The Plant Kingdom: Discover the wonders of plants! Campers will explore the fascinating world of flowers, trees, and edible plants through hands-on gardening, nature hikes, botanical art, and plant-inspired storytelling.'),
      week(w2, 'Birds, Bugs and Beasts', 'Week 2 - 🦜 June 15-18', 'The Animal Kingdom: From tiny insects to soaring birds and barnyard animals, this week is all about creatures big and small. Campers will learn about local wildlife, observe insects up close, care for farm animals, and create animal-inspired crafts.'),
      week(w3, 'Dig-n-Dino Moab Rocks', 'Week 3 - 🦖 July 6-9', 'Calling all young paleontologists! This week is all about fossils, dinosaurs, geology, and the ancient world. Campers will dig for fossils, create dinosaur sculptures, and explore prehistoric life through storytelling and excavation play.'),
      week(w4, 'Run, Jump and Throw', 'Week 4 - 🤸🏻‍♀️ July 13-16', 'Exploring our bodies abilities through movement-based activities. Campers will learn to understand personal bubbles, identify with body awareness, explore natural abilities, test their confidence, and engage in friendly competition.'),
      week(w5, 'Wonders of Water', 'Week 5 - 💦 July 20-23', 'Millcreek Water Hike (July 23rd). Water is essential to all living things! This week, campers will splash, explore, and learn about water conservation, streams, and aquatic life through hands-on experiments, watercolor painting, and sensory play.'),
      row(
        { size: 'half', richText: rich(
          { h: 3, t: 'Camp Details' },
          '**Monday - Thursday**',
          '9 a.m. – 1 p.m.',
          'Campers Ages 4-8',
          'Junior Counselors Ages 9-12',
          'A Junior Counselor is a leadership role designed for older campers, ages 9-12, who want to take on additional responsibilities while still enjoying the fun of camp. Junior Counselors assist camp leaders with younger campers, help facilitate activities, and serve as positive role models. This is a great opportunity for them to develop leadership skills, build confidence, and gain hands-on experience in a supportive environment. While Junior Counselors participate in many of the same activities as campers, they also take on small mentoring and assisting roles, fostering teamwork and responsibility.',
        ) },
        { size: 'half', richText: rich(
          { h: 3, t: 'Tuition' },
          'Ages 4-12: **$185 per week** (for Moab residents)',
          '**$250 per week** for non residents',
          'A $40 deposit per enrolled week is required at registration. If a cancellation is necessary, refunds will be issued only when the spot is filled by another student.',
        ) },
      ),
      row(
        { size: 'half', richText: rich(
          { h: 3, t: 'A Waldorf-Inspired Approach' },
          'Our camp embraces the Waldorf philosophy, which emphasizes learning through experience, storytelling, and the arts. We integrate handwork, natural crafts, painting, movement, and music into our daily activities, fostering creativity and a love for nature. Each camper is encouraged to develop at their own pace, engaging with activities that inspire wonder, confidence, and curiosity.',
          'Campers will enjoy a variety of hands-on activities, including:',
          { ul: [
            '🎨 **Nature-Inspired Art** – Painting, sculpting, and crafting with natural materials',
            '📖 **Storytelling** – Engaging stories that connect children to the themes of the week',
            '🚜 **Farm Adventures** – Exploring the farm and neighboring wetlands',
            '💦 **Messy Play** – Mud, water, and endless outdoor fun!',
            '🐄 **Animal Care** – Feeding, grooming, and learning about farm animals',
            '🌱 **Gardening & Harvesting** – Hands-on experience with plants and vegetables',
            '🐝 **Beekeeping** – Discovering the fascinating world of bees',
          ] },
        ) },
        { size: 'half', richText: rich(
          { h: 3, t: 'A Summer of Creativity, Connection & Discovery' },
          'Our mission is to provide a fun, safe, and educational environment where children of all ages can learn, grow, and connect with the natural world. By integrating Waldorf-inspired storytelling, music, movement, and art, we create a camp experience that nurtures the whole child—mind, body, and spirit.',
          'Led by our caring and knowledgeable educators, each program is designed to inspire curiosity, foster creativity, and create lasting memories on the farm.',
          'Join us for an unforgettable summer of adventure, discovery, and connection!',
        ) },
      ),
      row(
        { size: 'oneThird', blocks: [image(reg, { square: true })] },
        { size: 'twoThirds', richText: rich(
          { h: 2, t: 'Register Now' },
          'Spots are first come, first served! To reserve your child’s place, please complete our registration form. Once you register our system will place you on a waitlist. A member of our staff will then contact you promptly to confirm your child’s spot in the program you requested. If requesting multiple weeks, please include ALL of the weeks you wish to enroll in.',
        ), blocks: [button('Register for Summer Camps!', REG)] },
      ),
    ],
  })
}
