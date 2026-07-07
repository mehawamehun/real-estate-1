import { Link } from 'react-router-dom'

// Shared button. Renders as <Link> (to), <a> (href) or <button>.
// Variants map to the earthy-premium palette.
const variants = {
  primary:
    'bg-accent text-bg-primary hover:bg-accent-soft shadow-soft hover:shadow-card',
  deep:
    'bg-accent-deep text-bg-primary hover:bg-accent-forest shadow-soft hover:shadow-card',
  outline:
    'border border-ink-primary/25 text-ink-primary hover:border-ink-primary/60 hover:bg-ink-primary/[0.03]',
  ghost:
    'text-ink-primary hover:bg-ink-primary/[0.05]',
  light:
    'bg-bg-primary/95 text-ink-primary hover:bg-bg-primary shadow-soft',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-all duration-300 ease-premium focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:opacity-50 disabled:pointer-events-none'
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
