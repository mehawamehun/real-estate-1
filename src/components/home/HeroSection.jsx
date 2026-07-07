import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, ShieldCheck } from 'lucide-react'
import Button from '../ui/Button'
import { site } from '../../data/site'

const HERO_IMG =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2100&q=80'

const ease = [0.22, 1, 0.36, 1]

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Open residential plot land at sunset in Sironj"
          className="h-full w-full animate-kenburns object-cover"
        />
        {/* Warm, light-leaning gradient — not a harsh black overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-primary/80 via-ink-primary/45 to-ink-primary/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-accent-deep/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="shell relative z-10 pt-28 pb-16">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="eyebrow text-accent-soft"
        >
          <span className="h-px w-8 bg-accent-soft/60" />
          {site.city} · {site.region}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.08 }}
          className="mt-6 max-w-3xl font-serif text-display font-medium text-bg-primary"
        >
          Your Land. Your Legacy.
          <span className="block text-accent-soft">Built on Trust.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.18 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-bg-primary/80"
        >
          Developed residential plots across {site.city}, for families who plan for generations —
          not just years. Clear titles, real development on the ground, and land you can walk before you buy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.28 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button to="/projects" variant="primary" size="lg">
            View Our Projects
            <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
          </Button>
          <Button to="/contact" variant="light" size="lg">
            <CalendarClock className="h-4.5 w-4.5" strokeWidth={1.8} />
            Schedule a Site Visit
          </Button>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-bg-primary/75"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-accent-soft" strokeWidth={1.8} />
            Clear, verified titles
          </span>
          <span className="h-4 w-px bg-bg-primary/25" />
          <span className="nums"><strong className="font-semibold text-bg-primary">450+</strong> families settled</span>
          <span className="h-4 w-px bg-bg-primary/25" />
          <span className="nums"><strong className="font-semibold text-bg-primary">8</strong> colonies developed</span>
          <span className="h-4 w-px bg-bg-primary/25" />
          <span className="nums"><strong className="font-semibold text-bg-primary">12+</strong> years in Sironj</span>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-bg-primary/40 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-bg-primary/80"
          />
        </div>
      </div>
    </section>
  )
}
