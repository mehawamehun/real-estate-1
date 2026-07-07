import { Target } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import StatsStrip from '../components/home/StatsStrip'
import FounderBlock from '../components/home/FounderBlock'
import CTABanner from '../components/home/CTABanner'
import { values } from '../data/content'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../data/site'

const HERO = 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=2100&q=80'
const STORY_IMG = 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1400&q=80'

export default function About() {
  usePageMeta({
    title: `About ${site.brand} — Trusted Land Developers in ${site.city}`,
    description: `Since ${site.foundedYear}, ${site.brand} has helped families across ${site.city} buy land the honest way — clear titles, developed infrastructure, and support long after the sale.`,
  })

  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Building trust, one plot at a time"
        subtitle={`For over ${new Date().getFullYear() - site.foundedYear} years, we’ve made land ownership simple, transparent and worry-free for families across ${site.city}.`}
        image={HERO}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Story */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img src={STORY_IMG} alt="Open residential plot land in Sironj" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Why We Started"
              title="Born from a simple frustration with how land was sold"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-ink-secondary">
              <p>
                Too many honest families in and around {site.city} were being cheated on land deals —
                unclear titles, half-built roads, and promises that vanished the moment the cheque cleared.
                We started {site.brand} in {site.foundedYear} to prove it could be done differently.
              </p>
              <p>
                Our approach has never changed: develop the infrastructure <em>before</em> we sell,
                keep every title clean and verifiable, and treat each buyer the way we’d want our own
                parents treated. That’s how a first plot became nine developed colonies and hundreds of
                settled families.
              </p>
            </div>

            {/* Mission callout */}
            <div className="mt-8 flex gap-4 rounded-2xl border border-line bg-bg-secondary/50 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-deep text-accent-soft">
                <Target className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[0.7rem] uppercase tracking-eyebrow text-accent">Our Mission</p>
                <p className="mt-1 font-serif text-lg leading-snug text-ink-primary">
                  To make land ownership simple, transparent and worry-free for every family in {site.city}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      {/* Values */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="What We Stand For"
            title="The values behind every plot we sell"
            className="mb-16"
          />
          <div className="grid gap-7 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-line bg-bg-secondary/40 p-8 text-center transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-card">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-deep text-accent-soft">
                    <Icon name={v.icon} className="h-7 w-7" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-serif text-xl text-ink-primary">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FounderBlock />
      <CTABanner />
    </>
  )
}
