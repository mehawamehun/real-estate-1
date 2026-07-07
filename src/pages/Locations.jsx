import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import MapEmbed from '../components/LazyMap'
import CTABanner from '../components/home/CTABanner'
import { colonies, statusStyles } from '../data/colonies'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../data/site'

const HERO = 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2100&q=80'

const points = colonies.map((c) => ({
  coords: c.coords, name: c.name, area: c.area, slug: c.slug, priceFrom: c.priceFrom,
}))

export default function Locations() {
  usePageMeta({
    title: `Locations — Our Colonies Across ${site.city} | ${site.brand}`,
    description: `See all ${colonies.length} ${site.brand} plotted colonies on the map, spread across ${site.city}’s fastest-growing corridors.`,
  })

  return (
    <>
      <PageHero
        eyebrow="Locations"
        title={`Our colonies across ${site.city}`}
        subtitle="Each development sits on a growth corridor with strong connectivity and rising value. Explore them on the map."
        image={HERO}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Locations' }]}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12">
          {/* Directory */}
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="font-serif text-2xl text-ink-primary">
                {colonies.length} developments
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">Tap a colony to view its details, or use the map pins.</p>
            </Reveal>
            <div className="mt-6 flex flex-col gap-3 lg:max-h-[520px] lg:overflow-y-auto lg:pr-2">
              {colonies.map((c, i) => (
                <Reveal key={c.slug} delay={i * 0.05}>
                  <Link
                    to={`/projects/${c.slug}`}
                    className="group flex items-center gap-4 rounded-xl border border-line bg-bg-primary p-3.5 transition-all duration-300 hover:border-accent/40 hover:shadow-soft"
                  >
                    <img src={c.thumb} alt={c.name} loading="lazy" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-serif text-base text-ink-primary">{c.name}</h3>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-semibold ring-1 ring-inset ${statusStyles[c.statusTone]}`}>
                          {c.status}
                        </span>
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                        <MapPin className="h-3 w-3 text-accent" /> {c.area}
                      </p>
                      <p className="nums mt-1 text-sm font-semibold text-accent-deep">{c.priceFrom} <span className="font-normal text-ink-secondary">onwards</span></p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-secondary transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <MapEmbed points={points} zoom={11} className="h-[420px] shadow-soft lg:h-[600px]" />
            </Reveal>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
