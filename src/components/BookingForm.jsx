import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Calendar,
  MapPin,
  Truck,
  Phone,
  User,
} from 'lucide-react'
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig'

const getTodayISO = () => new Date().toISOString().split('T')[0]

/**
 * Interactive Booking & Quote form that validates user inputs,
 * shows a confirmation animation, and opens WhatsApp pre-filled to G. Shankar.
 */
export default function BookingForm({ selectedVehicle, selectionTimestamp }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupLocation: '',
    dropLocation: '',
    vehicleType: siteConfig.vehicles[0].name,
    size: '8ft',
    date: getTodayISO(),
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submittedUrl, setSubmittedUrl] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [highlightBanner, setHighlightBanner] = useState(false)

  // Sync vehicle selection when user clicks "Book This Vehicle"
  useEffect(() => {
    if (!selectedVehicle) return
    setFormData((prev) => ({
      ...prev,
      vehicleType: selectedVehicle.name,
      size: selectedVehicle.sizes.includes(prev.size)
        ? prev.size
        : selectedVehicle.sizes[0],
    }))
    setIsSubmitted(false)
    setHighlightBanner(true)
    const timer = setTimeout(() => setHighlightBanner(false), 3000)
    return () => clearTimeout(timer)
  }, [selectedVehicle, selectionTimestamp])

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    const digits = formData.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.'
    }
    if (!formData.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Pickup location is required.'
    }
    if (!formData.dropLocation.trim()) {
      nextErrors.dropLocation = 'Drop location is required.'
    }
    if (!formData.date) {
      nextErrors.date = 'Please select a transport date.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const whatsappText = [
      `Hello ${siteConfig.ownerName}, I need a transport quote from ${siteConfig.businessName}:`,
      ``,
      `• *Name:* ${formData.name.trim()}`,
      `• *Phone:* ${formData.phone.trim()}`,
      `• *Pickup:* ${formData.pickupLocation.trim()}`,
      `• *Drop:* ${formData.dropLocation.trim()}`,
      `• *Vehicle:* ${formData.vehicleType} (${formData.size})`,
      `• *Date:* ${formData.date}`,
      formData.message.trim() ? `• *Goods / Notes:* ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    const url = buildWhatsAppUrl(whatsappText)
    setSubmittedUrl(url)
    setIsSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const activeVehicleObj = siteConfig.vehicles.find(
    (v) => v.name === formData.vehicleType
  )

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-gradient-to-b from-sky-50 via-white to-sky-50/70 border-t border-sky-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10"
        >
          <span className="inline-block bg-[#FFC20E] text-[#0B1F5C] font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Fast Online Booking
          </span>
          <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-5xl text-[#0B1F5C]">
            Book a Vehicle / <span className="text-[#E31E24]">Get a Quote</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
            Fill in your trip details below and send directly to {siteConfig.ownerName} on WhatsApp ({siteConfig.phoneDisplay}) for instant fare confirmation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className={`bg-white rounded-3xl shadow-xl border-2 transition-colors p-6 sm:p-10 ${
            highlightBanner ? 'border-[#FFC20E] ring-4 ring-[#FFC20E]/25' : 'border-sky-100'
          }`}
        >
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle2 className="w-11 h-11" aria-hidden="true" />
                </motion.div>

                <h3 className="font-display font-black italic text-2xl sm:text-3xl text-[#0B1F5C]">
                  Quote Request Ready!
                </h3>
                <p className="mt-2 text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  WhatsApp has been opened with your booking details for{' '}
                  <strong className="text-[#0B1F5C]">
                    {formData.vehicleType} ({formData.size})
                  </strong>
                  . Just tap Send in WhatsApp to confirm with {siteConfig.ownerName}.
                </p>

                <div className="mt-6 bg-sky-50 border border-sky-100 rounded-2xl p-4 text-left max-w-md mx-auto text-sm space-y-1.5 text-slate-700">
                  <p>
                    <span className="font-bold text-[#0B1F5C]">Route:</span>{' '}
                    {formData.pickupLocation} → {formData.dropLocation}
                  </p>
                  <p>
                    <span className="font-bold text-[#0B1F5C]">Date:</span> {formData.date}
                  </p>
                  <p>
                    <span className="font-bold text-[#0B1F5C]">Vehicle:</span>{' '}
                    {formData.vehicleType} • {formData.size}
                  </p>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-6 py-3.5 rounded-2xl shadow-md transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Open WhatsApp Again</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-[#0B1F5C] font-bold px-6 py-3.5 rounded-2xl transition-colors cursor-pointer"
                  >
                    Edit / New Booking
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                {highlightBanner && (
                  <div className="bg-amber-50 border border-[#FFC20E] text-[#0B1F5C] text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#E31E24] shrink-0" aria-hidden="true" />
                    <span>
                      Selected <strong>{formData.vehicleType}</strong> — complete your pickup &amp; drop details below!
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <div className="relative">
                      <User
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#0B1F5C] focus:ring-sky-200'
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#E31E24] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g. 9876543210"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#0B1F5C] focus:ring-sky-200'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#E31E24] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Pickup Location */}
                  <div>
                    <label
                      htmlFor="booking-pickup"
                      className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                    >
                      Pickup Location *
                    </label>
                    <div className="relative">
                      <MapPin
                        className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-pickup"
                        type="text"
                        value={formData.pickupLocation}
                        onChange={(e) => handleChange('pickupLocation', e.target.value)}
                        placeholder="Area / Street / Landmark"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.pickupLocation
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#0B1F5C] focus:ring-sky-200'
                        }`}
                      />
                    </div>
                    {errors.pickupLocation && (
                      <p className="mt-1 text-xs text-[#E31E24] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.pickupLocation}
                      </p>
                    )}
                  </div>

                  {/* Drop Location */}
                  <div>
                    <label
                      htmlFor="booking-drop"
                      className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                    >
                      Drop Location *
                    </label>
                    <div className="relative">
                      <MapPin
                        className="w-4 h-4 text-[#E31E24] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-drop"
                        type="text"
                        value={formData.dropLocation}
                        onChange={(e) => handleChange('dropLocation', e.target.value)}
                        placeholder="Destination Area / City"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.dropLocation
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-[#0B1F5C] focus:ring-sky-200'
                        }`}
                      />
                    </div>
                    {errors.dropLocation && (
                      <p className="mt-1 text-xs text-[#E31E24] flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.dropLocation}
                      </p>
                    )}
                  </div>

                  {/* Vehicle Type Dropdown */}
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                    >
                      Vehicle Type
                    </label>
                    <select
                      id="booking-vehicle"
                      value={formData.vehicleType}
                      onChange={(e) => {
                        const nextName = e.target.value
                        const matched = siteConfig.vehicles.find((v) => v.name === nextName)
                        setFormData((prev) => ({
                          ...prev,
                          vehicleType: nextName,
                          size:
                            matched && !matched.sizes.includes(prev.size)
                              ? matched.sizes[0]
                              : prev.size,
                        }))
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-medium bg-slate-50/60 focus:bg-white focus:border-[#0B1F5C] focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
                    >
                      {siteConfig.vehicles.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name} ({v.sizes.join(' / ')})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Vehicle Size & Date */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block text-sm font-bold text-[#0B1F5C] mb-1.5">
                        Vehicle Size
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {siteConfig.vehicleSizes.map((sz) => {
                          const supported = activeVehicleObj
                            ? activeVehicleObj.sizes.includes(sz)
                            : true
                          const active = formData.size === sz
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleChange('size', sz)}
                              className={`py-3 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#0B1F5C] text-[#FFC20E] border-[#0B1F5C] shadow-sm'
                                  : supported
                                  ? 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0B1F5C]'
                                  : 'bg-slate-50 text-slate-400 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {sz}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                      >
                        Pickup Date *
                      </label>
                      <div className="relative">
                        <Calendar
                          className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:block"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-date"
                          type="date"
                          min={getTodayISO()}
                          value={formData.date}
                          onChange={(e) => handleChange('date', e.target.value)}
                          className={`w-full sm:pl-9 pr-3 py-3 rounded-xl border text-sm bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                            errors.date
                              ? 'border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#0B1F5C] focus:ring-sky-200'
                          }`}
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1 text-xs text-[#E31E24] font-medium">
                          {errors.date}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message / Goods Details */}
                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-sm font-bold text-[#0B1F5C] mb-1.5"
                  >
                    Goods Details / Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="e.g. 1BHK household items, 2nd floor pickup, approx weight or timing..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-slate-50/60 focus:bg-white focus:border-[#0B1F5C] focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-3 bg-[#E31E24] hover:bg-[#c8191e] text-white font-bold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-lg shadow-red-600/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F5C] focus-visible:ring-offset-2"
                >
                  <Send className="w-5 h-5" aria-hidden="true" />
                  <span>Get Quote on WhatsApp</span>
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
