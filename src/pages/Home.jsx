import HeroSection from '../components/home/HeroSection'
import StatsStrip from '../components/home/StatsStrip'
import FeaturedColonies from '../components/home/FeaturedColonies'
import WhyChooseUs from '../components/home/WhyChooseUs'
import FeaturedDeepDive from '../components/home/FeaturedDeepDive'
import MapSection from '../components/home/MapSection'
import ProcessTimeline from '../components/home/ProcessTimeline'
import Testimonials from '../components/home/Testimonials'
import FounderBlock from '../components/home/FounderBlock'
import CTABanner from '../components/home/CTABanner'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../data/site'

export default function Home() {
  usePageMeta({
    title: `${site.brand} — Premium Plotted Developments in ${site.city}`,
    description: `${site.brand} develops premium, RERA-registered plotted colonies across ${site.city}. Clear titles, developed infrastructure, and land you can build a legacy on.`,
  })

  return (
    <>
      <HeroSection />
      <StatsStrip />
      <FeaturedColonies />
      <WhyChooseUs />
      <FeaturedDeepDive />
      <MapSection />
      <ProcessTimeline />
      <Testimonials />
      <FounderBlock />
      <CTABanner />
    </>
  )
}
