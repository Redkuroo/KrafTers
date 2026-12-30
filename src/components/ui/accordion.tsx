import type { ComponentProps } from 'react'
import { Accordion as Primitive } from 'radix-ui'
import { PlusIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

function Accordion(props: ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({ className, ...props }: ComponentProps<typeof Primitive.Item>) {
  return <Primitive.Item className={cn('border-b', className)} {...props} />
}

function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Header className="flex font-sans">
      <Primitive.Trigger
        className={cn(
          'group flex min-h-14 flex-1 items-center justify-between gap-4 py-4 text-left font-medium transition-colors hover:text-link',
          className,
        )}
        {...props}
      >
        {children}
        <PlusIcon aria-hidden size={18} className="mr-1 shrink-0 transition-transform group-data-[state=open]:rotate-45" />
      </Primitive.Trigger>
    </Primitive.Header>
  )
}

function AccordionContent({ className, children, ...props }: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content className="acc overflow-hidden" {...props}>
      <div className={cn('pb-6 text-muted-foreground', className)}>{children}</div>
    </Primitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
