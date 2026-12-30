import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { CheckIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Label, NativeSelect } from '@/components/ui/field'
import { Arrow, Eyebrow, PageTitle, TextLink } from '@/components/brand'
import { ProductCard } from '@/components/product-card'
import { catalogPath, categories, filterProducts, getCategory, getOccasion, occasions, quotePath } from '@/data/catalog'
import { cn } from '@/lib/utils'

export default function Catalog() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const category = getCategory(params.get('category'))
  const occasion = getOccasion(params.get('occasion'))
  const results = filterProducts(category?.id, occasion?.id)
  const filtered = Boolean(category || occasion)
  const update = (cat?: string, occ?: string) => navigate(catalogPath(cat, occ), { replace: true })
  const reset = () => update()

  return (
    <div className="shell pt-10 pb-section lg:pt-16">
      <PageTitle title={occasion?.name ?? category?.name ?? 'Products'} />
      <header className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <Eyebrow>The catalog</Eyebrow>
          <h1 className="mt-4 text-title">
            {occasion ? (
              <>For <em className="text-link">{occasion.name.toLowerCase()}</em></>
            ) : (
              <>Find your <em className="text-link">starting point</em></>
            )}
          </h1>
        </div>
        <p className="max-w-md text-lead text-muted-foreground lg:col-span-5">
          Every piece begins with your idea. Choose a product to learn more, then ask us for a quote.
        </p>
      </header>

      <div className="mt-10 flex flex-col gap-5 border-y py-5 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ id: '', name: 'All products' }, ...categories].map((c) => {
            const active = (category?.id ?? '') === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => update(c.id || undefined, occasion?.id)}
                className={cn(
                  'inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors active:scale-[0.97]',
                  active ? 'border-foreground bg-foreground text-background' : 'border-input hover:bg-secondary hover:text-secondary-foreground',
                )}
              >
                {active && <CheckIcon aria-hidden size={16} weight="bold" />}
                {c.name}
              </button>
            )
          })}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <Label htmlFor="occasion-filter" className="text-[0.9375rem]">Occasion</Label>
          <div className="sm:w-64">
            <NativeSelect
              id="occasion-filter"
              className="h-11"
              value={occasion?.id ?? ''}
              onChange={(e) => update(category?.id, e.target.value || undefined)}
            >
              <option value="">All occasions</option>
              {occasions.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </NativeSelect>
          </div>
        </div>
      </div>

      <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-3">
        <p role="status" className="text-muted-foreground">
          Showing {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>
        {filtered && (
          <Button variant="ghost" size="sm" onClick={reset} className="-mr-3 px-3">
            <XIcon aria-hidden size={16} /> Clear filters
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-x-8 gap-y-12 min-[560px]:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} headingLevel="h2" />
            </li>
          ))}
          {filtered && (
            <li className="flex min-h-72 flex-col justify-end rounded-tile border border-dashed border-gold bg-accent p-8 min-[560px]:aspect-[4/5] min-[560px]:min-h-0">
              <h2 className="text-3xl">Looking for something else?</h2>
              <p className="mt-3 text-muted-foreground">
                These are only suggestions. Tell us what you need{occasion ? ` for ${occasion.name.toLowerCase()}` : ''} and we will help.
              </p>
              <TextLink to={quotePath(undefined, occasion?.id)} className="mt-4 self-start">Ask about another product</TextLink>
            </li>
          )}
        </ul>
      ) : (
        <div className="mt-4 rounded-tile bg-muted px-6 py-16 text-center">
          <h2 className="text-3xl">Nothing listed here yet</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            We have no products listed for this combination. Try clearing the filters, or tell us what you are looking for.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={reset}>Show all products</Button>
            <Button asChild variant="outline">
              <Link to={quotePath(undefined, occasion?.id)}>
                Ask KrafTers <Arrow />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {!filtered && (
        <aside className="mt-20 flex flex-col gap-6 rounded-tile bg-secondary p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-3xl">Not sure which one to choose?</h2>
            <p className="mt-2 text-secondary-foreground">Describe your occasion or idea and we can talk it through.</p>
          </div>
          <Button asChild variant="inverse">
            <Link to="/quote">
              Request a quote <Arrow />
            </Link>
          </Button>
        </aside>
      )}
    </div>
  )
}
