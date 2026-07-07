import Button from '../components/ui/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({ title: 'Page not found — Tirupati Real Estate' })

  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-accent-deep px-6 text-center">
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: 'radial-gradient(circle at 30% 20%, #fff 0, transparent 45%), radial-gradient(circle at 70% 80%, #fff 0, transparent 45%)',
      }} />
      <div className="relative">
        <p className="nums font-serif text-7xl text-accent-soft sm:text-8xl">404</p>
        <h1 className="mt-4 font-serif text-3xl text-bg-primary sm:text-4xl">This plot doesn’t exist</h1>
        <p className="mx-auto mt-4 max-w-md text-bg-primary/70">
          The page you’re looking for may have moved. Let’s get you back to solid ground.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/" variant="light" size="lg">Back to Home</Button>
          <Button to="/projects" variant="outline" size="lg" className="border-bg-primary/30 text-bg-primary hover:bg-bg-primary/10">
            Browse Projects
          </Button>
        </div>
      </div>
    </section>
  )
}
