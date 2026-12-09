import Footer from '../components/footer'
import Header from '../components/header'
import {
  BusinessSection,
  ContactSection,
  InsightsSection,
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
        <InsightsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default Home
