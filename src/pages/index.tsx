import BlogSection, { BlogCard } from '../components/blog-section'
import FaqSection, { FaqQuestion } from '../components/faq-section'
import Footer from '../components/footer'
import Header from '../components/header'
import HeroSection from '../components/hero-section'
import ImpactSection, { ImpactCounter, IndiaMapRegion } from '../components/impact-section'
import { BusinessSection, ContactSection, WhyChooseUsSection } from '../components/sections'
import ServicesSection from '../components/services-section'
import TestimonialsSection, { TestimonialCard } from '../components/testimonials-section'
import { articles, faq, impactMetrics, testimonials } from '../data/community'
import { indiaMapViewBox, indiaRegions } from '../data/india-regions'

const testimonialCards = testimonials.map((item) => <TestimonialCard item={item} key={item.name} />)

const faqCategories = Object.entries(faq).map(([name, entries]) => ({ name, entries }))
const regionOptions = indiaRegions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <BusinessSection />
        <TestimonialsSection cards={testimonialCards} />
        <BlogSection
          articles={articles}
          renderCards={(onToggle, repeated, expandedId) => articles.map((article) => (
            <BlogCard article={article} expanded={expandedId === article.id} key={article.id} onToggle={onToggle} repeated={repeated} />
          ))}
        />
        <FaqSection
          categories={faqCategories}
          renderQuestions={(entries) => entries.map((entry) => <FaqQuestion entry={entry} key={entry[0]} />)}
        />
        <ImpactSection
          regions={indiaRegions}
          regionOptions={regionOptions}
          renderMetricGroups={(progress) => impactMetrics.map((group) => (
            <dl className="divide-y divide-[#bae6fd]" key={group[0].label}>
              {group.map((metric) => <ImpactCounter key={metric.label} metric={metric} progress={progress} />)}
            </dl>
          ))}
          renderRegions={(selectedId, onSelect) => indiaRegions.map((region) => (
            <IndiaMapRegion key={region.id} onSelect={onSelect} region={region} selected={region.id === selectedId} />
          ))}
          viewBox={indiaMapViewBox}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default Home
