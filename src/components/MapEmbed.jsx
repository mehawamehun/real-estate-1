import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'
import L from 'leaflet'

// Custom teardrop pin so we don't rely on Leaflet's bundler-broken default icon.
const makePin = (accent = '#8B6B3D') =>
  L.divIcon({
    className: 'pin',
    html: `
      <svg width="34" height="46" viewBox="0 0 34 46" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 0C7.6 0 0 7.5 0 16.8 0 29 17 46 17 46s17-17 17-29.2C34 7.5 26.4 0 17 0z" fill="${accent}"/>
        <circle cx="17" cy="16.5" r="6" fill="#FAF9F6"/>
      </svg>`,
    iconSize: [34, 46],
    iconAnchor: [17, 46],
    popupAnchor: [0, -40],
  })

const pin = makePin()
const officePin = makePin('#2E3B2F')

/**
 * Reusable map.
 *  - points: [{ coords:[lat,lng], name, area, slug?, priceFrom? }]
 *  - office: single office marker (no link)
 */
export default function MapEmbed({
  points = [],
  office = null,
  center,
  zoom = 12,
  className = 'h-[460px]',
}) {
  const fallbackCenter =
    center ||
    (points.length
      ? points[0].coords
      : office
      ? office.coords
      : [22.7196, 75.8577])

  return (
    <div className={`overflow-hidden rounded-2xl border border-line ${className}`}>
      <MapContainer
        center={fallbackCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {points.map((p) => (
          <Marker key={p.slug || p.name} position={p.coords} icon={pin}>
            <Popup>
              <div className="min-w-[180px]">
                <p className="font-serif text-base text-ink-primary">{p.name}</p>
                <p className="mt-0.5 text-xs text-ink-secondary">{p.area}</p>
                {p.priceFrom && (
                  <p className="nums mt-2 text-sm font-semibold text-accent-deep">
                    {p.priceFrom} <span className="font-normal text-ink-secondary">onwards</span>
                  </p>
                )}
                {p.slug && (
                  <Link
                    to={`/projects/${p.slug}`}
                    className="mt-2 inline-block text-sm font-semibold text-accent hover:underline"
                  >
                    View colony →
                  </Link>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

        {office && (
          <Marker position={office.coords} icon={officePin}>
            <Popup>
              <div className="min-w-[160px]">
                <p className="font-serif text-base text-ink-primary">{office.name}</p>
                <p className="mt-0.5 text-xs text-ink-secondary">{office.address}</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  )
}
