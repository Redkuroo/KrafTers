export type ContactMethod = {
  id: string
  label: string
  /** Link that opens this contact method. */
  href: string
  /** Optional visible detail, such as an email address or phone number. */
  detail?: string
}

export const site = {
  name: 'KrafTers Digital Printing Services',
  shortName: 'KrafTers',
  tagline: 'Customized souvenirs, personalized gifts, and digital printing.',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61578565961437',
  /** The first method is the default. Add more once the business confirms them. */
  contactMethods: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61578565961437' },
  ] as ContactMethod[],
}

export const navLinks = [
  { to: '/products', label: 'Products' },
  { to: '/#occasions', label: 'Occasions' },
  { to: '/#about', label: 'About' },
  { to: '/#how-it-works', label: 'How it works' },
]

export const steps = [
  { title: 'Choose a product', body: 'Browse the catalog and pick what you have in mind.' },
  { title: 'Share your idea', body: 'Send us your design, or describe what you would like.' },
  { title: 'Confirm the details', body: 'We go over the details and your quotation together.' },
  { title: 'We create your order', body: 'Once everything is agreed, we start making it.' },
]
