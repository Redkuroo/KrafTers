/**
 * Catalog content. Leave any unconfirmed value as `null` or an empty array
 * and the site will show "To be confirmed by KrafTers."
 */

export type Illustration = 'pins' | 'keychain' | 'stickers' | 'notebook' | 'mug' | 'packaging' | 'generic'
export type Tone = 'blush' | 'sand' | 'sage' | 'lilac'

export type Category = { id: string; name: string }
export type Occasion = { id: string; name: string }
export type ProductImage = { src: string; alt: string }

export type ProductSpecs = {
  price: string | null
  sizes: string | null
  minimumOrder: string | null
  productionTime: string | null
  materials: string | null
}

export type Product = {
  slug: string
  name: string
  category: string
  summary: string
  description: string
  /** Short line used in the homepage spotlight. */
  spotlight?: string
  featured?: boolean
  occasions: string[]
  /** General uses that are not tied to one occasion. */
  uses: string[]
  /** Confirmed customization options. */
  customization: string[]
  /** Confirmed styles or variants. */
  styles: string[]
  specs: ProductSpecs
  /** Real photos. The first one is the main image. */
  images: ProductImage[]
  /** Placeholder shown while `images` is empty. */
  placeholder: { illustration: Illustration; tone: Tone }
}

export const categories: Category[] = [
  { id: 'keepsakes-gifts', name: 'Keepsakes & Gifts' },
  { id: 'stationery-print', name: 'Stationery & Print' },
  { id: 'packaging', name: 'Packaging' },
]

export const occasions: Occasion[] = [
  { id: 'birthdays', name: 'Birthdays' },
  { id: 'weddings', name: 'Weddings' },
  { id: 'baptisms', name: 'Baptisms' },
  { id: 'graduations', name: 'Graduations' },
  { id: 'school-organizations', name: 'School organizations' },
  { id: 'business-branding', name: 'Business and branding' },
]

export const specLabels: Record<keyof ProductSpecs, string> = {
  price: 'Price',
  sizes: 'Sizes',
  minimumOrder: 'Minimum order',
  productionTime: 'Production time',
  materials: 'Materials',
}

const unconfirmed: ProductSpecs = {
  price: null,
  sizes: null,
  minimumOrder: null,
  productionTime: null,
  materials: null,
}

const pending = { customization: [], styles: [], specs: unconfirmed, images: [] }

export const products: Product[] = [
  {
    ...pending,
    slug: 'button-pins',
    name: 'Button Pins',
    category: 'keepsakes-gifts',
    summary: 'Small, wearable keepsakes for parties, graduations, and school groups.',
    description:
      'Custom button pins are an easy way to mark a celebration or bring a group together. Share your idea and we will help turn it into a pin people can wear and keep.',
    spotlight: 'A small keepsake for the whole group to wear.',
    featured: true,
    occasions: ['birthdays', 'graduations', 'school-organizations'],
    uses: [],
    placeholder: { illustration: 'pins', tone: 'blush' },
  },
  {
    ...pending,
    slug: 'keychains',
    name: 'Keychains',
    category: 'keepsakes-gifts',
    summary: 'Everyday souvenirs for weddings, baptisms, and business logos.',
    description:
      'Custom keychains go wherever your guests or customers go. Use them as a thank-you at a wedding or baptism, or to put your business logo on something useful.',
    spotlight: 'A thank-you that travels with your guests.',
    featured: true,
    occasions: ['weddings', 'baptisms', 'business-branding'],
    uses: [],
    placeholder: { illustration: 'keychain', tone: 'sand' },
  },
  {
    ...pending,
    slug: 'stickers-and-tags',
    name: 'Stickers and Tags',
    category: 'stationery-print',
    summary: 'Custom-printed stickers and tags made from your idea.',
    description:
      'Stickers and tags add a personal finishing touch. Tell us what you have in mind and where you plan to use them, and we will let you know what we can make.',
    featured: true,
    occasions: [],
    uses: [],
    placeholder: { illustration: 'stickers', tone: 'sage' },
  },
  {
    ...pending,
    slug: 'notebooks',
    name: 'Notebooks',
    category: 'stationery-print',
    summary: 'Customizable stationery that doubles as a personal gift.',
    description:
      'A custom notebook is useful every day and still feels personal. Make one for yourself, or give it to someone as a thoughtful gift.',
    featured: true,
    occasions: [],
    uses: ['Personalized gifts', 'Custom stationery'],
    placeholder: { illustration: 'notebook', tone: 'lilac' },
  },
  {
    ...pending,
    slug: 'mugs',
    name: 'Mugs',
    category: 'keepsakes-gifts',
    summary: 'Personalized mugs for gifts, celebrations, and branding.',
    description:
      'Personalized mugs work for a birthday gift, a celebration, or your brand. Tell us who they are for and what you would like on them.',
    spotlight: 'Something personal for the morning routine.',
    featured: true,
    occasions: ['birthdays', 'business-branding'],
    uses: ['Personalized gifts', 'Celebrations'],
    placeholder: { illustration: 'mug', tone: 'sand' },
  },
  {
    ...pending,
    slug: 'packaging',
    name: 'Packaging',
    category: 'packaging',
    summary: 'Customized packaging for businesses, products, and special occasions.',
    description:
      'Packaging is often the first thing people see. We customize it for businesses, their products, and special occasions, so the outside suits what is inside.',
    spotlight: 'Make the first impression feel considered.',
    occasions: ['business-branding'],
    uses: ['Product packaging', 'Special occasions'],
    placeholder: { illustration: 'packaging', tone: 'blush' },
  },
]

export const getProduct = (slug?: string | null) => products.find((p) => p.slug === slug)
export const getCategory = (id?: string | null) => categories.find((c) => c.id === id)
export const getOccasion = (id?: string | null) => occasions.find((o) => o.id === id)

export const filterProducts = (category?: string, occasion?: string) =>
  products.filter(
    (p) => (!category || p.category === category) && (!occasion || p.occasions.includes(occasion)),
  )

export function catalogPath(category?: string, occasion?: string) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (occasion) params.set('occasion', occasion)
  const query = params.toString()
  return query ? `/products?${query}` : '/products'
}

export function quotePath(product?: string, occasion?: string) {
  const params = new URLSearchParams()
  if (product) params.set('product', product)
  if (occasion) params.set('occasion', occasion)
  const query = params.toString()
  return query ? `/quote?${query}` : '/quote'
}

export function relatedProducts(product: Product, count = 3) {
  const score = (p: Product) =>
    (p.category === product.category ? 2 : 0) + p.occasions.filter((o) => product.occasions.includes(o)).length
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count)
}
