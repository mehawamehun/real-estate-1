import { Link } from 'react-router-dom'
import { site } from '../../data/site'

// Wordmark + monogram. `tone` switches between light/dark surfaces.
export default function Logo({ tone = 'dark', className = '' }) {
  const isLight = tone === 'light' // light text, for use over dark hero
  const markBg = isLight ? 'bg-bg-primary/12 ring-1 ring-bg-primary/25' : 'bg-accent-deep'
  const markStroke = isLight ? '#FAF9F6' : '#C7A56B'
  const textColor = isLight ? 'text-bg-primary' : 'text-ink-primary'
  const subColor = isLight ? 'text-bg-primary/60' : 'text-ink-secondary'

  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label={`${site.brand} home`}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${markBg}`}>
        <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M16 46V27l16-11 16 11v19H35V35H29v11z" fill={markStroke} />
          <path d="M14 27 32 14l18 13" stroke={markStroke} strokeWidth="3" strokeLinejoin="round" fill="none" opacity="0.55" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg font-semibold tracking-tight ${textColor}`}>
          {site.brand}
        </span>
        <span className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-eyebrow ${subColor}`}>
          Plotted Developments
        </span>
      </span>
    </Link>
  )
}
