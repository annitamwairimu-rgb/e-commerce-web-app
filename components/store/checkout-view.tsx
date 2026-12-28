'use client'

import Image from 'next/image'
import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from 'react'
import { CheckCircle2, CreditCard, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TAX_RATE, formatPrice, getFinish, product, type FinishId } from '@/lib/product'

type Fields = { email: string; name: string; card: string; expiry: string; cvc: string }
type Errors = Partial<Record<keyof Fields, string>>

const formatCard = (v: string) =>
  v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')

const formatExpiry = (v: string) => {
  const digits = v.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

function validate(f: Fields): Errors {
  const errors: Errors = {}
  if (!/^\S+@\S+\.\S+$/.test(f.email)) errors.email = 'Enter a valid email'
  if (f.name.trim().length < 2) errors.name = 'Enter the name on card'
  if (f.card.replace(/\s/g, '').length !== 16) errors.card = 'Card number must be 16 digits'
  const [mm, yy] = f.expiry.split('/').map(Number)
  if (!mm || !yy || mm < 1 || mm > 12 || f.expiry.length !== 5) errors.expiry = 'MM/YY'
  if (!/^\d{3,4}$/.test(f.cvc)) errors.cvc = '3–4 digits'
  return errors
}

export function CheckoutView({
  finish,
  quantity,
  onEdit,
  onDone,
}: {
  finish: FinishId
  quantity: number
  onEdit: () => void
  onDone: () => void
}) {
  const selected = getFinish(finish)
  const subtotal = product.price * quantity
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  const [fields, setFields] = useState<Fields>({ email: '', name: '', card: '', expiry: '', cvc: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'processing' | 'paid'>('idle')

  const update = (key: keyof Fields, format?: (v: string) => string) => (e: ChangeEvent<HTMLInputElement>) => {
    const value = format ? format(e.target.value) : e.target.value
    setFields((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate(fields)
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setStatus('processing')
    setTimeout(() => setStatus('paid'), 1400)
  }

  if (status === 'paid') {
    return (
      <section className="flex w-full flex-1 flex-col items-center justify-center gap-4 text-center animate-in fade-in zoom-in-95 duration-500">
        <CheckCircle2 className="size-12 text-primary" strokeWidth={1.4} />
        <h1 className="text-3xl font-semibold tracking-tight">Thank you for your order.</h1>
        <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
          {quantity} × {product.name} in {selected.label} is on its way. A receipt for {formatPrice(total)} was sent to{' '}
          <span className="text-foreground">{fields.email}</span>.
        </p>
        <button
          type="button"
          onClick={onDone}
          className="mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-card transition-opacity hover:opacity-90"
        >
          Back to store
        </button>
      </section>
    )
  }

  return (
    <section
      className="grid min-h-0 w-full flex-1 gap-5 overflow-y-auto md:grid-cols-[1fr_1.15fr] md:gap-8 md:overflow-visible"
      aria-labelledby="checkout-title"
    >
      <aside
        className="flex min-h-0 flex-col gap-4 rounded-3xl bg-card/60 p-5 ring-1 ring-border/70 md:p-7"
        aria-label="Order summary"
      >
        <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Order summary</h2>
        <div className="relative hidden min-h-0 flex-1 overflow-hidden rounded-2xl bg-background md:block">
          <Image src={selected.image || '/placeholder.svg'} alt="" fill sizes="40vw" className="object-cover" />
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <p className="font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">
              {selected.label} · Qty {quantity}
            </p>
          </div>
          <button type="button" onClick={onEdit} className="text-sm font-medium text-primary hover:underline">
            Edit
          </button>
        </div>
        <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
          <Row label="Subtotal" value={formatPrice(subtotal)} />
          <Row label="Shipping" value="Free" />
          <Row label="Estimated tax" value={formatPrice(tax)} />
          <div className="mt-1 flex justify-between border-t border-border pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd className="font-mono">{formatPrice(total)}</dd>
          </div>
        </dl>
      </aside>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 id="checkout-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
            Checkout
          </h1>
          <p className="text-sm text-muted-foreground">Pay securely with your card.</p>
        </div>

        <Field label="Email" id="email" error={errors.email} type="email" autoComplete="email" placeholder="you@studio.com" value={fields.email} onChange={update('email')} />
        <Field label="Name on card" id="name" error={errors.name} autoComplete="cc-name" placeholder="Jordan Lee" value={fields.name} onChange={update('name')} />
        <Field
          label="Card number"
          id="card"
          error={errors.card}
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 1234 1234 1234"
          value={fields.card}
          onChange={update('card', formatCard)}
          icon={<CreditCard className="size-4 text-muted-foreground" strokeWidth={1.6} />}
          mono
        />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Expiry" id="expiry" error={errors.expiry} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={fields.expiry} onChange={update('expiry', formatExpiry)} mono />
          <Field
            label="CVC"
            id="cvc"
            error={errors.cvc}
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="123"
            value={fields.cvc}
            onChange={update('cvc', (v) => v.replace(/\D/g, '').slice(0, 4))}
            mono
          />
        </div>

        <button
          type="submit"
          disabled={status === 'processing'}
          className="mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <Lock className="size-4" strokeWidth={1.8} />
          {status === 'processing' ? 'Processing…' : `Pay ${formatPrice(total)}`}
        </button>
        <p className="text-center text-xs text-muted-foreground">Demo checkout — no card will be charged.</p>
      </form>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-mono">{value}</dd>
    </div>
  )
}

function Field({
  label,
  id,
  error,
  icon,
  mono,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string
  id: string
  error?: string
  icon?: React.ReactNode
  mono?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
          {label}
        </label>
        {error && (
          <span id={`${id}-error`} className="text-xs text-destructive">
            {error}
          </span>
        )}
      </div>
      <div className="relative">
        <input
          id={id}
          name={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'h-11 w-full rounded-xl bg-card px-3.5 text-sm text-foreground ring-1 ring-border transition-shadow placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring',
            mono && 'font-mono',
            icon && 'pr-10',
            error && 'ring-destructive',
          )}
          {...props}
        />
        {icon && <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">{icon}</span>}
      </div>
    </div>
  )
}
