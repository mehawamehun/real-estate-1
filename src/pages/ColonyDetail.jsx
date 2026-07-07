import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, Maximize2, IndianRupee, CalendarCheck, ArrowLeft, Check, MapPinned, ArrowRight,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import AmenityIcon from '../components/colony/AmenityIcon'
import PricingTable from '../components/colony/PricingTable'
import MapEmbed from '../components/LazyMap'
import EnquiryForm from '../components/forms/EnquiryForm'
import ColonyCard from '../components/colony/ColonyCard'
import { getColony, colonies, statusStyles } from '../data/colonies'
import { usePageMeta } from '../hooks/usePageMeta'
import { site, waLink } from '../data/site'

const ease = [0.22, 1, 0.36, 1]

export default function ColonyDetail() {
  const { colonySlug } = useParams()
  const colony = getColony(colonySlug)

  usePageMeta({
    title: colony
      ? `${colony.name}, ${colony.area} — Plots from ${colony.priceFrom} | ${site.brand}`
      : 'Colony not found',
    description: colony ? colony.description : '',
  })

  if (!colony) return <Navigate to="/projects" replace />

  const facts = [
    { icon: Maximize2, label: 'Total Area', value: colony.totalArea },
    { icon: MapPinned, label: 'Plot Sizes', value: colony.plotSizes },
    { icon: IndianRupee, label: 'Starting Price', value: colony.priceFrom },
    { icon: CalendarCheck, label: 'Possession', value: colony.possession },
  ]

  const related = colonies.filter((c) => c.slug !== colony.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img src={colony.heroImage} alt={`${colony.name}, ${colony.area}`} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/90 via-ink-primary/50 to-ink-primary/30" />
        </div>

        <div className="shell relative z-10 pb-14 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
          >
            <Link to="/projects" className="mb-6 inline-flex items-center gap-2 text-sm text-bg-primary/75 transition-colors hover:text-accent-soft">
              <ArrowLeft className="h-4 w-4" /> All Projects
            </Link>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.05 }}
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[colony.statusTone]}`}
          >
            {colony.status}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="mt-4 font-serif text-hero font-medium text-bg-primary"
          >
            {colony.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.16 }}
            className="mt-3 flex items-center gap-2 text-lg text-bg-primary/85"
          >
            <MapPin className="h-5 w-5 text-accent-soft" strokeWidth={1.8} />
            {colony.area}, {colony.city}
          </motion.div>
        </div>
      </section>

      {/* Quick facts bar */}
      <section className="border-b border-line bg-bg-secondary">
        <div className="shell">
          <div className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
            {facts.map((f, i) => (
              <div key={f.label} className={`flex items-center gap-4 py-7 ${i < 2 ? 'lg:pr-6' : 'lg:px-6'} ${i % 2 === 0 ? 'pr-4' : 'pl-4'}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-deep/8 text-accent-deep">
                  <f.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[0.7rem] uppercase tracking-eyebrow text-ink-secondary">{f.label}</p>
                  <p className="nums mt-0.5 font-serif text-lg text-ink-primary">{f.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview + master plan */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Overview" title={colony.tagline} />
            <p className="mt-5 leading-relaxed text-ink-secondary">{colony.description}</p>
            <ul className="mt-7 grid gap-3">
              {colony.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[0.95rem] text-ink-primary">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-deep/10 text-accent-deep">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
              <img src={colony.masterPlan} alt={`${colony.name} colony site`} className="aspect-[4/3] w-full object-cover" />
            </div>
            <p className="mt-3 text-center text-xs text-ink-secondary">Colony site · indicative view</p>
          </Reveal>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-bg-secondary py-20 lg:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="Infrastructure & Amenities"
            title="Developed before you pay — not after"
            subtitle="Every amenity below is built into the colony, so what you see on your site visit is exactly what you own."
            className="mb-12"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {colony.amenities.map((a, i) => (
              <Reveal key={a} delay={(i % 3) * 0.06}>
                <AmenityIcon amenityKey={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location + connectivity */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Location" title="Well-connected, well-placed" className="mb-8" />
            <MapEmbed points={[{ coords: colony.coords, name: colony.name, area: colony.area }]} zoom={13} className="h-[380px] shadow-soft" />
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-16">
            <h3 className="font-serif text-xl text-ink-primary">What’s nearby</h3>
            <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-bg-secondary/40">
              {colony.connectivity.map((c) => (
                <li key={c.place} className="flex items-center justify-between px-5 py-4">
                  <span className="flex items-center gap-3 text-sm text-ink-primary">
                    <MapPin className="h-4 w-4 text-accent" strokeWidth={1.8} />
                    {c.place}
                  </span>
                  <span className="nums text-sm font-semibold text-ink-secondary">{c.distance}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-bg-secondary py-20 lg:py-28">
        <div className="shell">
          <SectionHeading eyebrow="Gallery" title="A closer look" className="mb-12" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {colony.gallery.map((src, i) => (
              <Reveal key={i} delay={(i % 4) * 0.06} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                <div className="group h-full overflow-hidden rounded-2xl">
                  <img
                    src={src}
                    alt={`${colony.name} — view ${i + 1}`}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105 ${i === 0 ? 'aspect-square lg:aspect-auto lg:h-full' : 'aspect-[4/3]'}`}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing + enquiry */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Pricing" title="Transparent plot pricing" subtitle="Indicative pricing for current inventory. Corner and park-facing plots carry a premium." className="mb-8" />
            <PricingTable rows={colony.pricing} />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={waLink(`Hello ${site.brand}, I'm interested in ${colony.name}. Please share availability and current pricing.`)} variant="deep" size="md">
                Check Availability
              </Button>
              <Button href="#enquire" variant="outline" size="md">Request a Callback</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} id="enquire">
            <SectionHeading eyebrow="Enquire" title={`Interested in ${colony.name}?`} subtitle="Send us a note and our team will get back to you with availability, pricing and a site-visit slot." className="mb-8" />
            <EnquiryForm colonyName={colony.name} compact />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-bg-secondary py-20 lg:py-28">
        <div className="shell">
          <div className="mb-12 flex items-end justify-between">
            <SectionHeading eyebrow="Keep Exploring" title="Other colonies you may like" />
            <Button to="/projects" variant="ghost" size="sm" className="hidden sm:inline-flex">
              View all <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <ColonyCard colony={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
