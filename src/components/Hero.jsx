import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Phone, MessageCircle, ArrowDown, MapPin, ShieldCheck, Clock } from 'lucide-react'
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig'

/**
 * Poster-inspired Hero section featuring sky-blue gradients, speed-lines,
 * parallax clouds, an animated driving truck on an asphalt road, and primary CTAs.
 */
export default function Hero() {
  const heroRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const cloudsY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 70])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 35])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative pt-24 sm:pt-28 pb-0 overflow-hidden bg-gradient-to-b from-[#bae6fd] via-[#e0f2fe] to-white"
    >
      {/* Parallax Sky Clouds */}
      <motion.div
        style={{ y: cloudsY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 z-0 overflow-hidden"
      >
        <div className="animate-cloud-drift flex justify-between max-w-7xl mx-auto px-4 opacity-80">
          <svg className="w-40 sm:w-56 text-white drop-shadow-sm" viewBox="0 0 220 90" fill="currentColor">
            <path d="M40 75h140c18 0 32-12 32-27 0-14-11-25-26-27-5-13-18-21-34-21-15 0-28 8-34 20-5-2-10-3-16-3-16 0-30 10-34 24-16 1-28 11-28 24 0 6 4 10 0 10z" />
          </svg>
          <svg className="w-32 sm:w-48 text-white/90 mt-8" viewBox="0 0 220 90" fill="currentColor">
            <path d="M40 75h140c18 0 32-12 32-27 0-14-11-25-26-27-5-13-18-21-34-21-15 0-28 8-34 20-5-2-10-3-16-3-16 0-30 10-34 24-16 1-28 11-28 24 0 6 4 10 0 10z" />
          </svg>
          <svg className="hidden md:block w-52 text-white/85" viewBox="0 0 220 90" fill="currentColor">
            <path d="M40 75h140c18 0 32-12 32-27 0-14-11-25-26-27-5-13-18-21-34-21-15 0-28 8-34 20-5-2-10-3-16-3-16 0-30 10-34 24-16 1-28 11-28 24 0 6 4 10 0 10z" />
          </svg>
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pb-16"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Top Trust Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/90 backdrop-blur-sm border border-sky-200 shadow-sm px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#0B1F5C] mb-5"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{siteConfig.serviceArea}</span>
            <span className="text-slate-300">•</span>
            <span>Proprietor: {siteConfig.ownerName}</span>
          </motion.div>

          {/* Poster-Style Arc + Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative"
          >
            {/* Red Speed Arc Motif matching the poster */}
            <svg
              aria-hidden="true"
              className="w-64 sm:w-96 h-7 mx-auto -mb-2 text-[#E31E24]"
              viewBox="0 0 400 32"
              fill="none"
            >
              <path
                d="M12 28 C110 2, 290 2, 388 28"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>

            <h1 className="font-display font-black italic tracking-tight leading-[1.02] text-4xl sm:text-6xl lg:text-7xl drop-shadow-[0_4px_0_rgba(255,255,255,0.95)]">
              <span className="text-[#E31E24]">Shankar</span>{' '}
              <span className="text-[#0B1F5C]">Transport</span>
            </h1>

            {/* Poster Speed-Lines flanking tagline */}
            <div className="mt-3 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="hidden sm:flex flex-col gap-1 w-16 items-end">
                <span className="h-1 w-14 bg-[#E31E24] rounded-full" />
                <span className="h-1 w-10 bg-[#0B1F5C] rounded-full" />
              </span>
              <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#0B1F5C]">
                {siteConfig.tagline}
              </p>
              <span aria-hidden="true" className="hidden sm:flex flex-col gap-1 w-16 items-start">
                <span className="h-1 w-14 bg-[#E31E24] rounded-full" />
                <span className="h-1 w-10 bg-[#0B1F5C] rounded-full" />
              </span>
            </div>
          </motion.div>

          {/* Sub-headline Banner (Yellow Pill with Navy Border like Poster) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-5 inline-block bg-[#FFC20E] border-2 border-[#0B1F5C] rounded-2xl sm:rounded-full px-5 sm:px-8 py-2.5 shadow-[0_6px_0_#0B1F5C]"
          >
            <p className="font-display font-extrabold text-sm sm:text-lg md:text-xl text-[#0B1F5C] tracking-wide">
              {siteConfig.heroSubheadline}
            </p>
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={`tel:${siteConfig.phoneDial}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#E31E24] hover:bg-[#c8191e] text-white font-bold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-red-600/25 animate-cta-pulse transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] focus-visible:ring-offset-2"
              aria-label={`Call Now at ${siteConfig.phoneDisplay}`}
            >
              <Phone className="w-5 h-5 fill-white" aria-hidden="true" />
              <span>Call Now • {siteConfig.phoneDisplay}</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] focus-visible:ring-offset-2"
              aria-label="Chat on WhatsApp with Shankar Transport"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-sky-50 text-[#0B1F5C] border-2 border-[#0B1F5C] font-bold text-base sm:text-lg px-7 py-3.5 rounded-2xl shadow-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C]"
            >
              <span>Get Instant Quote</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </motion.div>

          {/* Quick Trust Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-sm font-medium text-slate-700"
          >
            <div className="flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl py-2.5 px-3 border border-sky-100 shadow-sm">
              <Clock className="w-4 h-4 text-[#E31E24] shrink-0" aria-hidden="true" />
              <span>On-Time Pickup Guaranteed</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl py-2.5 px-3 border border-sky-100 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#0B1F5C] shrink-0" aria-hidden="true" />
              <span>Direct Owner Dealing</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl py-2.5 px-3 border border-sky-100 shadow-sm">
              <MapPin className="w-4 h-4 text-[#16a34a] shrink-0" aria-hidden="true" />
              <span>Local &amp; Intercity Trips</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Animated Road with Moving Truck (Poster Road Theme) */}
      <div className="relative w-full h-24 sm:h-28 overflow-hidden select-none" aria-hidden="true">
        {/* Distant Green Tree-line Silhouette */}
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent to-emerald-600/20" />
        {/* Guardrail */}
        <div className="absolute inset-x-0 top-5 h-2 bg-slate-300 border-y border-slate-400" />

        {/* Asphalt Road Surface */}
        <div className="absolute inset-x-0 top-7 bottom-0 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 border-t-4 border-[#FFC20E]">
          {/* Moving White Road Dashes */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[200%] flex gap-16 animate-road-dash">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="block w-14 h-1.5 bg-white/85 rounded-full shrink-0" />
            ))}
          </div>
        </div>

        {/* Driving Goods Truck SVG */}
        <div className="absolute bottom-3 left-0 w-full pointer-events-none">
          <div className="animate-truck-drive w-36 sm:w-44">
            <svg viewBox="0 0 180 76" fill="none" className="w-full h-auto drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)]">
              {/* Speed lines behind truck */}
              <line x1="0" y1="22" x2="22" y2="22" stroke="#FFC20E" strokeWidth="3" strokeLinecap="round" />
              <line x1="6" y1="32" x2="24" y2="32" stroke="#E31E24" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="2" y1="42" x2="20" y2="42" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              {/* Cargo Box */}
              <rect x="28" y="10" width="84" height="40" rx="5" fill="#E31E24" stroke="#ffffff" strokeWidth="2" />
              <text x="70" y="34" textAnchor="middle" fill="#FFC20E" fontSize="11" fontWeight="900" fontStyle="italic" fontFamily="sans-serif">
                SHANKAR
              </text>
              {/* Cabin */}
              <path d="M114 20h28c6 0 11 4 14 10l6 12v8h-48V20z" fill="#ffffff" stroke="#0B1F5C" strokeWidth="2" />
              <path d="M120 24h19c4 0 7 3 9 7l3 6h-31V24z" fill="#0B1F5C" />
              {/* Headlight */}
              <rect x="157" y="40" width="5" height="5" rx="1.5" fill="#FFC20E" />
              {/* Chassis */}
              <rect x="28" y="49" width="132" height="5" rx="2" fill="#0B1F5C" />
              {/* Wheels */}
              <circle cx="52" cy="58" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
              <circle cx="52" cy="58" r="3.5" fill="#FFC20E" />
              <circle cx="138" cy="58" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="3" />
              <circle cx="138" cy="58" r="3.5" fill="#FFC20E" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
