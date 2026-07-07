import { Suspense, lazy } from 'react'

// Leaflet is heavy (~150 kB) and only needed on map-bearing pages, so we
// defer it behind a dynamic import with a matching skeleton fallback.
const MapEmbed = lazy(() => import('./MapEmbed'))

export default function LazyMap(props) {
  return (
    <Suspense
      fallback={
        <div
          className={`flex animate-pulse items-center justify-center rounded-2xl border border-line bg-bg-secondary text-sm text-ink-secondary ${props.className || 'h-[460px]'}`}
        >
          Loading map…
        </div>
      }
    >
      <MapEmbed {...props} />
    </Suspense>
  )
}
