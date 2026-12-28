import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

export type View = 'home' | 'product' | 'checkout'

const steps: { id: View; label: string }[] = [
  { id: 'home', label: 'Overview' },
  { id: 'product', label: 'Product' },
  { id: 'checkout', label: 'Checkout' },
]

export function SiteHeader({
  view,
  onNavigate,
  bagCount,
}: {
  view: View
  onNavigate: (view: View) => void
  bagCount: number
}) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 rounded-md text-sm font-semibold tracking-tight"
      >
        <span aria-hidden="true" className="size-4 rounded-full border-[5px] border-foreground" />
        Arc
      </button>

      <nav aria-label="Store sections">
        <ol className="flex items-center gap-1 rounded-full bg-card/70 p-1 shadow-sm ring-1 ring-border/60 backdrop-blur">
          {steps.map((step) => (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onNavigate(step.id)}
                aria-current={view === step.id ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-medium transition-colors md:px-4',
                  view === step.id
                    ? 'bg-foreground text-card'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {step.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <button
        type="button"
        onClick={() => onNavigate('checkout')}
        className="relative flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-card"
        aria-label={`Bag, ${bagCount} item${bagCount === 1 ? '' : 's'}`}
      >
        <ShoppingBag className="size-5" strokeWidth={1.6} />
        {bagCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary font-mono text-[10px] text-primary-foreground">
            {bagCount}
          </span>
        )}
      </button>
    </header>
  )
}
