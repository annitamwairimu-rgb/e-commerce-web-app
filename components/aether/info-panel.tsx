import { Box, MonitorSmartphone, Zap, Cable, PlugZap, Layers } from 'lucide-react'
import { infoTabs, type InfoTab } from '@/lib/aether'
import { cn } from '@/lib/utils'

const overview = [
  { icon: Box, title: 'Solid aluminum', body: 'Machined from a single block of 6000-series aluminum.' },
  { icon: MonitorSmartphone, title: 'Two 6K displays', body: 'Drives a pair of 6K monitors at 60Hz over Thunderbolt 4.' },
  { icon: Layers, title: 'Every port you need', body: 'SD 4.0 reader, 2.5Gb Ethernet, 3.5mm audio, USB-A and USB-C.' },
]

const steps = [
  { icon: Cable, title: 'One cable in', body: 'Connect your laptop with the included 0.8 m Thunderbolt 4 cable.' },
  { icon: Zap, title: '96W back out', body: 'The same cable charges your laptop while carrying 40Gb/s of data.' },
  { icon: PlugZap, title: 'Plug and play', body: 'No drivers on macOS or Windows. Your desk wakes with your laptop.' },
]

const specs = [
  ['Dimensions', '190 × 90 × 22 mm, 420 g'],
  ['Host port', 'Thunderbolt 4, 96W PD'],
  ['Ports', '3× TB4, 2× USB-A, SD, RJ45, 3.5mm'],
  ['Displays', 'Up to 2× 6K 60Hz'],
  ['OS support', 'macOS 12+, Windows 11, ChromeOS'],
]

type InfoPanelProps = {
  activeTab: InfoTab
  onTabChange: (tab: InfoTab) => void
}

export function InfoPanel({ activeTab, onTabChange }: InfoPanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <div role="tablist" aria-label="Product details" className="flex gap-1 rounded-full border border-border bg-background p-1">
        {infoTabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => onTabChange(tab.id)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
              const i = infoTabs.findIndex((t) => t.id === activeTab)
              const next = infoTabs[(i + (e.key === 'ArrowRight' ? 1 : infoTabs.length - 1)) % infoTabs.length]
              onTabChange(next.id)
              document.getElementById(`tab-${next.id}`)?.focus()
            }}
            className={cn(
              'flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm',
              activeTab === tab.id ? 'bg-card text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        key={activeTab}
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="min-h-36 animate-in fade-in duration-300"
      >
        {activeTab === 'specs' ? (
          <dl className="flex flex-col divide-y divide-border">
            {specs.map(([term, value]) => (
              <div key={term} className="flex items-center justify-between gap-4 py-1 text-sm leading-5">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="text-right tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {(activeTab === 'overview' ? overview : steps).map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                  <Icon className="size-3.5 text-primary" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{title}</span>
                  <span className="text-pretty text-xs leading-relaxed text-muted-foreground">{body}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
