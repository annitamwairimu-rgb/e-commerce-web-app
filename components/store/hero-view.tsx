import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { formatPrice, getFinish, product, type FinishId } from '@/lib/product'

export function HeroView({
  finish,
  onShop,
  onBuy,
}: {
  finish: FinishId
  onShop: () => void
  onBuy: () => void
}) {
  const selected = getFinish(finish)

  return (
    <section className="flex min-h-0 w-full flex-1 flex-col items-center text-center" aria-labelledby="hero-title">
      <div className="flex flex-col items-center gap-3 pt-2 md:pt-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">New · Thunderbolt 4 Dock</p>
        <h1 id="hero-title" className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
          {product.tagline}
        </h1>
        <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          Ten ports, machined from a single block of anodized aluminum. Plug in once and everything just works.
        </p>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={onBuy}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Buy — {formatPrice(product.price)}
          </button>
          <button
            type="button"
            onClick={onShop}
            className="group flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-medium text-primary"
          >
            Learn more
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 w-full flex-1">
        <Image
          src={selected.image || '/placeholder.svg'}
          alt={`${product.name} in ${selected.label}, an aluminum dock with USB-C, USB-A, audio and SD ports`}
          fill
          priority
          sizes="(min-width: 1024px) 1000px, 100vw"
          className="object-contain [mask-image:radial-gradient(ellipse_46%_46%_at_center,black_40%,transparent_100%)]"
        />
      </div>

      <dl className="grid w-full max-w-xl grid-cols-3 divide-x divide-border border-t border-border pt-4">
        {product.specs.map((spec) => (
          <div key={spec.label} className="flex flex-col gap-0.5">
            <dt className="text-xs text-muted-foreground">{spec.label}</dt>
            <dd className="font-mono text-lg font-medium md:text-xl">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
