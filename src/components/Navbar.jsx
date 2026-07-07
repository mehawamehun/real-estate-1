import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './ui/Logo'
import Button from './ui/Button'
import { site, telLink, waLink } from '../data/site'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Locations', to: '/locations' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Solid bar after a little scroll; transparent over the hero at the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change.
  useEffect(() => setOpen(false), [location.pathname])

  const solid = scrolled || open
  const tone = solid ? 'dark' : 'light'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium ${
        solid
          ? 'border-b border-line bg-bg-primary/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="shell flex h-[72px] items-center justify-between">
        <Logo tone={tone} />

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'is-active' : ''} ${
                  solid ? 'text-ink-primary hover:text-accent' : 'text-bg-primary/90 hover:text-bg-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={telLink}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              solid ? 'text-ink-secondary hover:text-ink-primary' : 'text-bg-primary/80 hover:text-bg-primary'
            }`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.8} />
            {site.phoneDisplay}
          </a>
          <Button
            href={waLink(`Hello ${site.brand}, I'd like to enquire about your plots.`)}
            variant={solid ? 'primary' : 'light'}
            size="sm"
          >
            Enquire Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden ${
            solid ? 'text-ink-primary hover:bg-ink-primary/5' : 'text-bg-primary hover:bg-bg-primary/10'
          }`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        className={`overflow-hidden border-t border-line bg-bg-primary transition-[max-height,opacity] duration-500 ease-premium lg:hidden ${
          open ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="shell flex flex-col gap-1 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                  isActive ? 'bg-bg-secondary text-accent' : 'text-ink-primary hover:bg-bg-secondary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
            <Button href={telLink} variant="outline" size="md">
              <Phone className="h-4 w-4" /> {site.phoneDisplay}
            </Button>
            <Button
              href={waLink(`Hello ${site.brand}, I'd like to enquire about your plots.`)}
              variant="primary"
              size="md"
            >
              Enquire on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
