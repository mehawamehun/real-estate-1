import { MessageCircle, Phone } from 'lucide-react'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { site, telLink, waLink } from '../../data/site'

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-accent">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.08]" style={{
        backgroundImage: 'radial-gradient(circle at 20% 30%, #fff 0, transparent 40%), radial-gradient(circle at 80% 70%, #fff 0, transparent 40%)',
      }} />
      <div className="shell relative py-20 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl leading-tight text-bg-primary sm:text-4xl lg:text-5xl">
            Ready to own your piece of land?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-bg-primary/85">
            Talk to us today. Book a free site visit, get your questions answered, and see the land
            for yourself — no pressure, no obligation.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={waLink(`Hello ${site.brand}, I'd like to book a site visit.`)}
              variant="deep"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" />
              Talk to Us on WhatsApp
            </Button>
            <Button href={telLink} variant="light" size="lg">
              <Phone className="h-5 w-5" />
              Call {site.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
