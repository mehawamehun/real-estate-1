import { Quote } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { founder } from '../../data/content'
import { site } from '../../data/site'

// People buy land from a person, not a logo.
export default function FounderBlock() {
  return (
    <section className="bg-bg-secondary py-24 lg:py-32">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="overflow-hidden rounded-2xl shadow-card">
                <img
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role} of ${site.brand}`}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-bg-primary px-5 py-2.5 shadow-soft">
                <p className="font-serif text-sm text-ink-primary">{founder.name}</p>
                <p className="text-center text-[0.65rem] uppercase tracking-eyebrow text-accent">{founder.role}</p>
              </div>
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <span className="eyebrow">
              <span className="h-px w-6 bg-accent/50" />
              The Person Behind the Promise
            </span>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-ink-primary sm:text-4xl">
              Building trust, one plot at a time
            </h2>

            <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-ink-secondary">
              {founder.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <blockquote className="mt-8 flex gap-4 rounded-2xl border-l-2 border-accent bg-bg-primary p-6 shadow-soft">
              <Quote className="h-7 w-7 shrink-0 text-accent/50" fill="currentColor" strokeWidth={0} />
              <p className="font-serif text-lg italic leading-relaxed text-ink-primary">
                {founder.signatureQuote}
              </p>
            </blockquote>

            <div className="mt-8">
              <Button to="/about" variant="outline" size="md">Read Our Full Story</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
