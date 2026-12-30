import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { getCategory, type Product } from '@/data/catalog'
import { ProductMedia } from '@/components/product-media'
import { cn } from '@/lib/utils'

type Props = {
  product: Product
  className?: string
  mediaClassName?: string
  headingLevel?: 'h2' | 'h3'
  large?: boolean
}

export function ProductCard({ product, className, mediaClassName, headingLevel: Heading = 'h3', large }: Props) {
  return (
    <Link to={`/products/${product.slug}`} className={cn('group flex flex-col rounded-tile', className)}>
      <div className={cn('relative rounded-tile shadow-tile transition-[transform,box-shadow] group-hover:-translate-y-1 group-hover:shadow-tile-hover group-active:translate-y-0', mediaClassName ?? 'aspect-[4/5]')}>
        <ProductMedia product={product} decorative zoom className="absolute inset-0" />
        <span aria-hidden className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-background text-foreground shadow-tile transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRightIcon size={18} className="transition-transform group-hover:rotate-45" />
        </span>
      </div>
      <div className="pt-4">
        <p className="eyebrow text-gold-text">{getCategory(product.category)?.name}</p>
        <Heading className={cn('mt-1 transition-colors group-hover:text-link', large ? 'text-3xl md:text-4xl' : 'text-2xl')}>
          {product.name}
        </Heading>
        <p className="mt-1.5 max-w-md text-muted-foreground">{product.summary}</p>
      </div>
    </Link>
  )
}
