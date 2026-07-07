import Reveal from './Reveal'

// Consistent eyebrow + serif title + supporting line used across sections.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  light = false,
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto items-center' : 'items-start'
  const maxW = align === 'center' ? 'max-w-2xl' : 'max-w-xl'

  return (
    <Reveal className={`flex flex-col ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow mb-4 ${light ? 'text-accent-soft' : 'text-accent'}`}>
          <span className={`h-px w-6 ${light ? 'bg-accent-soft/60' : 'bg-accent/50'}`} />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight ${
          light ? 'text-bg-primary' : 'text-ink-primary'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${maxW} ${
            light ? 'text-bg-primary/70' : 'text-ink-secondary'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
