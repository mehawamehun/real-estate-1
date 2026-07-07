import { useState } from 'react'
import PageHero from '../components/ui/PageHero'
import ColonyCard from '../components/colony/ColonyCard'
import Reveal from '../components/ui/Reveal'
import CTABanner from '../components/home/CTABanner'
import { colonies } from '../data/colonies'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../data/site'

const HERO = 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=2100&q=80'

const filters = ['All', 'Ready for Registry', 'Selling Fast', 'New Launch']

export default function Projects() {
  usePageMeta({
    title: `Our Projects — Plotted Colonies in ${site.city} | ${site.brand}`,
    description: `Explore all ${colonies.length} plotted developments by ${site.brand} across ${site.city} — plot sizes, pricing, amenities and locations.`,
  })

  const [active, setActive] = useState('All')
  const list = active === 'All' ? colonies : colonies.filter((c) => c.status === active)

  return (
    <>
      <PageHero
        eyebrow="Our Developments"
        title="Find the land that fits your family"
        subtitle={`Every ${site.brand} colony is fully developed, clear-title and ready to walk through. Explore them all below.`}
        image={HERO}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
      />

      <section className="bg-bg-primary py-16 lg:py-24">
        <div className="shell">
          {/* Filter tabs */}
          <div className="mb-12 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active === f
                    ? 'bg-accent-deep text-bg-primary shadow-soft'
                    : 'border border-line text-ink-secondary hover:border-ink-primary/30 hover:text-ink-primary'
                }`}
              >
                {f}
                <span className="nums ml-2 text-xs opacity-60">
                  {f === 'All' ? colonies.length : colonies.filter((c) => c.status === f).length}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          {list.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((colony, i) => (
                <Reveal key={colony.slug} delay={(i % 3) * 0.08}>
                  <ColonyCard colony={colony} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-ink-secondary">
              No colonies in this category right now. Check back soon.
            </p>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
