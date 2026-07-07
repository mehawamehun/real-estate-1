import { MessageCircle } from 'lucide-react'
import { site, waLink } from '../data/site'

// Persistent WhatsApp button — the highest-converting channel for the client.
export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink(`Hello ${site.brand}, I'd like to enquire about your plots.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-4 text-white shadow-lift transition-all duration-300 ease-premium hover:pr-5"
    >
      <span className="flex h-8 w-8 items-center justify-center">
        <MessageCircle className="h-6 w-6 fill-white text-[#25D366]" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  )
}
