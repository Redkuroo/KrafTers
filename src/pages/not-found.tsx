import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Arrow, Eyebrow, PageTitle } from '@/components/brand'

export default function NotFound() {
  return (
    <section className="shell flex flex-col items-start py-section">
      <PageTitle title="Page not found" />
      <Eyebrow>Page not found</Eyebrow>
      <h1 className="mt-4 text-title">
        This page seems to be <em className="text-link">missing</em>
      </h1>
      <p className="mt-5 max-w-md text-lead text-muted-foreground">
        The link may be out of date. You can head back to the catalog or the homepage.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link to="/products">
            Explore our products <Arrow />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/">Go to homepage</Link>
        </Button>
      </div>
    </section>
  )
}
