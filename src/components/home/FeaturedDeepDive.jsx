import { ArrowRight, Download, Check } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { colonies, AMENITIES } from '../../data/colonies'

// Deep-dive on the flagship colony (first in the catalogue).
const flagship = colonies[0]

export default function FeaturedDeepDive() {
  return (
    <section className="bg-accent-deep py-24 text-bg-primary lg:py-32">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image */}
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-lift">
                <img
                  src={flagship.heroImage}
                  alt={`${flagship.name} master plan and developed layout`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {/* Floating price card */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-bg-primary/15 bg-bg-primary p-5 shadow-lift sm:right-6">
                <p className="text-[0.7rem] uppercase tracking-eyebrow text-ink-secondary">Plots from</p>
                <p className="nums font-serif text-2xl text-accent-deep">{flagship.priceFrom}</p>
                <p className="text-xs text-ink-secondary">{flagship.totalArea} · {flagship.plotSizes}</p>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.12}>
            <span className="eyebrow text-accent-soft">
              <span className="h-px w-6 bg-accent-soft/60" />
              Flagship Development
            </span>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-bg-primary sm:text-4xl">
              {flagship.name}
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-bg-primary/75">
              {flagship.description}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {flagship.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-bg-primary/85">
                  <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-soft" strokeWidth={2} />
                  {h}
                </li>
              ))}
            </ul>

            {/* Amenity chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {flagship.amenities.slice(0, 6).map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-bg-primary/20 px-3 py-1.5 text-xs font-medium text-bg-primary/80"
                >
                  {AMENITIES[a]}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to={`/projects/${flagship.slug}`} variant="light" size="md">
                Explore {flagship.name}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button href="#" variant="outline" size="md" className="border-bg-primary/30 text-bg-primary hover:bg-bg-primary/10 hover:border-bg-primary/50">
                <Download className="h-4 w-4" />
                Download Brochure
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
