import type { ComponentProps } from 'react'
import { CaretDownIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

const control =
  'w-full min-w-0 rounded-field border border-(--field-border) bg-card px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground hover:border-foreground aria-invalid:border-destructive aria-invalid:border-2'

function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label className={cn('block font-medium', className)} {...props} />
}

function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(control, 'h-control', className)} {...props} />
}

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn(control, 'min-h-36 py-3', className)} {...props} />
}

function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative">
      <select className={cn(control, 'h-control appearance-none pr-11', className)} {...props} />
      <CaretDownIcon aria-hidden size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
    </div>
  )
}

export { Label, Input, Textarea, NativeSelect }
