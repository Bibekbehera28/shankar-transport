import { Phone, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig'

/**
 * Persistent Call & WhatsApp quick actions:
 * 1) Floating Call & WhatsApp circular buttons on tablet/desktop (md+).
 * 2) Floating-style sticky bottom Call / WhatsApp bar on mobile (< md)
 *    so both actions are always one tap away without overlapping page text.
 */
export default function FloatingActions() {
  return (
    <>
      {/* Floating Call & WhatsApp FABs (Desktop & Tablet) */}
      <div
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3"
        aria-label="Quick contact floating buttons"
      >
        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          href={`tel:${siteConfig.phoneDial}`}
          aria-label={`Call ${siteConfig.businessName} on ${siteConfig.phoneDisplay}`}
          className="w-14 h-14 rounded-full bg-[#FFC20E] hover:bg-[#eab106] text-[#0B1F5C] shadow-lg shadow-slate-900/25 border-2 border-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C]"
          title={`Call ${siteConfig.phoneDisplay}`}
        >
          <Phone className="w-6 h-6 fill-[#0B1F5C]" aria-hidden="true" />
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Shankar Transport"
          className="w-14 h-14 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white shadow-lg shadow-slate-900/25 border-2 border-white flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C]"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        </motion.a>
      </div>

      {/* Floating Sticky Bottom Call / WhatsApp Bar on Mobile */}
      <div
        className="md:hidden fixed bottom-2.5 inset-x-3 z-50 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-2 shadow-[0_8px_28px_rgba(11,31,92,0.22)]"
        role="region"
        aria-label="Mobile quick booking bar"
      >
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${siteConfig.phoneDial}`}
            className="inline-flex items-center justify-center gap-2 bg-[#E31E24] active:bg-[#c8191e] text-white font-bold text-sm py-3 rounded-xl shadow-sm"
          >
            <Phone className="w-4 h-4 fill-white" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#16a34a] active:bg-[#15803d] text-white font-bold text-sm py-3 rounded-xl shadow-sm"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  )
}
