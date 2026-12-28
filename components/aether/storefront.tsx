'use client'

import { useRef, useState } from 'react'
import { cartTotals, MAX_QUANTITY, type CartLine, type FinishId, type HubMode, type InfoTab } from '@/lib/aether'
import { TopBar } from './top-bar'
import { HubShowcase } from './hub-showcase'
import { CommercePanel } from './commerce-panel'
import { CheckoutDrawer } from './checkout-drawer'

export function Storefront() {
  const [hubMode, setHubMode] = useState<HubMode>('charging')
  const [finish, setFinish] = useState<FinishId>('silver')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<InfoTab>('overview')
  const [cart, setCart] = useState<CartLine[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const addSelection = () => {
    setCart((prev) => {
      const existing = prev.find((l) => l.finish === finish)
      if (!existing) return [...prev, { finish, quantity }]
      return prev.map((l) => (l.finish === finish ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + quantity) } : l))
    })
  }

  const handleAddToCart = () => {
    addSelection()
    setJustAdded(true)
    if (addedTimer.current) clearTimeout(addedTimer.current)
    addedTimer.current = setTimeout(() => setJustAdded(false), 1600)
  }

  const handleBuyNow = () => {
    addSelection()
    setDrawerOpen(true)
  }

  const setLineQuantity = (id: FinishId, q: number) =>
    setCart((prev) => prev.map((l) => (l.finish === id ? { ...l, quantity: Math.max(1, Math.min(MAX_QUANTITY, q)) } : l)))

  const removeLine = (id: FinishId) => setCart((prev) => prev.filter((l) => l.finish !== id))

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <TopBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cartCount={cartTotals(cart).count}
        onCartOpen={() => setDrawerOpen(true)}
      />
      <main className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col gap-4 p-4 lg:flex-row lg:px-8 lg:pb-6">
        <div className="flex min-h-0 flex-col lg:w-[55%]">
          <HubShowcase mode={hubMode} onModeChange={setHubMode} finish={finish} />
        </div>
        <div className="flex min-h-0 flex-col lg:w-[45%]">
          <CommercePanel
            finish={finish}
            onFinishChange={setFinish}
            quantity={quantity}
            onQuantityChange={setQuantity}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onBuyNow={handleBuyNow}
            onAddToCart={handleAddToCart}
            justAdded={justAdded}
          />
        </div>
      </main>
      <CheckoutDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        lines={cart}
        onLineQuantity={setLineQuantity}
        onRemove={removeLine}
        onOrderComplete={() => setCart([])}
      />
    </div>
  )
}
