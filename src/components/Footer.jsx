import { Phone, MessageCircle, Truck, MapPin } from 'lucide-react'
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig'

/**
 * Brand footer with quick navigation, fleet summary, and copyright.
 * Includes extra bottom padding on mobile to clear the sticky Call/WhatsApp bar.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0B1F5C] text-white border-t-4 border-[#FFC20E] pb-24 md:pb-8 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-[#E31E24] text-white flex items-center justify-center shadow">
                <Truck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-black italic text-xl text-white leading-none">
                  <span className="text-[#FFC20E]">Shankar</span> Transport
                </p>
                <p className="text-xs text-sky-200 mt-1">
                  {siteConfig.ownerTitle}: {siteConfig.ownerName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-sky-100/85 max-w-xs leading-relaxed">
              {siteConfig.tagline}. 8ft &amp; 10ft Tata Ace, Ashok Leyland, and Mahindra Veero goods vehicles available for local and intercity trips.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFC20E] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sky-100 hover:text-[#FFC20E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-sky-100 hover:text-[#FFC20E] transition-colors"
                >
                  Book a Vehicle
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFC20E] mb-4">
              Book Now
            </h3>
            <div className="space-y-3 text-sm text-sky-100">
              <a
                href={`tel:${siteConfig.phoneDial}`}
                className="flex items-center gap-2.5 hover:text-[#FFC20E] transition-colors font-semibold"
              >
                <Phone className="w-4 h-4 text-[#FFC20E]" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FFC20E] transition-colors font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp: {siteConfig.phoneDisplay}</span>
              </a>
              <p className="flex items-start gap-2.5 text-sky-200/90">
                <MapPin className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200/80">
          <p>
            © {year} {siteConfig.businessName}. Proprietor: {siteConfig.ownerName}. All rights reserved.
          </p>
          <p>Mini Truck Transport • 8ft &amp; 10ft Goods Vehicles</p>
        </div>
      </div>
    </footer>
  )
}
