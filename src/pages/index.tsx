import { FaqSection, ImpactSection, InsightsSection, TestimonialsSection } from '../components/community-sections'
import Footer from '../components/footer'
import Header from '../components/header'
import {
  BusinessSection,
  ContactSection,
  WhyChooseUsSection,
} from '../components/sections'
import HeroSection from '../components/hero-section'
import ServicesSection from '../components/services-section'

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <BusinessSection />
        <TestimonialsSection />
        <InsightsSection />
        <FaqSection />
        <ImpactSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default Home
