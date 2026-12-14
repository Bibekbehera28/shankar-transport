import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Ruler, Weight, ArrowRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

/**
 * Individual vehicle card with subtle 3D mouse-tilt / hover-lift micro-interaction.
 */
function VehicleCard({ vehicle, index, onBookVehicle }) {
  const shouldReduceMotion = useReducedMotion()
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: -(y * 7),
      rotateY: x * 7,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.12 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
      style={{ transformPerspective: 1000 }}
      className="group bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl hover:shadow-[#0B1F5C]/12 transition-shadow flex flex-col overflow-hidden"
    >
      {/* Vehicle Image Container */}
      <div className="relative h-56 sm:h-60 bg-gradient-to-b from-sky-100 to-slate-100 overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.alt}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badge */}
        <span className="absolute top-3.5 left-3.5 z-10 bg-[#0B1F5C] text-[#FFC20E] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md border border-white/20">
          {vehicle.badgeText}
        </span>
        {/* Sizes Pill */}
        <div className="absolute bottom-3 right-3 flex gap-1.5">
          {vehicle.sizes.map((size) => (
            <span
              key={size}
              className="bg-[#FFC20E] text-[#0B1F5C] font-extrabold text-xs px-2.5 py-1 rounded-lg shadow border border-[#0B1F5C]/20"
            >
              {size}
            </span>
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-extrabold italic text-2xl text-[#0B1F5C]">
              {vehicle.name}
            </h3>
            <p className="text-sm font-semibold text-[#E31E24]">{vehicle.subtitle}</p>
          </div>
        </div>

        {/* Specs Row */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-700 bg-sky-50/80 border border-sky-100 rounded-2xl p-3">
          <div className="flex items-center gap-1.5">
            <Ruler className="w-4 h-4 text-[#0B1F5C] shrink-0" aria-hidden="true" />
            <span>{vehicle.sizeLabel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Weight className="w-4 h-4 text-[#E31E24] shrink-0" aria-hidden="true" />
            <span>{vehicle.capacity}</span>
          </div>
        </div>

        {/* Best For Use Cases */}
        <div className="mt-5 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Best For
          </p>
          <ul className="space-y-2">
            {vehicle.bestFor.map((useCase) => (
              <li key={useCase} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pre-fill Booking CTA */}
        <motion.button
          type="button"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          onClick={() => onBookVehicle(vehicle)}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#0B1F5C] hover:bg-[#E31E24] text-white font-bold text-sm sm:text-base py-3.5 px-5 rounded-2xl shadow-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC20E]"
        >
          <span>Book This Vehicle</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.article>
  )
}

/**
 * Vehicles section showcasing the 3 mini-trucks from the Shankar Transport fleet.
 */
export default function Vehicles({ onBookVehicle }) {
  return (
    <section id="vehicles" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block bg-sky-100 text-[#0B1F5C] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Our Fleet • 8ft &amp; 10ft Vehicles
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-[#0B1F5C]">
            Choose the Right <span className="text-[#E31E24]">Goods Vehicle</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Well-maintained Tata Ace, Ashok Leyland, and Mahindra Veero mini trucks ready for immediate dispatch.
          </p>
        </motion.div>

        {/* 3 Vehicle Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {siteConfig.vehicles.map((vehicle, index) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              onBookVehicle={onBookVehicle}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
