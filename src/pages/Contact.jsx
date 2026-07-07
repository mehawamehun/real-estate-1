import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import EnquiryForm from '../components/forms/EnquiryForm'
import MapEmbed from '../components/LazyMap'
import { usePageMeta } from '../hooks/usePageMeta'
import { site, telLink, telLink2, mailLink, waLink } from '../data/site'

const HERO = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=2100&q=80'

export default function Contact() {
  usePageMeta({
    title: `Contact ${site.brand} — Book a Site Visit in ${site.city}`,
    description: `Talk to ${site.brand} about plots in ${site.city}. Call, WhatsApp or visit our ${site.office.line2} office to book a free site visit.`,
  })

  const contactCards = [
    { icon: Phone, label: 'Call Us', value: site.phoneDisplay, href: telLink },
    { icon: Phone, label: 'Call Us', value: site.phone2Display, href: telLink2 },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat instantly', href: waLink(`Hello ${site.brand}, I'd like to enquire about your plots.`) },
    { icon: Mail, label: 'Email', value: site.email, href: mailLink },
  ]

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Let’s find your family’s land"
        subtitle="Have a question, want pricing, or ready to book a free site visit? We’re one message away."
        image={HERO}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      {/* Quick contact cards */}
      <section className="border-b border-line bg-bg-secondary py-12">
        <div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-bg-primary p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-soft"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-deep text-accent-soft transition-colors group-hover:bg-accent group-hover:text-bg-primary">
                  <c.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[0.7rem] uppercase tracking-eyebrow text-ink-secondary">{c.label}</p>
                  <p className="mt-0.5 break-all text-sm font-medium text-ink-primary">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + office */}
      <section className="bg-bg-primary py-20 lg:py-28">
        <div className="shell grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Send an Enquiry"
              title="Tell us what you’re looking for"
              subtitle="Fill this in and our team will reach out with availability, pricing and a site-visit slot."
              className="mb-8"
            />
            <EnquiryForm />
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Visit Us" title="Our office" className="mb-8" />

            <div className="space-y-5 rounded-2xl border border-line bg-bg-secondary/40 p-7">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.7} />
                <div>
                  <p className="font-medium text-ink-primary">{site.legalName}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                    {site.office.line1}<br />{site.office.line2}<br />{site.office.line3}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 border-t border-line pt-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.7} />
                <div>
                  <p className="font-medium text-ink-primary">Office Hours</p>
                  <p className="mt-1 text-sm text-ink-secondary">{site.office.hours}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
                <a href={telLink} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-deep px-5 py-3 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-forest">
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a href={waLink(`Hello ${site.brand}, I'd like to book a site visit.`)} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-accent/50">
                  <MessageCircle className="h-4 w-4 text-accent" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-6">
              <MapEmbed
                office={{ coords: site.office.coords, name: `${site.brand} Office`, address: `${site.office.line1}, ${site.office.line2}` }}
                center={site.office.coords}
                zoom={14}
                className="h-[300px] shadow-soft"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
