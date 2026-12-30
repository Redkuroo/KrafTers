import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, ArrowUpRightIcon, FacebookLogoIcon } from '@phosphor-icons/react'
import { site } from '@/data/site'
import { cn } from '@/lib/utils'

export function Wordmark({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <span className={cn('font-serif text-2xl font-semibold tracking-tight whitespace-nowrap', className)}>
      <span className="sr-only">{site.shortName}</span>
      <span aria-hidden>
        Kraf<em className={cn('font-medium', inverse ? 'text-primary' : 'text-link')}>T</em>ers
      </span>
    </span>
  )
}

/** Gold crop mark followed by a small label. */
export function Eyebrow({ children, className, inverse }: { children: ReactNode; className?: string; inverse?: boolean }) {
  return (
    <p className={cn('eyebrow flex items-center gap-3', inverse ? 'text-inverse-muted' : 'text-gold-text', className)}>
      <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
        <circle cx={8} cy={8} r={4.5} />
        <path d="M8 0v16M0 8h16" />
      </svg>
      {children}
    </p>
  )
}

export function Arrow() {
  return <ArrowRightIcon aria-hidden size={18} className="transition-transform group-hover/button:translate-x-1 group-hover:translate-x-1" />
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn('group inline-flex min-h-11 items-center gap-2 font-medium text-link transition-colors hover:text-link-hover', className)}>
      <span className="underline decoration-1 underline-offset-[6px]">{children}</span>
      <Arrow />
    </Link>
  )
}

export function FacebookLink({ className, children = 'Facebook' }: { className?: string; children?: ReactNode }) {
  return (
    <a
      href={site.facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-link', className)}
    >
      <FacebookLogoIcon aria-hidden size={20} />
      {children}
      <ArrowUpRightIcon aria-hidden size={14} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function PageTitle({ title }: { title?: string }) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | Custom souvenirs and gifts`
  }, [title])
  return null
}
