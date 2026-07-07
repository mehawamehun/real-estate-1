import { Quote, Star } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { testimonials } from '../../data/content'

export default function Testimonials() {
  return (
    <section className="bg-bg-primary py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="In Their Words"
          title="Families who already found their land"
          subtitle="The best proof isn’t what we say — it’s the people already living on the plots we developed."
          className="mb-16"
        />

        <div className="grid gap-7 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-bg-secondary/50 p-8">
                <Quote className="h-8 w-8 text-accent/40" fill="currentColor" strokeWidth={0} />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 text-accent" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-primary/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink-primary">{t.name}</p>
                    <p className="text-xs text-ink-secondary">{t.detail}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
