import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

// Compact hero for inner pages. Dark image + overlay so the transparent
// navbar stays legible at the top of every route.
export default function PageHero({ eyebrow, title, subtitle, image, breadcrumbs = [], align = 'left' }) {
  const alignCls = align === 'center' ? 'items-center text-center mx-auto' : 'items-start'

  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden pt-24">
      <div className="absolute inset-0">
        <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/85 via-ink-primary/55 to-ink-primary/35" />
      </div>

      <div className="shell relative z-10 pb-14 pt-16">
        <div className={`flex max-w-2xl flex-col ${alignCls}`}>
          {breadcrumbs.length > 0 && (
            <motion.nav
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-5 flex items-center gap-1.5 text-sm text-bg-primary/70"
              aria-label="Breadcrumb"
            >
              {breadcrumbs.map((b, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {b.to ? (
                    <Link to={b.to} className="transition-colors hover:text-accent-soft">{b.label}</Link>
                  ) : (
                    <span className="text-bg-primary">{b.label}</span>
                  )}
                  {i < breadcrumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-bg-primary/40" />}
                </span>
              ))}
            </motion.nav>
          )}

          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.05 }}
              className="eyebrow mb-4 text-accent-soft"
            >
              <span className="h-px w-6 bg-accent-soft/60" />
              {eyebrow}
            </motion.span>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="font-serif text-hero font-medium text-bg-primary"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.18 }}
              className="mt-5 text-lg leading-relaxed text-bg-primary/80"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  )
}
