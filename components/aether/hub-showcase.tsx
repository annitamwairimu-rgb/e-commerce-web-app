import Image from 'next/image'
import { getFinish, hubModes, product, type FinishId, type HubMode } from '@/lib/aether'
import { cn } from '@/lib/utils'

type HubShowcaseProps = {
  mode: HubMode
  onModeChange: (mode: HubMode) => void
  finish: FinishId
}

const modeTone: Record<HubMode, string> = {
  standby: 'bg-foreground/60',
  charging: 'bg-primary',
  display: 'bg-signal',
}

export function HubShowcase({ mode, onModeChange, finish }: HubShowcaseProps) {
  const current = hubModes.find((m) => m.id === mode) ?? hubModes[0]
  const activeFinish = getFinish(finish)

  return (
    <section aria-label="Arc Hub live demo" className="flex min-h-0 flex-1 flex-col gap-3">
      <div
        data-state={mode}
        className="puck-stage relative flex min-h-80 flex-1 flex-col overflow-hidden rounded-2xl border border-border lg:min-h-0"
      >
        <div aria-hidden className="puck-grid absolute inset-0" />

        <div className="relative z-10 flex items-start justify-between gap-4 p-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Live status</span>
            <span className="flex items-center gap-2 text-sm" aria-live="polite">
              <span className={cn('size-1.5 rounded-full transition-colors', modeTone[mode])} aria-hidden />
              <span className="font-medium">{current.label}</span>
            </span>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <span
              className={cn(
                'rounded-full border px-2 py-0.5 font-mono text-xs tabular-nums transition-colors',
                mode === 'display'
                  ? 'border-signal/40 bg-signal/10 text-signal'
                  : mode === 'charging'
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-border bg-secondary text-muted-foreground',
              )}
            >
              {current.readout}
            </span>
            <span className="text-xs text-muted-foreground">{current.detail}</span>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <div aria-hidden className="absolute aspect-square h-full max-h-96 min-h-48">
            <div className="puck-ring absolute inset-0 rounded-full" />
            <div className="puck-ring absolute inset-0 rounded-full [animation-delay:-1.2s]" />
            <div className="puck-ring absolute inset-0 rounded-full [animation-delay:-2.4s]" />
          </div>
          <div className="hub-photo relative h-full w-full max-w-xl">
            <Image
              key={activeFinish.id}
              src={activeFinish.image || '/placeholder.svg'}
              alt={`${product.name} in ${activeFinish.label}`}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain animate-in fade-in duration-500"
            />
          </div>
        </div>

        <div className="relative z-10 flex justify-center p-4">
          <div
            role="radiogroup"
            aria-label="Demo mode"
            className="flex gap-1 rounded-full border border-border bg-background/70 p-1 backdrop-blur"
          >
            {hubModes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={mode === m.id}
                onClick={() => onModeChange(m.id)}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors',
                  mode === m.id ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className={cn('size-1.5 rounded-full', modeTone[m.id])} aria-hidden />
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="grid shrink-0 grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card">
        {product.specStrip.map((spec) => (
          <li key={spec} className="px-3 py-3 text-center font-mono text-xs tabular-nums text-foreground sm:text-sm">
            {spec}
          </li>
        ))}
      </ul>
    </section>
  )
}
