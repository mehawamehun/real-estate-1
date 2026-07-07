import { Link } from 'react-router-dom'
import { MapPin, Maximize, ArrowUpRight } from 'lucide-react'
import { statusStyles } from '../../data/colonies'

// Colony preview card — used on Home (featured) and the Projects grid.
export default function ColonyCard({ colony }) {
  return (
    <Link
      to={`/projects/${colony.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-bg-primary shadow-soft transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-card"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={colony.thumb}
          alt={`${colony.name} — plotted development in ${colony.area}, ${colony.city}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-premium group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/45 via-transparent to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset backdrop-blur-sm ${statusStyles[colony.statusTone]}`}
        >
          {colony.status}
        </span>

        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-medium text-bg-primary">
          <MapPin className="h-4 w-4" strokeWidth={2} />
          {colony.area}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl text-ink-primary">{colony.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
          {colony.tagline}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-ink-secondary">
          <Maximize className="h-4 w-4 text-accent" strokeWidth={1.8} />
          <span className="nums">{colony.plotSizes}</span>
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-line pt-5">
          <div>
            <p className="text-[0.7rem] uppercase tracking-eyebrow text-ink-secondary">
              {colony.priceNote}
            </p>
            <p className="nums font-serif text-lg text-accent-deep">
              {colony.priceFrom}
            </p>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-accent transition-transform duration-300 group-hover:translate-x-0.5">
            View Details
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>
      </div>
    </Link>
  )
}
