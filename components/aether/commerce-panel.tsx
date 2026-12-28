import { Star } from 'lucide-react'
import { formatPrice, product, type FinishId, type InfoTab } from '@/lib/aether'
import { cn } from '@/lib/utils'
import { QuantityStepper } from './quantity-stepper'
import { InfoPanel } from './info-panel'

type CommercePanelProps = {
  finish: FinishId
  onFinishChange: (finish: FinishId) => void
  quantity: number
  onQuantityChange: (quantity: number) => void
  activeTab: InfoTab
  onTabChange: (tab: InfoTab) => void
  onBuyNow: () => void
  onAddToCart: () => void
  justAdded: boolean
}

export function CommercePanel({
  finish,
  onFinishChange,
  quantity,
  onQuantityChange,
  activeTab,
  onTabChange,
  onBuyNow,
  onAddToCart,
  justAdded,
}: CommercePanelProps) {
  return (
    <section
      aria-labelledby="product-title"
      className="flex min-h-0 flex-1 flex-col gap-4 rounded-2xl border border-border bg-card p-5 lg:justify-between lg:gap-3 lg:overflow-hidden"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs tabular-nums">
            <Star className="size-3 fill-primary text-primary" aria-hidden />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews.toLocaleString('en-US')})</span>
            <span className="sr-only">out of 5 stars</span>
          </span>
          <span className="text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</span>
        </div>
        <h1 id="product-title" className="text-balance text-xl font-semibold leading-tight tracking-tight lg:text-2xl">
          {product.name}
          <span className="text-muted-foreground"> — {product.subtitle}</span>
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{product.valueProp}</p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <fieldset className="flex min-w-0 flex-1 flex-col gap-1.5">
          <legend className="mb-1.5 text-xs text-muted-foreground">Finish</legend>
          <div className="flex gap-2">
            {product.finishes.map((f) => (
              <label
                key={f.id}
                className={cn(
                  'flex flex-1 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring sm:text-sm',
                  finish === f.id ? 'border-primary/70 bg-primary/5' : 'border-border hover:border-muted-foreground/40',
                )}
              >
                <input
                  type="radio"
                  name="finish"
                  value={f.id}
                  checked={finish === f.id}
                  onChange={() => onFinishChange(f.id)}
                  className="sr-only"
                />
                <span aria-hidden className={cn('size-3.5 shrink-0 rounded-full border border-border', f.swatch)} />
                <span className="truncate">{f.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <QuantityStepper value={quantity} onChange={onQuantityChange} label="Quantity" />
      </div>

      <InfoPanel activeTab={activeTab} onTabChange={onTabChange} />

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onBuyNow}
          className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_0_32px_-6px_var(--color-primary)] transition-opacity hover:opacity-90"
        >
          Buy Now — <span className="ml-1 tabular-nums">{formatPrice(product.price * quantity)}</span>
        </button>
        <button
          type="button"
          onClick={onAddToCart}
          className="flex h-11 flex-1 items-center justify-center rounded-full border border-border bg-background text-sm font-medium transition-colors hover:border-muted-foreground/40"
        >
          <span aria-live="polite">{justAdded ? 'Added to cart' : 'Add to Cart'}</span>
        </button>
      </div>
    </section>
  )
}
