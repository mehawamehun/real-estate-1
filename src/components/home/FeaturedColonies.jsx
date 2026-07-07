import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import ColonyCard from '../colony/ColonyCard'
import { featuredColonies } from '../../data/colonies'

export default function FeaturedColonies() {
  return (
    <section className="bg-bg-primary py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Our Developments"
            title="Colonies built to be lived in"
            subtitle="Fully-developed plotted colonies across Sironj — each with clear titles, ready development, and families already settling in."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button to="/projects" variant="outline" size="md">
              View All Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredColonies.slice(0, 3).map((colony, i) => (
            <Reveal key={colony.slug} delay={i * 0.1}>
              <ColonyCard colony={colony} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
