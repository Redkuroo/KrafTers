import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRightIcon, CheckCircleIcon, CopyIcon, InfoIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input, Label, NativeSelect, Textarea } from '@/components/ui/field'
import { Eyebrow, PageTitle } from '@/components/brand'
import { ProductMedia } from '@/components/product-media'
import { getOccasion, getProduct, products } from '@/data/catalog'
import { site } from '@/data/site'

type Values = { name: string; product: string; quantity: string; details: string }
type Errors = Partial<Record<keyof Values, string>>
const OTHER = 'other'

function validate(v: Values): Errors {
  const errors: Errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name.'
  if (!v.product) errors.product = 'Choose a product, or select "Something else".'
  if (v.quantity && !(/^\d+$/.test(v.quantity) && Number(v.quantity) > 0)) errors.quantity = 'Enter a whole number, 1 or more.'
  if (!v.details.trim()) errors.details = 'Describe your idea in a few words.'
  return errors
}

function buildMessage(v: Values) {
  const product = v.product === OTHER ? 'Something else / not sure yet' : getProduct(v.product)?.name
  const lines = [`Hello ${site.shortName}! I would like to request a quote.`, '']
  if (v.name.trim()) lines.push(`Name: ${v.name.trim()}`)
  if (product) lines.push(`Product: ${product}`)
  if (v.quantity.trim()) lines.push(`Quantity: ${v.quantity.trim()}`)
  if (v.details.trim()) lines.push(`Details: ${v.details.trim()}`)
  return lines.join('\n').trim()
}

function Field({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} <span className="font-normal text-muted-foreground">{required ? '(required)' : '(optional)'}</span>
      </Label>
      {hint && <p id={`${id}-hint`} className="text-sm text-muted-foreground">{hint}</p>}
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-medium text-destructive">
          <WarningCircleIcon aria-hidden size={18} className="mt-px shrink-0" /> {error}
        </p>
      )}
    </div>
  )
}

export default function Quote() {
  const [params] = useSearchParams()
  const occasion = getOccasion(params.get('occasion'))
  const [values, setValues] = useState<Values>(() => ({
    name: '',
    product: getProduct(params.get('product'))?.slug ?? '',
    quantity: '',
    details: occasion ? `Occasion: ${occasion.name}. ` : '',
  }))
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle')
  const [contactId, setContactId] = useState(site.contactMethods[0].id)
  const summaryRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLTextAreaElement>(null)

  const contact = site.contactMethods.find((m) => m.id === contactId) ?? site.contactMethods[0]
  const product = getProduct(values.product)
  const message = buildMessage(values)
  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [keyof Values, string][]

  const bind = (key: keyof Values, hint = false) => ({
    id: key,
    name: key,
    value: values[key],
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': [hint && `${key}-hint`, errors[key] && `${key}-error`].filter(Boolean).join(' ') || undefined,
    onChange: (e: { target: { value: string } }) => {
      const next = { ...values, [key]: e.target.value }
      setValues(next)
      setCopied('idle')
      if (errors[key]) setErrors({ ...errors, [key]: validate(next)[key] })
    },
    onBlur: () => {
      if (submitted || values[key]) setErrors((prev) => ({ ...prev, [key]: validate(values)[key] }))
    },
  })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setSubmitted(true)
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    try {
      await navigator.clipboard.writeText(message)
      setCopied('done')
    } catch {
      setCopied('failed')
      previewRef.current?.focus()
      previewRef.current?.select()
    }
  }

  return (
    <div className="shell pt-10 pb-section lg:pt-16">
      <PageTitle title="Request a quote" />
      <Eyebrow>Request a quote</Eyebrow>
      <h1 className="mt-4 text-title">
        Tell us about <em className="text-link">your idea</em>
      </h1>
      <div className="mt-6 flex max-w-2xl gap-3 rounded-tile bg-secondary p-4 text-secondary-foreground">
        <InfoIcon aria-hidden size={22} className="mt-0.5 shrink-0" />
        <p>
          <strong className="font-semibold">Inquiries are sent through {contact.label}.</strong> This form prepares your
          message. Copy it, then paste and send it to us on {contact.label}. This website does not send anything.
        </p>
      </div>

      <form noValidate onSubmit={onSubmit} className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 space-y-6 lg:col-span-6">
          <h2 className="text-subtitle">1. Fill in the details</h2>

          {submitted && errorList.length > 0 && (
            <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-field border-2 border-destructive bg-card p-4">
              <p className="font-semibold text-destructive">Please check the following:</p>
              <ul className="mt-2 list-disc pl-5">
                {errorList.map(([key, msg]) => (
                  <li key={key}>
                    <a href={`#${key}`} onClick={(e) => { e.preventDefault(); document.getElementById(key)?.focus() }} className="inline-block py-1 underline underline-offset-4">
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product && (
            <div className="flex items-center gap-4 rounded-tile bg-card p-3 shadow-tile">
              <ProductMedia product={product} decorative hideCaption className="size-20 shrink-0 rounded-field" />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">You are asking about</p>
                <p className="font-serif text-xl">{product.name}</p>
                <Link to={`/products/${product.slug}`} className="inline-flex min-h-8 items-center text-sm text-link underline underline-offset-4">View product</Link>
              </div>
            </div>
          )}

          <Field id="name" label="Your name" required error={errors.name}>
            <Input autoComplete="name" required {...bind('name')} />
          </Field>
          <Field id="product" label="Product" required error={errors.product}>
            <NativeSelect required {...bind('product')}>
              <option value="">Choose a product</option>
              {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              <option value={OTHER}>Something else / not sure yet</option>
            </NativeSelect>
          </Field>
          <Field id="quantity" label="Quantity" hint="A rough number is fine." error={errors.quantity}>
            <Input inputMode="numeric" autoComplete="off" className="sm:max-w-48" {...bind('quantity', true)} />
          </Field>
          <Field id="details" label="Your idea" required hint={`Include the occasion, wording, or design you have in mind. You can attach images on ${contact.label}.`} error={errors.details}>
            <Textarea required {...bind('details', true)} />
          </Field>
          {site.contactMethods.length > 1 ? (
            <Field id="contact" label="Preferred contact method" required>
              <NativeSelect id="contact" value={contactId} onChange={(e) => setContactId(e.target.value)}>
                {site.contactMethods.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </NativeSelect>
            </Field>
          ) : (
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Contact method:</span> {contact.label}
            </p>
          )}
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="crop mx-3 lg:sticky lg:top-28">
            <div className="rounded-tile bg-muted p-5 sm:p-8">
              <h2 className="text-subtitle">2. Copy and send</h2>
              <Label htmlFor="preview" className="mt-5 mb-2 text-sm">Your message</Label>
              <textarea
                id="preview"
                ref={previewRef}
                readOnly
                rows={8}
                value={message}
                className="w-full resize-y rounded-field border bg-card p-4 text-base"
              />
              <div className="mt-4 flex flex-col gap-3">
                <Button type="submit">
                  <CopyIcon aria-hidden size={18} /> Copy message
                </Button>
                <Button asChild variant="outline">
                  <a href={contact.href} target="_blank" rel="noopener noreferrer">
                    {contact.id === 'facebook' ? 'Open Facebook page' : `Open ${contact.label}`}
                    <ArrowUpRightIcon aria-hidden size={16} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              </div>
              <div role="status" className="mt-4 min-h-12 text-sm">
                {copied === 'done' && (
                  <p className="flex gap-2 font-medium text-success">
                    <CheckCircleIcon aria-hidden size={20} className="shrink-0" />
                    Message copied. It has not been sent yet. Paste it into a message on {contact.label} and send it there.
                  </p>
                )}
                {copied === 'failed' && (
                  <p className="font-medium text-destructive">We could not copy automatically. Copy the selected text above manually.</p>
                )}
                {copied === 'idle' && (
                  <p className="text-muted-foreground">Your inquiry reaches us only after you send it on {contact.label}.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
