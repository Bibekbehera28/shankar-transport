import { motion } from 'framer-motion'
import { PhoneCall, Calculator, Truck } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

const iconMap = {
  PhoneCall,
  Calculator,
  Truck,
}

/**
 * 3-step How It Works process with a connecting route timeline.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block bg-amber-100 text-[#0B1F5C] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Simple 3-Step Booking
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-[#0B1F5C]">
            How It <span className="text-[#E31E24]">Works</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Book your mini truck in minutes with zero paperwork or middleman delays.
          </p>
        </motion.div>

        <div className="mt-14 relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting Road Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-1 border-t-4 border-dashed border-sky-300 z-0"
          />

          {siteConfig.howItWorks.map((item, idx) => {
            const Icon = iconMap[item.icon] || Truck
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.14 }}
                className="relative z-10 flex flex-col items-center text-center bg-sky-50/70 border border-sky-100 rounded-3xl p-7 shadow-sm"
              >
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#0B1F5C] text-[#FFC20E] flex items-center justify-center shadow-lg">
                    <Icon className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full bg-[#E31E24] text-white font-display font-black text-xs flex items-center justify-center border-2 border-white shadow">
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display font-extrabold italic text-xl text-[#0B1F5C]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-xs">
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
