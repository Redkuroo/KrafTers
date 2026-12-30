import type { ComponentProps } from 'react'
import { Dialog as Primitive } from 'radix-ui'
import { XIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

const Sheet = Primitive.Root
const SheetTrigger = Primitive.Trigger
const SheetClose = Primitive.Close

function SheetContent({ className, children, ...props }: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="overlay fixed inset-0 z-overlay bg-scrim" />
      <Primitive.Content
        className={cn(
          'sheet fixed inset-y-0 right-0 z-overlay flex h-dvh w-full max-w-sm flex-col gap-6 overflow-y-auto bg-background p-6 shadow-float',
          className,
        )}
        {...props}
      >
        {children}
        <Primitive.Close className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-secondary active:bg-(--art-pink-soft)">
          <XIcon aria-hidden size={22} />
          <span className="sr-only">Close menu</span>
        </Primitive.Close>
      </Primitive.Content>
    </Primitive.Portal>
  )
}

function SheetTitle({ className, ...props }: ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title className={cn('font-serif text-2xl', className)} {...props} />
}

function SheetDescription(props: ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description {...props} />
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetTitle, SheetDescription }
