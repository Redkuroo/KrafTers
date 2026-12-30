import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ListIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { FacebookLink, Wordmark } from '@/components/brand'
import { catalogPath, categories } from '@/data/catalog'
import { navLinks, site } from '@/data/site'
import { cn } from '@/lib/utils'

function useIsActive() {
  const { pathname, hash } = useLocation()
  return (to: string) => {
    const [path, anchor] = to.split('#')
    if (anchor) return pathname === path && hash === `#${anchor}`
    return pathname === path || pathname.startsWith(`${path}/`)
  }
}

function Header() {
  const isActive = useIsActive()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigated = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn('glass sticky top-0 z-nav border-b transition-colors', scrolled ? 'border-border' : 'border-transparent')}>
      <div className="shell flex h-nav items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex min-h-11 items-center gap-3" aria-label={`${site.name}, home`}>
          <Wordmark />
          <span className="eyebrow hidden border-l border-gold pl-3 text-muted-foreground xl:block">Digital Printing</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  className="group inline-flex min-h-11 items-center text-[0.9375rem] font-medium aria-[current=page]:text-link"
                >
                  <span className="underline-grow py-0.5 group-hover:bg-size-[100%_1px] group-aria-[current=page]:bg-size-[100%_1px]">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <FacebookLink className="hidden text-[0.9375rem] xl:inline-flex" />
          <Button asChild size="sm" variant="inverse" className="max-[379px]:px-4">
            <Link to="/quote">
              <span className="min-[380px]:hidden">Get a quote</span>
              <span className="max-[379px]:hidden">Request a quote</span>
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-label="Open menu">
                <ListIcon aria-hidden size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent
              onClickCapture={(e) => {
                navigated.current = Boolean((e.target as Element).closest('a[href^="/"]'))
              }}
              onCloseAutoFocus={(e) => {
                // Returning focus to the header would undo scrolling to the chosen section.
                if (!navigated.current) return
                navigated.current = false
                e.preventDefault()
                document.getElementById('main')?.focus({ preventScroll: true })
              }}
            >
              <SheetTitle>
                <Wordmark />
              </SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile">
                <ul className="border-t">
                  {[{ to: '/', label: 'Home' }, ...navLinks].map((link) => (
                    <li key={link.to} className="border-b">
                      <SheetClose asChild>
                        <Link
                          to={link.to}
                          aria-current={isActive(link.to) ? 'page' : undefined}
                          className="flex min-h-14 items-center font-serif text-2xl transition-colors hover:text-link aria-[current=page]:text-link aria-[current=page]:italic"
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <Button asChild>
                  <Link to="/quote" onClick={() => setOpen(false)}>Request a quote</Link>
                </Button>
                <FacebookLink className="justify-center">Visit us on Facebook</FacebookLink>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function FooterGroup({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-gold-text">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="inline-flex min-h-11 items-center transition-colors hover:text-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t bg-muted">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-flex min-h-11 items-center">
            <Wordmark className="text-4xl" />
          </Link>
          <p className="mt-2 font-medium">{site.name}</p>
          <p className="mt-1 max-w-xs text-muted-foreground">{site.tagline}</p>
        </div>
        <FooterGroup title="Explore" links={[{ to: '/', label: 'Home' }, ...navLinks, { to: '/quote', label: 'Request a quote' }]} />
        <FooterGroup title="Categories" links={categories.map((c) => ({ to: catalogPath(c.id), label: c.name }))} />
        <div>
          <h2 className="eyebrow text-gold-text">Get in touch</h2>
          <div className="mt-3 flex flex-col items-start">
            <FacebookLink>Message us on Facebook</FacebookLink>
            {site.contactMethods.filter((m) => m.id !== 'facebook').map((m) => (
              <a key={m.id} href={m.href} className="inline-flex min-h-11 items-center hover:text-link">
                {m.detail ?? m.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="shell">
        <p className="border-t border-gold/40 py-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}

function useRouteFocus() {
  const { pathname, hash, key } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const changed = previous.current !== pathname
    previous.current = pathname
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: changed ? 'instant' : 'auto' })
    } else if (changed) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])
}

export function Layout() {
  const { pathname } = useLocation()
  useRouteFocus()

  return (
    <div className="flex min-h-dvh flex-col max-md:has-[[data-quote-bar]]:pb-(--layout-bar)">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-overlay focus:rounded-field focus:bg-foreground focus:px-4 focus:py-3 focus:text-background"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1">
        <Suspense fallback={<div className="min-h-dvh" role="status" aria-label="Loading page" />}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
