import type { ComponentProps } from 'react'
import { Slot } from 'radix-ui'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-button font-medium whitespace-nowrap transition-[background-color,color,border-color,transform,box-shadow] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-(--button-bg) text-(--button-fg) hover:bg-(--button-bg-hover) active:bg-(--button-bg-active)',
        outline: 'border border-current bg-transparent hover:bg-foreground hover:text-background hover:border-foreground active:bg-foreground/85',
        inverse: 'bg-foreground text-background hover:bg-link active:bg-link-hover',
        ghost: 'hover:bg-secondary hover:text-secondary-foreground active:bg-(--art-pink-soft)',
      },
      size: {
        default: 'h-control px-6 text-base',
        sm: 'h-11 px-5 text-sm',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button }
