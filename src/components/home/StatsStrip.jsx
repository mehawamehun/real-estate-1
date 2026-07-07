import { CalendarRange, LayoutGrid, LandPlot, HomeIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { site } from '../../data/site'

const icons = [CalendarRange, LayoutGrid, LandPlot, HomeIcon]

export default function StatsStrip() {
  return (
    <section className="border-y border-line bg-bg-secondary">
      <div className="shell py-12 lg:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {site.stats.map((stat, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={stat.label} delay={i * 0.08} className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:gap-4 lg:text-left">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-deep/8 text-accent-deep lg:mb-0">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="nums font-serif text-3xl font-semibold text-ink-primary lg:text-4xl">
                    {stat.value}
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">{stat.label}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
