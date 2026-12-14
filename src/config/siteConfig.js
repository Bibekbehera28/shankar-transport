/**
 * Central configuration file for Shankar Transport.
 * Edit business details, phone number, vehicles, stats, address, or WhatsApp templates here.
 */

export const siteConfig = {
  businessName: 'Shankar Transport',
  ownerName: 'G. Shankar',
  ownerTitle: 'Proprietor',
  phoneDisplay: '8885533703',
  phoneDial: '+918885533703',
  whatsappNumber: '918885533703', // Country code + 10-digit number without '+'
  tagline: 'Reliable Goods Transport, Delivered On Time',
  heroSubheadline: 'Tata Ace • Ashok Leyland • Mahindra Veero | 8ft & 10ft Vehicles',
  serviceArea: 'Hyderabad & nearby areas',

  // Placeholder address & Google Maps embed (easy to replace with exact yard/office address)
  address: {
    line1: 'Transport Nagar / Auto Nagar Road',
    line2: 'Hyderabad & nearby areas, Telangana',
    hours: 'Open 24/7 • Direct Owner Booking',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Hyderabad,+Telangana&output=embed',
    googleMapsLink: 'https://maps.google.com/?q=Hyderabad,+Telangana',
  },

  // Default WhatsApp quick-contact message
  defaultWhatsappMessage:
    'Hello G. Shankar, I would like to book a goods transport vehicle from Shankar Transport. Please share availability and rates.',

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Vehicles', href: '#vehicles' },
    { label: 'Services', href: '#services' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ],

  vehicles: [
    {
      id: 'tata-ace',
      name: 'Tata Ace',
      subtitle: 'Compact City Mover',
      image: '/images/vehicles/tata-ace.jpg',
      alt: 'White Tata Ace mini truck for goods transport and local shifting',
      sizes: ['8ft'],
      sizeLabel: '8ft Body Available',
      capacity: 'Up to 750 – 1,000 kg',
      accentColor: '#0B1F5C',
      badgeText: 'Best for Narrow Lanes',
      bestFor: [
        '1BHK / Hostel & PG shifting',
        'Grocery, dairy & kirana supplies',
        'E-commerce & parcel deliveries',
        'Appliances & furniture pickup',
      ],
    },
    {
      id: 'ashok-leyland',
      name: 'Ashok Leyland',
      subtitle: 'Heavy-Duty Mini Truck',
      image: '/images/vehicles/ashok-leyland.jpg',
      alt: 'White Ashok Leyland goods vehicle with high side deck for commercial transport',
      sizes: ['8ft', '10ft'],
      sizeLabel: '8ft & 10ft Available',
      capacity: 'Up to 1,500 – 2,000 kg',
      accentColor: '#E31E24',
      badgeText: 'Most Popular Choice',
      bestFor: [
        '2BHK–3BHK home & office shifting',
        'Hardware, tiles & construction material',
        'Wholesale mandi & industrial goods',
        'Intercity & highway cargo loads',
      ],
    },
    {
      id: 'mahindra-veero',
      name: 'Mahindra Veero',
      subtitle: 'High-Payload Express Carrier',
      image: '/images/vehicles/mahindra-veero.jpg',
      alt: 'Red Mahindra Veero goods carrier truck for shop goods and commercial loads',
      sizes: ['8ft', '10ft'],
      sizeLabel: '8ft & 10ft Available',
      capacity: 'Up to 1,550 – 1,850 kg',
      accentColor: '#FFC20E',
      badgeText: 'Extra Deck Space',
      bestFor: [
        'Retail shop & showroom stock',
        'Electronics, cartons & FMCG loads',
        'Event & catering equipment',
        'Fast point-to-point commercial trips',
      ],
    },
  ],

  vehicleSizes: ['8ft', '10ft'],

  services: [
    {
      id: 'home-shifting',
      title: 'Home Shifting',
      description:
        'Safe, punctual transport for household furniture, appliances, and packed cartons across city neighborhoods.',
      icon: 'Home',
      highlight: 'Careful Loading & Unloading Support',
    },
    {
      id: 'goods-delivery',
      title: 'Goods Delivery',
      description:
        'Fast door-to-door delivery for parcels, electronics, hardware, and urgent bulk consignments.',
      icon: 'PackageCheck',
      highlight: 'Same-Day Express Dispatch',
    },
    {
      id: 'commercial-transport',
      title: 'Commercial & Shop Transport',
      description:
        'Regular and on-demand logistics for retail stores, wholesalers, godowns, and distributors.',
      icon: 'Store',
      highlight: '8ft & 10ft High-Deck Options',
    },
    {
      id: 'local-intercity',
      title: 'Local & Intercity Loads',
      description:
        'Flexible point-to-point trips within Hyderabad & nearby areas as well as outstation deliveries.',
      icon: 'Route',
      highlight: 'Transparent Distance Pricing',
    },
  ],

  whyChooseUs: [
    {
      id: 'on-time',
      title: 'On-Time Delivery',
      description: 'Punctual vehicle arrival and reliable schedule commitment for every trip.',
      icon: 'Clock',
    },
    {
      id: 'affordable',
      title: 'Affordable Rates',
      description: 'Honest, competitive pricing with zero hidden charges or middleman commissions.',
      icon: 'BadgeIndianRupee',
    },
    {
      id: 'safe-handling',
      title: 'Safe Handling',
      description: 'Clean cargo decks, protective tarpaulin covers, and careful driving for fragile goods.',
      icon: 'ShieldCheck',
    },
    {
      id: 'multiple-vehicles',
      title: 'Multiple Vehicle Options',
      description: 'Choose between 8ft and 10ft Tata Ace, Ashok Leyland, and Mahindra Veero trucks.',
      icon: 'Truck',
    },
    {
      id: 'direct-owner',
      title: 'Direct Contact with Owner',
      description: 'Speak directly with G. Shankar (8885533703) for instant confirmation and accountability.',
      icon: 'UserCheck',
    },
  ],

  // Editable counter metrics
  stats: [
    { id: 'trips', label: 'Trips Completed', value: 2500, suffix: '+' },
    { id: 'customers', label: 'Happy Customers', value: 1400, suffix: '+' },
    { id: 'vehicles', label: 'Vehicle Options', value: 3, suffix: ' Fleet Types' },
    { id: 'ontime', label: 'On-Time Rate', value: 99, suffix: '%' },
  ],

  howItWorks: [
    {
      step: '01',
      title: 'Call or WhatsApp',
      description:
        'Reach G. Shankar directly on 8885533703 or submit your pickup and drop details online in 30 seconds.',
      icon: 'PhoneCall',
    },
    {
      step: '02',
      title: 'Get Instant Quote',
      description:
        'Receive a clear, upfront fare based on your load size (8ft or 10ft), vehicle choice, and route.',
      icon: 'Calculator',
    },
    {
      step: '03',
      title: 'Vehicle Arrives & Delivers',
      description:
        'Your mini truck reaches the pickup point on time and delivers your goods safely to the destination.',
      icon: 'Truck',
    },
  ],
}

/**
 * Helper to build a pre-filled WhatsApp URL.
 */
export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || siteConfig.defaultWhatsappMessage)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
}
