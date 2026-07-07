import {
  Route,
  Droplets,
  Zap,
  Fence,
  ShieldCheck,
  Trees,
  Lightbulb,
  Waves,
  Landmark,
  Building2,
  Baby,
  GraduationCap,
  HeartPulse,
  Dot,
} from 'lucide-react'
import { AMENITIES } from '../../data/colonies'

// Amenity key → Lucide icon.
const ICONS = {
  roads: Route,
  water: Droplets,
  electricity: Zap,
  boundary: Fence,
  security: ShieldCheck,
  park: Trees,
  streetlights: Lightbulb,
  drainage: Waves,
  temple: Landmark,
  clubhouse: Building2,
  playground: Baby,
  school: GraduationCap,
  hospital: HeartPulse,
}

export default function AmenityIcon({ amenityKey, className = '' }) {
  const Icon = ICONS[amenityKey] || Dot
  const label = AMENITIES[amenityKey] || amenityKey

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-line bg-bg-primary px-4 py-3.5 transition-colors duration-300 hover:border-accent/40 ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-deep/8 text-accent-deep">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <span className="text-sm font-medium text-ink-primary">{label}</span>
    </div>
  )
}
