import { motion } from 'framer-motion'
import { Phone, MessageCircle, MapPin, Clock, UserCheck, ExternalLink } from 'lucide-react'
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig'

/**
 * Contact section featuring direct proprietor details (G. Shankar),
 * click-to-call, WhatsApp chat, address placeholder, and Google Maps embed.
 */
export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block bg-sky-100 text-[#0B1F5C] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Direct Contact
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-[#0B1F5C]">
            Talk Directly with <span className="text-[#E31E24]">{siteConfig.ownerName}</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Call or message anytime for quick vehicle availability and honest rates across {siteConfig.serviceArea}.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Owner & Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-gradient-to-br from-[#0B1F5C] to-[#132f82] text-white rounded-3xl p-7 sm:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            {/* Poster-like Yellow Diagonal Accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#FFC20E]/15 pointer-events-none"
            />

            <div>
              <div className="inline-flex items-center gap-2 bg-[#FFC20E] text-[#0B1F5C] font-extrabold text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>{siteConfig.ownerTitle}</span>
              </div>

              <h3 className="mt-4 font-display font-black italic text-3xl text-white">
                {siteConfig.ownerName}
              </h3>
              <p className="text-sky-200 text-sm font-medium mt-1">
                {siteConfig.businessName} • 8ft &amp; 10ft Goods Vehicles
              </p>

              {/* Contact Info Items */}
              <div className="mt-7 space-y-5">
                <a
                  href={`tel:${siteConfig.phoneDial}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors group"
                >
                  <span className="w-12 h-12 rounded-xl bg-[#FFC20E] text-[#0B1F5C] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-6 h-6 fill-[#0B1F5C]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-sky-200 font-semibold">
                      Click to Call
                    </span>
                    <span className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4 px-2">
                  <MapPin className="w-5 h-5 text-[#FFC20E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">Service Area &amp; Yard</p>
                    <p className="text-sm text-sky-100/85 mt-0.5">
                      {siteConfig.address.line1}, {siteConfig.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 px-2">
                  <Clock className="w-5 h-5 text-[#FFC20E] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-white">Availability</p>
                    <p className="text-sm text-sky-100/85 mt-0.5">
                      {siteConfig.address.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
              <a
                href={`tel:${siteConfig.phoneDial}`}
                className="inline-flex items-center justify-center gap-2 bg-[#FFC20E] hover:bg-[#eab106] text-[#0B1F5C] font-extrabold py-3.5 px-4 rounded-2xl shadow-md transition-colors"
              >
                <Phone className="w-4 h-4 fill-[#0B1F5C]" aria-hidden="true" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold py-3.5 px-4 rounded-2xl shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-sky-50 border border-sky-100 rounded-3xl overflow-hidden shadow-lg flex flex-col min-h-[340px]"
          >
            <div className="px-5 py-3.5 bg-white border-b border-sky-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F5C]">
                <MapPin className="w-4 h-4 text-[#E31E24]" aria-hidden="true" />
                <span>Service Coverage: {siteConfig.serviceArea}</span>
              </div>
              <a
                href={siteConfig.address.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#E31E24] hover:underline"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Shankar Transport Service Area Map"
              src={siteConfig.address.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[300px] border-0"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
