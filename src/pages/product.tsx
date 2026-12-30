import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CaretRightIcon } from '@phosphor-icons/react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Arrow, Eyebrow, FacebookLink, PageTitle, TextLink } from '@/components/brand'
import { ProductCard } from '@/components/product-card'
import { ProductMedia } from '@/components/product-media'
import { catalogPath, getCategory, getOccasion, getProduct, quotePath, relatedProducts, specLabels, type Product, type ProductSpecs } from '@/data/catalog'
import { steps } from '@/data/site'
import { cn } from '@/lib/utils'
import NotFound from '@/pages/not-found'

const TBC = 'To be confirmed by KrafTers'

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  return (
    <div>
      <div className="crop m-3">
        <ProductMedia key={index} product={product} index={index} priority className="page-enter aspect-square shadow-tile md:aspect-[4/5]" />
      </div>
      {product.images.length > 1 && (
        <div role="group" aria-label="Product images" className="mt-6 flex flex-wrap gap-3 px-3">
          {product.images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              aria-pressed={i === index}
              aria-label={`Show image ${i + 1}: ${image.alt}`}
              onClick={() => setIndex(i)}
              className={cn('w-20 rounded-tile border-2 p-0.5 transition-colors', i === index ? 'border-foreground' : 'border-transparent hover:border-input')}
            >
              <ProductMedia product={product} index={i} decorative className="aspect-square rounded-field" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function List({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="italic">{TBC}</p>
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-gold">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const ctaRef = useRef<HTMLDivElement>(null)
  const [showBar, setShowBar] = useState(false)

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [product])

  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const occasions = product.occasions.map(getOccasion).filter((o) => o !== undefined)
  const quote = quotePath(product.slug)

  return (
    <div className="shell pt-4 pb-section">
      <PageTitle title={product.name} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <li><Link to="/" className="inline-flex min-h-11 items-center hover:text-link">Home</Link></li>
          <li aria-hidden><CaretRightIcon size={12} /></li>
          <li><Link to="/products" className="inline-flex min-h-11 items-center hover:text-link">Products</Link></li>
          {category && (
            <>
              <li aria-hidden><CaretRightIcon size={12} /></li>
              <li><Link to={catalogPath(category.id)} className="inline-flex min-h-11 items-center hover:text-link">{category.name}</Link></li>
            </>
          )}
          <li aria-hidden><CaretRightIcon size={12} /></li>
          <li aria-current="page" className="font-medium text-foreground">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-4 grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="md:sticky md:top-24 md:self-start lg:col-span-7">
          <Gallery product={product} />
        </div>

        <div className="lg:col-span-5 lg:pt-6 lg:pl-8">
          {category && <Eyebrow>{category.name}</Eyebrow>}
          <h1 className="mt-4 text-title">{product.name}</h1>
          <p className="mt-5 text-lead text-muted-foreground">{product.description}</p>

          <dl className="mt-6 flex flex-wrap gap-x-3 border-y py-4">
            <dt className="font-medium">Price</dt>
            <dd className="text-muted-foreground">{product.specs.price ?? `${TBC}. Ask for a quote.`}</dd>
          </dl>

          <div ref={ctaRef} className="mt-6 flex flex-col gap-2">
            <Button asChild className="w-full">
              <Link to={quote}>
                Request a quote <Arrow />
              </Link>
            </Button>
            <FacebookLink className="justify-center">Message us on Facebook</FacebookLink>
          </div>

          <section className="mt-8" aria-labelledby="uses-title">
            <h2 id="uses-title" className="text-xl">Occasions and uses</h2>
            {occasions.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {occasions.map((o) => (
                  <li key={o.id}>
                    <Link to={catalogPath(undefined, o.id)} className="inline-flex min-h-11 items-center rounded-full bg-secondary px-4 text-[0.9375rem] font-medium text-secondary-foreground transition-colors hover:bg-(--art-pink-soft)">
                      {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {product.uses.length > 0 && <p className="mt-3 text-muted-foreground">{product.uses.join(' · ')}</p>}
            {occasions.length === 0 && product.uses.length === 0 && (
              <p className="mt-2 text-muted-foreground italic">{TBC}. Tell us how you plan to use them.</p>
            )}
          </section>

          <Accordion type="multiple" defaultValue={['customization']} className="mt-8 border-t">
            <AccordionItem value="customization">
              <AccordionTrigger>Customization options</AccordionTrigger>
              <AccordionContent>
                <List items={product.customization} />
                {product.customization.length === 0 && (
                  <p className="mt-2">Share your idea in your inquiry and we will confirm what is possible.</p>
                )}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="styles">
              <AccordionTrigger>Styles</AccordionTrigger>
              <AccordionContent><List items={product.styles} /></AccordionContent>
            </AccordionItem>
            <AccordionItem value="details">
              <AccordionTrigger>Product details</AccordionTrigger>
              <AccordionContent>
                <dl className="divide-y">
                  {(Object.keys(specLabels) as (keyof ProductSpecs)[]).map((key) => (
                    <div key={key} className="grid gap-x-4 py-2.5 sm:grid-cols-[9rem_1fr]">
                      <dt className="font-medium text-foreground">{specLabels[key]}</dt>
                      <dd className={cn(!product.specs[key] && 'italic')}>{product.specs[key] ?? TBC}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="how">
              <AccordionTrigger>How ordering works</AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal space-y-2 pl-5">
                  {steps.map((s) => (
                    <li key={s.title}><span className="font-medium text-foreground">{s.title}.</span> {s.body}</li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <section className="mt-section border-t pt-10" aria-labelledby="related-title">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="related-title" className="text-section">You may also <em>like</em></h2>
          <TextLink to="/products">All products</TextLink>
        </div>
        <div className="grid gap-x-8 gap-y-12 min-[560px]:grid-cols-2 lg:grid-cols-3">
          {relatedProducts(product).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {showBar && (
        <div data-quote-bar className="glass rise safe-bottom fixed inset-x-0 bottom-0 z-bar flex items-center justify-between gap-4 border-t px-5 pt-3 md:hidden">
          <p className="min-w-0 font-serif text-lg leading-tight">{product.name}</p>
          <Button asChild size="sm">
            <Link to={quote}>Request a quote</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
