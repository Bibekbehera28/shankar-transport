import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, Truck } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

/**
 * Sticky navigation bar that transitions to a frosted-glass header on scroll.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMobileOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-[0_4px_24px_rgba(11,31,92,0.1)] border-b border-sky-100 py-2.5'
          : 'bg-white/60 backdrop-blur-sm py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] rounded-lg px-0.5 min-w-0"
          aria-label="Shankar Transport Home"
        >
          <span className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-[#0B1F5C] text-[#FFC20E] shadow-md group-hover:scale-105 transition-transform">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#E31E24] border-2 border-white" />
          </span>
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-display font-black italic text-[15px] sm:text-xl tracking-tight text-[#E31E24] whitespace-nowrap">
              Shankar{' '}
              <span className="text-[#0B1F5C]">Transport</span>
            </span>
            <span className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-600 mt-0.5 whitespace-nowrap">
              8ft &amp; 10ft Vehicles
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#0B1F5C] hover:text-[#E31E24] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#E31E24] hover:after:w-full after:transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] rounded whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Call CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${siteConfig.phoneDial}`}
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#FFC20E] hover:bg-[#eab106] active:scale-95 text-[#0B1F5C] font-bold text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2.5 rounded-full shadow-md hover:shadow-lg transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] focus-visible:ring-offset-2"
            aria-label={`Call ${siteConfig.businessName} at ${siteConfig.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#0B1F5C] shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-50 text-[#0B1F5C] hover:bg-sky-100 border border-sky-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-sky-100 shadow-lg"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-xl text-base font-semibold text-[#0B1F5C] hover:bg-sky-50 hover:text-[#E31E24] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={handleLinkClick}
                className="mt-2 px-4 py-2.5 rounded-xl text-center font-bold text-white bg-[#0B1F5C] hover:bg-[#132f82] transition-colors"
              >
                Book a Vehicle Online
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
