import type { CSSProperties } from 'react'
import type { Product } from '@/data/catalog'
import { ProductArt } from '@/components/product-art'
import { cn } from '@/lib/utils'

type Props = {
  product: Product
  index?: number
  className?: string
  /** Hide the caption when a nearby caption already covers this image. */
  hideCaption?: boolean
  /** Set when the surrounding link already names the product. */
  decorative?: boolean
  priority?: boolean
  zoom?: boolean
}

export function ProductMedia({ product, index = 0, className, hideCaption, decorative, priority, zoom }: Props) {
  const image = product.images[index] ?? product.images[0]
  const { illustration, tone } = product.placeholder
  const motion = zoom && 'transition-transform duration-(--motion-slow) ease-enter group-hover:scale-105 group-focus-visible:scale-105'

  return (
    <div
      className={cn('relative isolate overflow-hidden rounded-tile', className)}
      style={{ background: `var(--art-bg-${tone})`, '--art-shade': `var(--art-shade-${tone})` } as CSSProperties}
    >
      {image ? (
        <img
          src={image.src}
          alt={decorative ? '' : image.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={cn('absolute inset-0 size-full object-cover', motion)}
        />
      ) : (
        <>
          <ProductArt name={illustration} className={cn('absolute inset-0 m-auto size-full p-[6%]', motion)} />
          {!decorative && <span className="sr-only">Placeholder illustration of {product.name}</span>}
          {!hideCaption && (
            <span
              aria-hidden
              className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              Placeholder image
            </span>
          )}
        </>
      )}
    </div>
  )
}
