import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { whyChooseUs } from '../../data/content'

// Written from the buyer's point of view — answers their real fear
// ("can I trust this person with my life savings"), not company bragging.
export default function WhyChooseUs() {
  return (
    <section className="bg-bg-secondary py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Why Families Trust Us"
          title="Why families choose us over any other developer"
          subtitle="Buying land is one of the biggest decisions of your life. Here’s why hundreds of families trusted us with theirs."
          className="mb-16"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group flex h-full gap-5 rounded-2xl border border-line bg-bg-primary p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-accent/30 hover:shadow-card">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent-deep text-accent-soft transition-colors duration-500 group-hover:bg-accent group-hover:text-bg-primary">
                  <Icon name={item.icon} className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-ink-primary">{item.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-secondary">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
