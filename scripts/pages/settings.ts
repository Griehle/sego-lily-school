import { client, media } from '../lib'

const BRIGHTWHEEL =
  'https://schools.mybrightwheel.com/sign-in?redirect_path=forms/266e4d9c-a1ae-4c69-b160-aaf422c64909/self-service'

export default async function seed() {
  const payload = await client()
  const logo = await media('f03b6573-26a0-4a78-9cf1-38041d553a11/Sego+Lily+Branding+%283%29.jpg', "Sego Lily Children's Garden logo")
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: "Sego Lily Children's Garden",
      logo,
      phone: 'Monday to Thursday, 435-260-1028',
      nav: [
        { label: 'Home', url: '/' },
        {
          label: 'Programs',
          children: [
            { label: 'Preschool', url: '/kindercare-1' },
            { label: 'KinderGarden-1st Grade', url: '/kindergarden-1st' },
            { label: 'Afterschool-KinderCare', url: '/kindercare' },
            { label: 'Summer Camps', url: '/summer-camps-1' },
            { label: 'Fridays on the Farm', url: '/fridays-on-the-farm' },
          ],
        },
        {
          label: 'About',
          children: [
            { label: 'About', url: '/about' },
            { label: 'Staff', url: '/staff' },
            { label: 'Our Days', url: '/our-days' },
            { label: 'History', url: '/history' },
            { label: 'Calendar', url: '/calendar' },
            { label: 'Connect', url: '/connect' },
          ],
        },
      ],
      cta: { label: 'School Inquiry', url: BRIGHTWHEEL },
      footerLinks: [
        { label: 'Enroll Now', url: BRIGHTWHEEL },
        { label: 'Programs', url: '/kindercare-1' },
        { label: 'Staff', url: '/staff' },
      ],
      donate: { label: 'Donate Now', url: 'https://secure.fundhero.com/ourvillage/preschoolscholarships' },
      social: [
        { label: 'Instagram', url: 'https://www.instagram.com/segolilychildrensgarden/' },
        { label: 'Facebook', url: 'https://www.facebook.com/SegoLilyChildrensGarden/' },
      ],
    },
  })
  console.log('  site settings updated')
}
