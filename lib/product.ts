export type FinishId = 'silver' | 'graphite'

export const product = {
  name: 'Arc Hub',
  tagline: 'One cable. Your entire desk.',
  price: 199,
  finishes: [
    { id: 'silver', label: 'Silver', swatch: 'bg-[#d9dce0]', image: '/images/arc-silver.png' },
    { id: 'graphite', label: 'Graphite', swatch: 'bg-[#4a4d52]', image: '/images/arc-graphite.png' },
  ] as const satisfies ReadonlyArray<{ id: FinishId; label: string; swatch: string; image: string }>,
  specs: [
    { label: 'Charging', value: '96W' },
    { label: 'Bandwidth', value: '40Gb/s' },
    { label: 'Ports', value: '10' },
  ],
  features: [
    'Machined from a single block of 6000-series aluminum',
    'Drives two 6K displays over Thunderbolt 4',
    'SD 4.0 reader, 2.5Gb Ethernet, 3.5mm audio',
  ],
}

export const TAX_RATE = 0.0825

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
}

export function getFinish(id: FinishId) {
  return product.finishes.find((f) => f.id === id) ?? product.finishes[0]
}
