import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Linkedin, ShieldCheck } from 'lucide-react'
import Logo from './ui/Logo'
import { colonies } from '../data/colonies'
import { site, telLink, telLink2, mailLink } from '../data/site'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'All Projects', to: '/projects' },
  { label: 'About Us', to: '/about' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' },
]

const socials = [
  { icon: Instagram, href: site.socials.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.socials.facebook, label: 'Facebook' },
  { icon: Youtube, href: site.socials.youtube, label: 'YouTube' },
  { icon: Linkedin, href: site.socials.linkedin, label: 'LinkedIn' },
].filter((s) => s.href) // only show socials the client actually has

export default function Footer() {
  const year = 2026 // build-time stamp; update per release

  return (
    <footer className="bg-accent-deep text-bg-primary">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bg-primary/70">
              {site.tagline} Developed residential plots across {site.city}, built on clear titles
              and real development on the ground you can walk through before you buy.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg-primary/10 text-bg-primary/80 transition-colors duration-300 hover:bg-accent hover:text-bg-primary"
                >
                  <s.icon className="h-4 w-4" strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base text-bg-primary">Explore</h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-bg-primary/70 transition-colors hover:text-accent-soft">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonies */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base text-bg-primary">Our Colonies</h4>
            <ul className="mt-5 space-y-3">
              {colonies.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/projects/${c.slug}`}
                    className="text-sm text-bg-primary/70 transition-colors hover:text-accent-soft"
                  >
                    {c.name} <span className="text-bg-primary/40">· {c.area}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-base text-bg-primary">Get in Touch</h4>
            <ul className="mt-5 space-y-4 text-sm text-bg-primary/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" strokeWidth={1.7} />
                <span>{site.office.line1}, {site.office.line2}, {site.office.line3}</span>
              </li>
              <li>
                <a href={telLink} className="flex gap-3 transition-colors hover:text-accent-soft">
                  <Phone className="h-4 w-4 shrink-0 text-accent-soft" strokeWidth={1.7} />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={telLink2} className="flex gap-3 transition-colors hover:text-accent-soft">
                  <Phone className="h-4 w-4 shrink-0 text-accent-soft" strokeWidth={1.7} />
                  {site.phone2Display}
                </a>
              </li>
              <li>
                <a href={mailLink} className="flex gap-3 transition-colors hover:text-accent-soft">
                  <Mail className="h-4 w-4 shrink-0 text-accent-soft" strokeWidth={1.7} />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-bg-primary/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-bg-primary/60">
            <ShieldCheck className="h-4 w-4 text-accent-soft" strokeWidth={1.7} />
            {site.reraNumber
              ? `RERA Registered · ${site.reraNumber}`
              : `Trusted local developer in ${site.city} since ${site.foundedYear}`}
          </div>
          <p className="text-xs text-bg-primary/50">
            © {year} {site.legalName}. All rights reserved. · Made with care in {site.city}.
          </p>
        </div>
      </div>
    </footer>
  )
}
