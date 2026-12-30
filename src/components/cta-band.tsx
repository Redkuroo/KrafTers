import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Arrow, FacebookLink } from '@/components/brand'

export function CtaBand() {
  return (
    <section className="bg-secondary">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between lg:py-24">
        <div className="reveal max-w-2xl">
          <h2 className="text-section">
            Have something <em className="text-link">in mind?</em>
          </h2>
          <p className="mt-4 max-w-lg text-lead text-secondary-foreground">
            Tell us what you would like to make. A finished design or a rough idea is a fine place to start.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-center">
          <Button asChild variant="inverse" className="px-8">
            <Link to="/quote">
              Request a quote <Arrow />
            </Link>
          </Button>
          <FacebookLink>Or message us on Facebook</FacebookLink>
        </div>
      </div>
    </section>
  )
}
