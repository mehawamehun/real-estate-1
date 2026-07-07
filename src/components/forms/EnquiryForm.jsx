import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send, CheckCircle2, MessageCircle } from 'lucide-react'
import { colonies } from '../../data/colonies'
import { site, waLink } from '../../data/site'

// Enquiry form. With no backend wired yet, submitting composes a WhatsApp
// message (best channel for Indian real estate) and shows a success state.
// Point `onSubmitOverride` at Formspree/EmailJS later to also capture leads.
export default function EnquiryForm({ colonyName = '', compact = false }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { interest: colonyName || '' },
  })
  const [sent, setSent] = useState(false)

  const onSubmit = (data) => {
    const msg =
      `Hello ${site.brand}, I'd like to enquire about a plot.\n\n` +
      `Name: ${data.name}\n` +
      `Phone: ${data.phone}\n` +
      (data.email ? `Email: ${data.email}\n` : '') +
      (data.interest ? `Interested in: ${data.interest}\n` : '') +
      (data.message ? `Message: ${data.message}` : '')
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
    reset({ interest: colonyName || '' })
  }

  const field =
    'w-full rounded-xl border border-line bg-bg-primary px-4 py-3 text-sm text-ink-primary placeholder:text-ink-secondary/60 transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'
  const label = 'mb-1.5 block text-xs font-semibold uppercase tracking-eyebrow text-ink-secondary'
  const errCls = 'mt-1 text-xs text-red-600/80'

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-bg-primary p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-deep/10 text-accent-deep">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
        </span>
        <h3 className="mt-4 font-serif text-xl text-ink-primary">Thank you — we’re on it</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-secondary">
          Your enquiry has been prepared on WhatsApp. If it didn’t open, tap the button below and
          our team will respond shortly.
        </p>
        <a
          href={waLink(`Hello ${site.brand}, I'd like to enquire about a plot.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent-deep px-6 py-3 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-forest"
        >
          <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
        </a>
        <button
          onClick={() => setSent(false)}
          className="mt-3 text-xs font-medium text-ink-secondary underline underline-offset-4 hover:text-ink-primary"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-line bg-bg-primary p-6 shadow-soft sm:p-8"
      noValidate
    >
      <div className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label className={label} htmlFor="name">Full Name</label>
          <input
            id="name"
            className={field}
            placeholder="Your name"
            {...register('name', { required: 'Please enter your name' })}
          />
          {errors.name && <p className={errCls}>{errors.name.message}</p>}
        </div>

        <div>
          <label className={label} htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            className={field}
            placeholder="10-digit mobile"
            {...register('phone', {
              required: 'Please enter your phone number',
              pattern: {
                value: /^[+]?[\d\s-]{10,14}$/,
                message: 'Enter a valid phone number',
              },
            })}
          />
          {errors.phone && <p className={errCls}>{errors.phone.message}</p>}
        </div>

        <div>
          <label className={label} htmlFor="email">Email <span className="normal-case text-ink-secondary/60">(optional)</span></label>
          <input
            id="email"
            type="email"
            className={field}
            placeholder="you@email.com"
            {...register('email', {
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className={errCls}>{errors.email.message}</p>}
        </div>

        <div>
          <label className={label} htmlFor="interest">Interested Colony</label>
          <select id="interest" className={field} {...register('interest')}>
            <option value="">Any / Not sure yet</option>
            {colonies.map((c) => (
              <option key={c.slug} value={c.name}>{c.name} — {c.area}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className={label} htmlFor="message">Message <span className="normal-case text-ink-secondary/60">(optional)</span></label>
        <textarea
          id="message"
          rows={compact ? 3 : 4}
          className={field}
          placeholder="Tell us your budget, preferred plot size or best time to call…"
          {...register('message')}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-bg-primary shadow-soft transition-all duration-300 ease-premium hover:bg-accent-soft hover:shadow-card disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" strokeWidth={2} />
        Send Enquiry
      </button>
      <p className="mt-3 text-xs text-ink-secondary">
        By submitting, you agree to be contacted about your enquiry. We never share your details.
      </p>
    </form>
  )
}
