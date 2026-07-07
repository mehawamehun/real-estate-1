# Ateliya Estates — Real Estate Website

A premium, trust-first website for a plotted-development real estate business, built to the
[blueprint](./real-estate-website-blueprint.md) in this folder.

**Stack:** React 18 + Vite · Tailwind CSS · React Router · Framer Motion · Leaflet (OpenStreetMap) ·
React Hook Form · Lucide icons · Fraunces + Inter (Google Fonts).

---

## Quick start

```bash
npm install      # install dependencies
npm run dev      # start dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

Requires Node 18+.

---

## What's built

| Page | Route | Notes |
|---|---|---|
| Home | `/` | Hero, stats, featured colonies, why-choose-us, flagship deep-dive, map, process, testimonials, founder, CTA |
| Projects | `/projects` | All colonies with status filters |
| Colony detail | `/projects/:colonySlug` | **Generated from data** — one component renders every colony |
| About | `/about` | Story, mission, values, founder block |
| Locations | `/locations` | Full interactive map + colony directory |
| Contact | `/contact` | Enquiry form + office info + map, WhatsApp-first |
| 404 | `*` | Fallback |

Every page has its own SEO `<title>`/description via the `usePageMeta` hook, a sticky
transparent→solid navbar, a floating WhatsApp button, and scroll-reveal animations.

---

## Project structure

```
src/
├─ data/            ← EDIT THESE to make the site the client's own
│  ├─ site.js         brand, phone, email, office, RERA no., trust stats
│  ├─ colonies.js     the colony catalogue (drives Projects + detail pages)
│  └─ content.js      testimonials, why-choose-us, process, founder, values
├─ components/
│  ├─ ui/             Button, SectionHeading, Reveal, Logo, PageHero, Icon
│  ├─ home/           all homepage sections
│  ├─ colony/         ColonyCard, AmenityIcon, PricingTable
│  ├─ forms/          EnquiryForm
│  ├─ Navbar, Footer, Layout, MapEmbed, LazyMap, ScrollToTop, FloatingWhatsApp
├─ hooks/            usePageMeta
├─ pages/            one file per route
├─ App.jsx           routes (pages are lazy-loaded)
└─ main.jsx          entry
```

---

## Customizing for the client (do this before launch)

Everything client-specific lives in **`src/data/`** — no need to touch components.

1. **`site.js`** — replace brand name, tagline, **real phone/WhatsApp number**, email, office
   address + coordinates, RERA number, and the four headline trust stats.
2. **`colonies.js`** — replace the sample colonies with real ones. Each object drives its own
   detail page automatically (name, slug, area, `coords` for the map, plot sizes, pricing table,
   amenities, highlights, connectivity, gallery). **Swap the Unsplash image URLs for the client's
   real drone/site photography** — this is the single biggest quality lever in real estate.
3. **`content.js`** — replace testimonials with genuine ones, adjust the founder story/photo, and
   tweak the "why choose us" pillars to reflect the client's actual edge.

### Wire up the enquiry form
`EnquiryForm` currently composes a prefilled **WhatsApp** message on submit (the best-converting
channel for Indian real estate) and shows a success state. To also capture leads by email, plug a
[Formspree](https://formspree.io) / [EmailJS](https://emailjs.com) endpoint into the `onSubmit`
handler in `src/components/forms/EnquiryForm.jsx`.

### Design tokens
The earthy-premium palette, fonts, and shadows live in `tailwind.config.js` (`theme.extend`).
Change the brand colours there and they propagate everywhere.

---

## Deployment

`npm run build` outputs a static `dist/` — host it anywhere (Netlify, Vercel, Cloudflare Pages,
S3, or the client's own server).

**Important — SPA routing:** this is a single-page app using client-side routing, so the host must
rewrite all unknown paths to `index.html`, otherwise deep links like `/projects/ateliya-greens`
will 404 on refresh.

- **Netlify:** add a `public/_redirects` file containing `/*  /index.html  200`
- **Vercel:** add a rewrite `{ "source": "/(.*)", "destination": "/index.html" }`
- **Apache/Nginx:** enable history-fallback to `index.html`

---

## Notes & next steps

- **Images** are Unsplash placeholders — replace with real photography before going live.
- **Brochure download** and social links are placeholders (`#`) — point them at real assets.
- Consider adding `sitemap.xml` + `robots.txt` and per-colony Open Graph images for stronger
  organic ranking on "plots in [area]" searches (see blueprint §10).
- The build is code-split: Leaflet and each inner page load on demand to keep the first paint fast.
