import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Clock,
  BadgeIndianRupee,
  ShieldCheck,
  Truck,
  UserCheck,
} from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

const iconMap = {
  Clock,
  BadgeIndianRupee,
  ShieldCheck,
  Truck,
  UserCheck,
}

/**
 * Animated number counter triggered when visible in viewport.
 */
function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const shouldReduceMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (shouldReduceMotion) {
      setDisplayValue(value)
      return
    }

    const duration = 1200
    const startTime = performance.now()
    let frameId

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(eased * value))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [inView, value, shouldReduceMotion])

  return (
    <span ref={ref} className="font-display font-black italic text-3xl sm:text-4xl text-[#FFC20E]">
      {displayValue.toLocaleString('en-IN')}
      <span className="text-xl sm:text-2xl font-extrabold text-white/95">{suffix}</span>
    </span>
  )
}

/**
 * Why Choose Us section with trust pillars and animated business counters.
 */
export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-16 sm:py-24 bg-[#0B1F5C] text-white relative overflow-hidden"
    >
      {/* Subtle Background Speed Stripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E31E24]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block bg-[#FFC20E] text-[#0B1F5C] font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Why Shankar Transport
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-white">
            Trusted by Families &amp;{' '}
            <span className="text-[#FFC20E]">Businesses</span>
          </h2>
          <p className="mt-3 text-sky-100/90 text-base sm:text-lg">
            Direct owner accountability, clean mini trucks, and transparent pricing on every single trip.
          </p>
        </motion.div>

        {/* Animated Counters Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {siteConfig.stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-5 sm:p-6 text-center"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-sky-100 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 5 Differentiator Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.whyChooseUs.map((item, idx) => {
            const Icon = iconMap[item.icon] || ShieldCheck
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`bg-white/5 hover:bg-white/10 border border-white/15 rounded-3xl p-6 transition-colors ${
                  idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#E31E24] text-white flex items-center justify-center shadow-md mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold italic text-xl text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-sky-100/85 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
