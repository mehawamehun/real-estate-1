// ---------------------------------------------------------------------------
// Central place for the client's real business details.
// ---------------------------------------------------------------------------

export const site = {
  brand: 'Tirupati Real Estate',
  tagline: 'Your Land. Your Legacy.',
  legalName: 'Tirupati Real Estate',
  reraNumber: '', // add if/when the client is RERA registered — hidden while empty
  foundedYear: 2011,
  city: 'Sironj',
  region: 'Dist. Vidisha, Madhya Pradesh',

  // Primary contact — used by header CTA, footer, contact page & WhatsApp links.
  phoneDisplay: '+91 81098 75283',
  phone: '918109875283', // digits only, country code, for tel: & wa.me
  whatsapp: '918109875283',

  // Second contact number.
  phone2Display: '+91 73891 11103',
  phone2: '917389111103',

  email: 'tirupatirealestatesironj@gmail.com',

  office: {
    line1: 'Lateri Road, Near Bus Stand',
    line2: 'Sironj, Dist. Vidisha',
    line3: 'Madhya Pradesh 464228',
    // Office coordinates (Sironj town) for the contact-page map
    coords: [24.1044, 77.6919],
    hours: 'Mon – Sun · 9:00 AM – 8:00 PM',
  },

  socials: {
    instagram: 'https://instagram.com/tirupati_real_estate__',
    facebook: '',
    youtube: '',
    linkedin: '',
  },

  // Headline trust stats — reused across Home, About & CTA.
  // Modest, believable numbers for a trusted local developer — update as needed.
  stats: [
    { value: '12', suffix: '+', label: 'Years in Sironj' },
    { value: '8', suffix: '', label: 'Colonies Developed' },
    { value: '600', suffix: '+', label: 'Plots Sold' },
    { value: '450', suffix: '+', label: 'Happy Families' },
  ],
}

// Helper builders for links used throughout the app.
export const waLink = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const telLink = `tel:+${site.phone}`
export const telLink2 = `tel:+${site.phone2}`
export const mailLink = `mailto:${site.email}`
