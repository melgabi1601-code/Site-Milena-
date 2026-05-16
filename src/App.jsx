import React from 'react'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Results from './components/Results'
import Testimonials from './components/Testimonials'
import Plans from './components/Plans'
import CTA from './components/CTA'
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Results />
      <Testimonials />
      <Plans />
      <CTA />
      <WhatsAppButton />
      <Footer />
    </div>
  )
}

export default App