export type FinishId = 'silver' | 'graphite'
export type HubMode = 'standby' | 'charging' | 'display'
export type InfoTab = 'overview' | 'how' | 'specs'

export type CartLine = { finish: FinishId; quantity: number }

export const MAX_QUANTITY = 5
export const FREE_SHIPPING_THRESHOLD = 150
export const SHIPPING_FLAT = 9

export const product = {
  name: 'Arc Hub',
  subtitle: 'Thunderbolt 4 Dock',
  valueProp: 'Welcome to My Store. Ten ports, machined from a single block of aluminum. One cable for your entire desk.',
  price: 199,
  rating: 4.9,
  reviews: 1860,
  finishes: [
    { id: 'silver', label: 'Silver', swatch: 'bg-silver', image: '/images/arc-silver-dark.png' },
    { id: 'graphite', label: 'Graphite', swatch: 'bg-graphite', image: '/images/arc-graphite-dark.png' },
  ] as const satisfies ReadonlyArray<{ id: FinishId; label: string; swatch: string; image: string }>,
  specStrip: ['96W Charging', '40Gb/s', '10 Ports'],
}

export const infoTabs: ReadonlyArray<{ id: InfoTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'how', label: 'How It Works' },
  { id: 'specs', label: 'Specs' },
]

export const hubModes: ReadonlyArray<{
  id: HubMode
  label: string
  readout: string
  detail: string
}> = [
  { id: 'standby', label: 'Standby', readout: 'Idle 0.4W', detail: 'Wakes with your laptop' },
  { id: 'charging', label: 'Charging', readout: 'Power 96W', detail: 'MacBook Pro at 78%' },
  { id: 'display', label: 'Dual 6K', readout: '2 × 6K 60Hz', detail: 'Studio Display ×2 connected' },
]

export function getFinish(id: FinishId) {
  return product.finishes.find((f) => f.id === id) ?? product.finishes[0]
}

export function getFinishLabel(id: FinishId) {
  return getFinish(id).label
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export function cartTotals(lines: CartLine[]) {
  const count = lines.reduce((sum, l) => sum + l.quantity, 0)
  const subtotal = count * product.price
  const shipping = count === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT
  return { count, subtotal, shipping, total: subtotal + shipping }
}
