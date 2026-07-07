import { MapPinned, Footprints, FileCheck2, KeyRound } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { process } from '../../data/content'

const iconMap = { MapPinned, Footprints, FileCheck2, KeyRound }

// A clear, visible process defuses the legal anxiety plot buyers carry.
export default function ProcessTimeline() {
  return (
    <section className="bg-bg-secondary py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="How It Works"
          title="From first visit to possession — a clear path"
          subtitle="Buying land shouldn’t feel like a leap of faith. Here’s exactly how it works, step by step."
          className="mb-16"
        />

        <div className="relative grid gap-8 md:grid-cols-4">
          {/* Connecting line on desktop */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-line md:block" />

          {process.map((p, i) => {
            const Icon = iconMap[p.icon]
            return (
              <Reveal key={p.step} delay={i * 0.1} className="relative">
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-bg-primary text-accent-deep shadow-soft">
                    <Icon className="h-7 w-7" strokeWidth={1.5} />
                    <span className="nums absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-semibold text-bg-primary">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 font-serif text-lg text-ink-primary">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{p.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
