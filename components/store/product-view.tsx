import Image from 'next/image'
import { Check, Minus, Plus, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPrice, getFinish, product, type FinishId } from '@/lib/product'

const MAX_QTY = 5

export function ProductView({
  finish,
  onFinishChange,
  quantity,
  onQuantityChange,
  onBuy,
}: {
  finish: FinishId
  onFinishChange: (finish: FinishId) => void
  quantity: number
  onQuantityChange: (qty: number) => void
  onBuy: () => void
}) {
  const selected = getFinish(finish)

  return (
    <section
      className="grid min-h-0 w-full flex-1 grid-rows-[minmax(0,1fr)_auto] gap-5 md:grid-cols-[1.25fr_1fr] md:grid-rows-1 md:gap-8"
      aria-labelledby="product-title"
    >
      <div className="relative min-h-0 overflow-hidden rounded-3xl bg-background ring-1 ring-border/70">
        <Image
          key={selected.id}
          src={selected.image || '/placeholder.svg'}
          alt={`${product.name} in ${selected.label}`}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="animate-in fade-in scale-125 object-contain duration-500 [mask-image:radial-gradient(ellipse_42%_38%_at_center,black_35%,transparent_100%)]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-card/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur">
          {selected.label}
        </span>
      </div>

      <div className="flex min-h-0 flex-col justify-center gap-5 md:gap-6">
        <div className="flex flex-col gap-1.5">
          <h1 id="product-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
            {product.name}
          </h1>
          <p className="font-mono text-lg">{formatPrice(product.price)}</p>
        </div>

        <ul className="hidden flex-col gap-2 text-sm leading-relaxed text-muted-foreground md:flex">
          {product.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-foreground" strokeWidth={1.8} />
              {feature}
            </li>
          ))}
        </ul>

        <fieldset className="flex flex-col gap-2.5">
          <legend className="mb-2.5 text-xs font-medium text-muted-foreground">
            Finish — <span className="text-foreground">{selected.label}</span>
          </legend>
          <div className="flex gap-3">
            {product.finishes.map((f) => (
              <label
                key={f.id}
                className={cn(
                  'flex cursor-pointer items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm ring-1 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                  f.id === finish ? 'bg-card ring-foreground' : 'ring-border hover:ring-muted-foreground',
                )}
              >
                <input
                  type="radio"
                  name="finish"
                  value={f.id}
                  checked={f.id === finish}
                  onChange={() => onFinishChange(f.id)}
                  className="sr-only"
                />
                <span aria-hidden="true" className={cn('size-6 rounded-full shadow-inner ring-1 ring-border', f.swatch)} />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full bg-card ring-1 ring-border" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="flex size-11 items-center justify-center rounded-full disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <output className="w-6 text-center font-mono text-sm" aria-live="polite">
              {quantity}
            </output>
            <button
              type="button"
              onClick={() => onQuantityChange(Math.min(MAX_QTY, quantity + 1))}
              disabled={quantity >= MAX_QTY}
              className="flex size-11 items-center justify-center rounded-full disabled:opacity-30"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onBuy}
            className="h-11 flex-1 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Buy Now — {formatPrice(product.price * quantity)}
          </button>
        </div>

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <Truck className="size-4" strokeWidth={1.6} />
          Free 2-day delivery · 30-day returns
        </p>
      </div>
    </section>
  )
}
