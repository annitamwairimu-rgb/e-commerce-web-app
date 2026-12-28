'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { Check, Loader2, Trash2, X } from 'lucide-react'
import {
  cartTotals,
  FREE_SHIPPING_THRESHOLD,
  formatPrice,
  getFinish,
  getFinishLabel,
  product,
  type CartLine,
  type FinishId,
} from '@/lib/aether'
import { cn } from '@/lib/utils'
import { QuantityStepper } from './quantity-stepper'

type Receipt = {
  orderId: string
  email: string
  lines: CartLine[]
  total: number
}

type CheckoutDrawerProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  lines: CartLine[]
  onLineQuantity: (finish: FinishId, quantity: number) => void
  onRemove: (finish: FinishId) => void
  onOrderComplete: () => void
}

const inputClass =
  'h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary/70 focus:ring-2 focus:ring-ring/30'

export function CheckoutDrawer({ open, onOpenChange, lines, onLineQuantity, onRemove, onOrderComplete }: CheckoutDrawerProps) {
  const [status, setStatus] = useState<'idle' | 'processing'>('idle')
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const totals = cartTotals(lines)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (totals.count === 0 || status === 'processing') return
    const email = String(new FormData(e.currentTarget).get('email') ?? '')
    setStatus('processing')
    setTimeout(() => {
      setReceipt({
        orderId: `AE-${Math.floor(100000 + Math.random() * 900000)}`,
        email,
        lines,
        total: totals.total,
      })
      setStatus('idle')
      onOrderComplete()
    }, 1400)
  }

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next)
    if (!next && receipt) setTimeout(() => setReceipt(null), 300)
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-card text-card-foreground outline-none transition-transform duration-300 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-5">
            <Dialog.Title className="text-sm font-semibold">{receipt ? 'Order confirmed' : 'Checkout'}</Dialog.Title>
            <Dialog.Close
              aria-label="Close checkout"
              className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" aria-hidden />
            </Dialog.Close>
          </div>

          {receipt ? (
            <ReceiptView receipt={receipt} onDone={() => handleOpenChange(false)} />
          ) : (
            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-5">
                <Dialog.Description className="sr-only">Review your cart and enter shipping details.</Dialog.Description>

                {lines.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    Your cart is empty.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-3" aria-label="Cart items">
                    {lines.map((line) => (
                      <li key={line.finish} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                        <MiniHub finish={line.finish} />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <span className="text-sm font-medium">{product.name}</span>
                          <span className="truncate text-xs text-muted-foreground">{getFinishLabel(line.finish)}</span>
                          <div className="mt-2 flex items-center gap-2">
                            <QuantityStepper
                              size="sm"
                              label={`Quantity for ${getFinishLabel(line.finish)}`}
                              value={line.quantity}
                              onChange={(q) => onLineQuantity(line.finish, q)}
                            />
                            <button
                              type="button"
                              onClick={() => onRemove(line.finish)}
                              aria-label={`Remove ${getFinishLabel(line.finish)}`}
                              className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                            >
                              <Trash2 className="size-3.5" aria-hidden />
                            </button>
                          </div>
                        </div>
                        <span className="self-start text-sm tabular-nums">{formatPrice(product.price * line.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <fieldset className="flex flex-col gap-3" disabled={lines.length === 0}>
                  <legend className="mb-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">Express details</legend>
                  <Field label="Email" htmlFor="email">
                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@studio.com" className={inputClass} />
                  </Field>
                  <Field label="Full name" htmlFor="name">
                    <input id="name" name="name" required autoComplete="name" placeholder="Jordan Lee" className={inputClass} />
                  </Field>
                  <Field label="Street address" htmlFor="address">
                    <input id="address" name="address" required autoComplete="street-address" placeholder="221 Market St" className={inputClass} />
                  </Field>
                  <div className="flex gap-3">
                    <Field label="City" htmlFor="city" className="flex-1">
                      <input id="city" name="city" required autoComplete="address-level2" placeholder="San Francisco" className={inputClass} />
                    </Field>
                    <Field label="ZIP" htmlFor="zip" className="w-28">
                      <input
                        id="zip"
                        name="zip"
                        required
                        inputMode="numeric"
                        autoComplete="postal-code"
                        pattern="[0-9A-Za-z \-]{3,10}"
                        placeholder="94103"
                        className={cn(inputClass, 'tabular-nums')}
                      />
                    </Field>
                  </div>
                </fieldset>
              </div>

              <div className="flex shrink-0 flex-col gap-3 border-t border-border p-5">
                <dl className="flex flex-col gap-1.5 text-sm">
                  <Row term="Subtotal" value={formatPrice(totals.subtotal)} />
                  <Row
                    term="Shipping estimate"
                    value={totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}
                    hint={totals.count > 0 && totals.shipping > 0 ? `Free over ${formatPrice(FREE_SHIPPING_THRESHOLD)}` : undefined}
                  />
                  <Row term="Total" value={formatPrice(totals.total)} strong />
                </dl>
                <button
                  type="submit"
                  disabled={totals.count === 0 || status === 'processing'}
                  className="flex h-11 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  {status === 'processing' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Processing…
                    </>
                  ) : (
                    <>
                      Complete Order — <span className="tabular-nums">{formatPrice(totals.total)}</span>
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-muted-foreground">Demo checkout. No payment is collected.</p>
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Field({
  label,
  htmlFor,
  className,
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-xs text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}

function Row({ term, value, hint, strong }: { term: string; value: string; hint?: string; strong?: boolean }) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4', strong && 'pt-1.5 text-base font-semibold')}>
      <dt className={cn(!strong && 'text-muted-foreground')}>
        {term}
        {hint && <span className="ml-2 text-xs text-muted-foreground/70">{hint}</span>}
      </dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  )
}

function MiniHub({ finish }: { finish: FinishId }) {
  return (
    <span aria-hidden className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-card">
      <Image src={getFinish(finish).image || '/placeholder.svg'} alt="" fill sizes="48px" className="object-cover" />
    </span>
  )
}

function ReceiptView({ receipt, onDone }: { receipt: Receipt; onDone: () => void }) {
  return (
    <div className="flex flex-1 flex-col gap-6 p-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Check className="size-5" aria-hidden />
        </span>
        <h2 className="text-xl font-semibold tracking-tight">Thank you for your order</h2>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          A receipt was sent to <span className="text-foreground">{receipt.email}</span>. Your Arc Hub ships within 2 business days.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="uppercase tracking-widest text-muted-foreground">Order</span>
          <span className="font-mono tabular-nums">{receipt.orderId}</span>
        </div>
        <ul className="flex flex-col gap-2 border-t border-border pt-3 text-sm">
          {receipt.lines.map((l) => (
            <li key={l.finish} className="flex justify-between gap-4">
              <span>
                {l.quantity} × {getFinishLabel(l.finish)}
              </span>
              <span className="tabular-nums">{formatPrice(product.price * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-border pt-3 text-sm font-semibold">
          <span>Total paid</span>
          <span className="tabular-nums">{formatPrice(receipt.total)}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="mt-auto flex h-11 items-center justify-center rounded-full border border-border text-sm font-medium transition-colors hover:border-muted-foreground/40"
      >
        Back to store
      </button>
    </div>
  )
}
