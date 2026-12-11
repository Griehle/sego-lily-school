import { button, contactForm, rich, row, upsertPage } from '../lib'

const WAITLIST =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/266e4d9c-a1ae-4c69-b160-aaf422c64909/self-service'

export default async function seed() {
  await upsertPage({
    slug: 'connect',
    title: 'Connect',
    description: 'Contact Sego Lily Children’s Garden in Moab, Utah, or join the enrollment waitlist.',
    hero: { heading: 'Let’s Connect!', subheading: 'Have questions? Need more information? Please reach out.' },
    layout: [
      contactForm(),
      row({
        size: 'full',
        richText: rich({ h: 2, t: 'Waitlist Enrollment' }, 'Monday - Thursdays · 435-260-1028'),
        blocks: [button('REGISTER FOR OUR WAITLIST HERE', WAITLIST)],
      }),
    ],
  })
}
