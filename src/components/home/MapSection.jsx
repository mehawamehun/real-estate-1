import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import MapEmbed from '../LazyMap'
import { colonies } from '../../data/colonies'
import { ArrowRight } from 'lucide-react'

const points = colonies.map((c) => ({
  coords: c.coords,
  name: c.name,
  area: c.area,
  slug: c.slug,
  priceFrom: c.priceFrom,
}))

export default function MapSection() {
  return (
    <section className="bg-bg-primary py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Locations"
            title="All our colonies, at a glance"
            subtitle="Every colony sits on a main road around Sironj. Tap a pin to explore it."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/locations" variant="outline" size="md">
              Open Full Map
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12">
          <MapEmbed points={points} zoom={11} className="h-[520px] shadow-soft" />
        </Reveal>
      </div>
    </section>
  )
}
