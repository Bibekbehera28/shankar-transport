import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Vehicles from './components/Vehicles'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import HowItWorks from './components/HowItWorks'
import BookingForm from './components/BookingForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

/**
 * Main single-page application for Shankar Transport.
 * MotionConfig reducedMotion="user" ensures all Framer Motion animations
 * respect the user's OS prefers-reduced-motion preference.
 */
export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [selectionTimestamp, setSelectionTimestamp] = useState(0)

  const handleBookVehicle = (vehicle) => {
    setSelectedVehicle(vehicle)
    setSelectionTimestamp(Date.now())
    const bookingEl = document.getElementById('booking')
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] bg-[#0B1F5C] text-[#FFC20E] font-bold px-4 py-2 rounded-lg shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <Vehicles onBookVehicle={handleBookVehicle} />
          <Services />
          <WhyChooseUs />
          <HowItWorks />
          <BookingForm
            selectedVehicle={selectedVehicle}
            selectionTimestamp={selectionTimestamp}
          />
          <Contact />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  )
}
