import { ShoppingBag } from 'lucide-react'
import { infoTabs, type InfoTab } from '@/lib/aether'
import { cn } from '@/lib/utils'

type TopBarProps = {
  activeTab: InfoTab
  onTabChange: (tab: InfoTab) => void
  cartCount: number
  onCartOpen: () => void
}

export function TopBar({ activeTab, onTabChange, cartCount, onCartOpen }: TopBarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-5 lg:px-8">
      <a href="#" className="flex items-center gap-2.5" aria-label="Arc home">
        <span aria-hidden className="relative flex size-6 items-center justify-center rounded-full border border-border bg-card">
          <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
        </span>
        <span className="text-sm font-semibold tracking-tight">Arc</span>
      </a>

      <nav aria-label="Product sections" className="hidden md:block">
        <ul className="flex items-center gap-1">
          {infoTabs.map((tab) => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  onTabChange(tab.id)
                }}
                aria-current={activeTab === tab.id ? 'true' : undefined}
                className={cn(
                  'rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground',
                  activeTab === tab.id && 'text-foreground',
                )}
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        onClick={onCartOpen}
        className="relative flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm transition-colors hover:border-muted-foreground/40"
      >
        <ShoppingBag className="size-4" aria-hidden />
        <span>Cart</span>
        <span
          className={cn(
            'flex min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums',
            cartCount > 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground',
          )}
        >
          {cartCount}
          <span className="sr-only"> items</span>
        </span>
      </button>
    </header>
  )
}
