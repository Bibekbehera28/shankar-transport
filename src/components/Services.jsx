import { motion } from 'framer-motion'
import { Home, PackageCheck, Store, Route } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

const iconMap = {
  Home,
  PackageCheck,
  Store,
  Route,
}

const cardAccents = [
  'bg-[#E31E24] text-white',
  'bg-[#0B1F5C] text-[#FFC20E]',
  'bg-[#FFC20E] text-[#0B1F5C]',
  'bg-sky-600 text-white',
]

/**
 * Services section covering Home Shifting, Goods Delivery,
 * Commercial/Shop Transport, and Local & Intercity Loads.
 */
export default function Services() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/80 via-sky-50/40 to-white border-y border-sky-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block bg-red-50 text-[#E31E24] border border-red-200 font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Transport Solutions
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-[#0B1F5C]">
            Services Built for <span className="text-[#E31E24]">Every Load</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Whether you are shifting a home or moving daily commercial inventory, we deliver safely across {siteConfig.serviceArea}.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, index) => {
            const Icon = iconMap[service.icon] || PackageCheck
            const badgeStyle = cardAccents[index % cardAccents.length]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-5 ${badgeStyle}`}
                >
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </div>

                <h3 className="font-display font-extrabold italic text-xl text-[#0B1F5C]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <span className="inline-block text-xs font-bold text-[#0B1F5C] bg-sky-50 px-3 py-1.5 rounded-lg">
                    {service.highlight}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
