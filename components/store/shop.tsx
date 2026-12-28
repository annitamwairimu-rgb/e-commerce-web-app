'use client'

import { useState } from 'react'
import type { FinishId } from '@/lib/product'
import { SiteHeader, type View } from './site-header'
import { HeroView } from './hero-view'
import { ProductView } from './product-view'
import { CheckoutView } from './checkout-view'

export function Shop() {
  const [view, setView] = useState<View>('home')
  const [finish, setFinish] = useState<FinishId>('silver')
  const [quantity, setQuantity] = useState(1)
  const [inBag, setInBag] = useState(false)

  const buyNow = () => {
    setInBag(true)
    setView('checkout')
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <SiteHeader view={view} onNavigate={setView} bagCount={inBag ? quantity : 0} />
      <main className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 px-5 pb-5 md:px-8 md:pb-8">
        <div key={view} className="flex min-h-0 w-full flex-1 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {view === 'home' && (
            <HeroView finish={finish} onShop={() => setView('product')} onBuy={buyNow} />
          )}
          {view === 'product' && (
            <ProductView
              finish={finish}
              onFinishChange={setFinish}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onBuy={buyNow}
            />
          )}
          {view === 'checkout' && (
            <CheckoutView
              finish={finish}
              quantity={quantity}
              onEdit={() => setView('product')}
              onDone={() => {
                setInBag(false)
                setQuantity(1)
                setView('home')
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}
