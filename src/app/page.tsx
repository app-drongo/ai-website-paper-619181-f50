import Hero from '@/components/sections/home/Hero'
import Logos from '@/components/sections/home/Logos'
import Features from '@/components/sections/home/Features'
import Integrations from '@/components/sections/home/Integrations'
import Metrics from '@/components/sections/home/Metrics'
import Testimonials from '@/components/sections/home/Testimonials'
import Pricing from '@/components/sections/home/Pricing'
import Cta from '@/components/sections/home/Cta'
import Footer from '@/components/sections/home/Footer'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="logos">
        <Logos />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="integrations">
        <Integrations />
      </section>
      <section id="metrics">
        <Metrics />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="cta">
        <Cta />
      </section>
      <section id="footer">
        <Footer />
      </section>
    </>
  )
}