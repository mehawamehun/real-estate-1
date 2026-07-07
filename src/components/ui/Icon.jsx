import {
  ShieldCheck,
  Eye,
  HeartHandshake,
  Users,
  MapPinned,
  Footprints,
  FileCheck2,
  KeyRound,
  Scale,
  CalendarCheck,
  HandHeart,
  HelpCircle,
} from 'lucide-react'

// Explicit registry so string icon names in data files resolve to components
// without pulling the whole lucide set into the bundle.
const registry = {
  ShieldCheck,
  Eye,
  HeartHandshake,
  Users,
  MapPinned,
  Footprints,
  FileCheck2,
  KeyRound,
  Scale,
  CalendarCheck,
  HandHeart,
}

export default function Icon({ name, ...props }) {
  const Cmp = registry[name] || HelpCircle
  return <Cmp {...props} />
}
