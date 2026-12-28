import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '@/lib/aether'
import { cn } from '@/lib/utils'

type QuantityStepperProps = {
  value: number
  onChange: (value: number) => void
  label: string
  min?: number
  size?: 'md' | 'sm'
}

export function QuantityStepper({ value, onChange, label, min = 1, size = 'md' }: QuantityStepperProps) {
  const btn = cn(
    'flex items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30 disabled:hover:text-muted-foreground',
    size === 'md' ? 'size-9' : 'size-7',
  )
  return (
    <div className="flex flex-col gap-1.5">
      {size === 'md' && <span className="text-xs text-muted-foreground">{label}</span>}
      <div
        role="group"
        aria-label={label}
        className={cn('flex items-center rounded-full border border-border bg-background', size === 'md' ? 'p-0.5' : '')}
      >
        <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
          <Minus className="size-3.5" aria-hidden />
        </button>
        <output aria-live="polite" className="w-6 text-center text-sm tabular-nums">
          {value}
        </output>
        <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label="Increase quantity">
          <Plus className="size-3.5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
