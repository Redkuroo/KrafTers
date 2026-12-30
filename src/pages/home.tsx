import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Arrow, Eyebrow, PageTitle, TextLink } from '@/components/brand'
import { CtaBand } from '@/components/cta-band'
import { ProductCard } from '@/components/product-card'
import { ProductMedia } from '@/components/product-media'
import { catalogPath, filterProducts, getCategory, getProduct, occasions, products, quotePath } from '@/data/catalog'
import { steps } from '@/data/site'
import { cn } from '@/lib/utils'

function PinBadge({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-float', className)}>
      <svg viewBox="0 0 120 120" className="badge-turn absolute inset-0 size-full">
        <defs>
          <path id="badge-path" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
        </defs>
        <text fill="currentColor" fontSize={11.5} fontWeight={600} letterSpacing={1.6}>
          <textPath href="#badge-path" textLength={266}>MADE FOR YOUR MOMENT • MADE FOR YOU •</textPath>
        </text>
      </svg>
      <span className="font-serif text-4xl italic">K</span>
    </div>
  )
}

function Hero() {
  const [main, second, third] = ['button-pins', 'mugs', 'keychains'].map((s, i) => getProduct(s) ?? products[i])
  const hasPlaceholders = [main, second, third].some((p) => p && p.images.length === 0)

  return (
    <section className="shell grid items-center gap-12 pt-8 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-24">
      <div className="lg:col-span-6">
        <Eyebrow>Custom souvenirs, gifts &amp; prints</Eyebrow>
        <h1 className="mt-6 text-display">
          Little details. <em className="block font-normal text-link lg:pl-[0.6em]">Beautifully</em> made.
        </h1>
        <div className="mt-8 border-l border-gold pl-5 lg:ml-[4.5rem]">
          <p className="max-w-md text-lead text-muted-foreground">
            Thoughtfully customized souvenirs, personalized gifts, and creative prints for the moments you want to remember.
          </p>
        </div>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:ml-[4.5rem]">
          <Button asChild>
            <Link to="/products">
              Explore our products <Arrow />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/quote">Request a quote</Link>
          </Button>
        </div>
      </div>

      <figure className="rise mx-auto w-full max-w-xl lg:col-span-6">
        <div className="relative aspect-[10/11] sm:aspect-square">
          {main && (
            <div className="crop absolute! top-3 right-3 h-[78%] w-[70%]">
              <Link to={`/products/${main.slug}`} aria-label={`View ${main.name}`} className="group block size-full rounded-t-full">
                <ProductMedia product={main} decorative hideCaption zoom priority className="size-full rounded-t-full shadow-tile [&_svg]:-translate-y-[5%]" />
              </Link>
            </div>
          )}
          {second && (
            <Link
              to={`/products/${second.slug}`}
              aria-label={`View ${second.name}`}
              className="group absolute bottom-0 left-1 w-[36%] -rotate-4 rounded-tile bg-card p-2 shadow-float transition-transform hover:rotate-0"
            >
              <ProductMedia product={second} decorative hideCaption priority className="aspect-[5/4] rounded-field" />
              <span className="block px-1 pt-2 pb-0.5 font-serif text-base sm:text-lg">{second.name}</span>
            </Link>
          )}
          {third && (
            <Link
              to={`/products/${third.slug}`}
              aria-label={`View ${third.name}`}
              className="group absolute right-0 bottom-[2%] w-[31%] rotate-3 rounded-tile bg-card p-2 shadow-float transition-transform hover:rotate-0"
            >
              <ProductMedia product={third} decorative hideCaption priority className="aspect-[5/4] rounded-field" />
              <span className="block px-1 pt-2 pb-0.5 font-serif text-base sm:text-lg">{third.name}</span>
            </Link>
          )}
          <PinBadge className="pointer-events-none absolute top-[8%] left-[6%] size-24 sm:left-[14%] sm:size-32" />
        </div>
        {hasPlaceholders && <figcaption className="mt-6 text-right text-sm text-muted-foreground">Placeholder images shown</figcaption>}
      </figure>
    </section>
  )
}

const featuredLayout = [
  { cell: 'sm:col-span-2 lg:col-span-7', media: 'aspect-[5/4] lg:aspect-auto lg:min-h-96 lg:flex-1' },
  { cell: 'lg:col-span-5 lg:mt-20', media: 'aspect-[4/3] lg:aspect-[5/4]' },
  { cell: 'lg:col-span-4', media: 'aspect-[4/3] lg:aspect-square' },
  { cell: 'lg:col-span-4 lg:mt-16', media: 'aspect-[4/3] lg:aspect-square' },
  { cell: 'lg:col-span-4', media: 'aspect-[4/3] lg:aspect-square' },
]

function Featured() {
  const featured = products.filter((p) => p.featured).slice(0, featuredLayout.length)
  return (
    <section className="shell pb-section" aria-labelledby="featured-title">
      <div className="mb-10 flex flex-col gap-4 border-t pt-10 md:flex-row md:items-end md:justify-between lg:mb-14">
        <div>
          <Eyebrow>The collection</Eyebrow>
          <h2 id="featured-title" className="mt-4 text-section">
            Things worth <em>keeping</em>
          </h2>
        </div>
        <TextLink to="/products">See all {products.length} products</TextLink>
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
        {featured.map((product, i) => (
          <ProductCard
            key={product.slug}
            product={product}
            large={i === 0}
            className={featuredLayout[i].cell}
            mediaClassName={featuredLayout[i].media}
          />
        ))}
      </div>
    </section>
  )
}

function Occasions() {
  return (
    <section id="occasions" className="bg-muted py-section" aria-labelledby="occasions-title">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Shop by occasion</Eyebrow>
            <h2 id="occasions-title" className="mt-4 text-section">
              What are you <em>celebrating?</em>
            </h2>
            <p className="mt-5 max-w-sm text-muted-foreground">
              Start with the occasion and see products that suit it. These are suggestions, so ask us about anything else.
            </p>
          </div>
        </div>
        <ol className="border-t border-gold/60 lg:col-span-8">
          {occasions.map((occasion, i) => (
            <li key={occasion.id} className="border-b border-gold/60">
              <Link
                to={catalogPath(undefined, occasion.id)}
                className="group grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 gap-y-1 py-6 transition-colors sm:grid-cols-[3rem_1fr_auto] md:grid-cols-[2.5rem_minmax(0,2fr)_minmax(0,1fr)_auto] md:gap-x-6 md:py-7"
              >
                <span aria-hidden className="eyebrow self-start pt-2 text-gold-text md:self-center md:pt-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-index transition-[color,transform] group-hover:translate-x-2 group-hover:text-link">
                  {occasion.name}
                </span>
                <span className="col-start-2 row-start-2 text-muted-foreground md:col-start-3 md:row-start-1">
                  {filterProducts(undefined, occasion.id).map((p) => p.name).join(', ') || 'Ask us for ideas'}
                </span>
                <span aria-hidden className="col-start-3 row-span-2 row-start-1 flex size-11 items-center justify-center rounded-full border border-input transition-colors group-hover:border-primary group-hover:bg-primary md:col-start-4 md:row-span-1">
                  <ArrowUpRightIcon size={18} className="transition-transform group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="shell grid gap-8 py-section lg:grid-cols-12" aria-labelledby="about-title">
      <div className="lg:col-span-3">
        <h2 id="about-title" className="sr-only">About KrafTers</h2>
        <div aria-hidden><Eyebrow>About KrafTers</Eyebrow></div>
      </div>
      <div className="reveal lg:col-span-9">
        <p className="dropcap font-serif text-statement">
          KrafTers helps you turn an idea into something you can hold. We make customized souvenirs, personal gifts, and
          prints for celebrations, groups, and businesses.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-12">
          <p className="text-muted-foreground">
            You can come to us with a finished design, or with just a name, a date, or a feeling you want to capture.
            Either way, we work through the details with you before anything is made.
          </p>
          <div>
            <p className="text-muted-foreground">
              Browse the catalog to find a starting point, then tell us how you would like to make it yours.
            </p>
            <TextLink to="/quote" className="mt-3">Share your idea</TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Spotlight() {
  const items = products.filter((p) => p.spotlight)
  const [index, setIndex] = useState(0)
  if (items.length === 0) return null
  const product = items[index]
  const go = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length)
  const control = 'border-inverse-muted text-inverse-foreground hover:border-inverse-foreground hover:bg-inverse-foreground hover:text-inverse active:bg-inverse-muted'

  return (
    <section className="on-inverse bg-inverse py-section text-inverse-foreground" aria-roledescription="carousel" aria-label="Product spotlight">
      <div className="shell">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Eyebrow inverse>In the spotlight</Eyebrow>
          <div className="flex items-center gap-3">
            <span aria-hidden className="mr-1 text-sm text-inverse-muted tabular-nums">
              {index + 1} / {items.length}
            </span>
            <Button variant="outline" size="icon" className={control} onClick={() => go(-1)} aria-label="Previous product">
              <ArrowLeftIcon aria-hidden size={18} />
            </Button>
            <Button variant="outline" size="icon" className={control} onClick={() => go(1)} aria-label="Next product">
              <ArrowRightIcon aria-hidden size={18} />
            </Button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic>
          {`${product.name}, ${index + 1} of ${items.length}`}
        </p>
        <div key={product.slug} className="rise grid items-center gap-10 md:grid-cols-12 lg:gap-8">
          <div className="crop m-3 md:col-span-6 lg:col-span-6">
            <ProductMedia product={product} className="aspect-[5/4] md:aspect-square" />
          </div>
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-inverse-accent">{getCategory(product.category)?.name}</p>
            <h2 className="mt-3 text-title">{product.name}</h2>
            <p className="mt-6 border-l border-gold pl-5 font-serif text-subtitle italic">{product.spotlight}</p>
            <p className="mt-6 text-inverse-muted">{product.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild>
                <Link to={`/products/${product.slug}`}>
                  View {product.name.toLowerCase()} <Arrow />
                </Link>
              </Button>
              <Button asChild variant="outline" className={control}>
                <Link to={quotePath(product.slug)}>Request a quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="shell py-section" aria-labelledby="how-title">
      <Eyebrow>How it works</Eyebrow>
      <h2 id="how-title" className="mt-4 max-w-2xl text-section">
        From idea to <em>keepsake</em>
      </h2>
      <ol className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[auto_1fr] gap-5 lg:block">
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute top-17 -bottom-7 left-7 border-l border-dashed border-gold lg:top-8 lg:right-[-2rem] lg:bottom-auto lg:left-20 lg:border-t lg:border-l-0"
              />
            )}
            <span
              aria-hidden
              className={cn(
                'flex size-14 items-center justify-center rounded-full font-serif text-2xl lining-nums shadow-tile outline outline-1 outline-offset-4 lg:size-16',
                i === steps.length - 1 ? 'bg-primary text-primary-foreground outline-primary' : 'bg-card text-link outline-gold',
              )}
            >
              {i + 1}
            </span>
            <div className="lg:mt-8">
              <h3 className="text-subtitle">{step.title}</h3>
              <p className="mt-2 max-w-xs text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <PageTitle />
      <Hero />
      <Featured />
      <Occasions />
      <About />
      <Spotlight />
      <HowItWorks />
      <CtaBand />
    </>
  )
}
