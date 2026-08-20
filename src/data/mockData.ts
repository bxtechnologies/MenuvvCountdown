import { RateCardTemplate, FAQItem, Testimonial } from '../types';

export const DEMO_TEMPLATES: RateCardTemplate[] = [
  {
    id: 'design',
    businessName: 'Studio Apex Creative',
    tagline: 'Brand Identity & Web Design for Scaling Brands',
    categoryName: 'Design & Branding',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    currency: 'USD',
    currencySymbol: '$',
    defaultSelectedId: 'brand-identity',
    services: [
      {
        id: 'brand-identity',
        name: 'Full Brand Identity Suite',
        description: 'Logo suite, primary color palette, typography system, typography rules, and 20-page stylebook.',
        basePrice: 450,
        unit: 'per brand',
        category: 'Branding',
        isPopular: true,
        addons: [
          { id: 'rush-48h', name: '48-Hour Rush Delivery', price: 120 },
          { id: 'social-kit', name: 'Social Media Templates (10 assets)', price: 95 },
          { id: 'vector-files', name: 'Source Files & Vector Licensing', price: 60 }
        ]
      },
      {
        id: 'landing-page',
        name: 'High-Converting Landing Page',
        description: 'Custom Figma UI/UX design + responsive Webflow/Framer build ready to launch.',
        basePrice: 750,
        unit: 'per page',
        category: 'Web Design',
        addons: [
          { id: 'copywriting', name: 'Conversion Sales Copywriting', price: 180 },
          { id: 'seo-setup', name: 'On-Page SEO Optimization', price: 85 }
        ]
      },
      {
        id: 'social-pack',
        name: 'Monthly Social Graphics (12 Posts)',
        description: 'Engaging carousel slides, reels covers, and story graphics branded to your style.',
        basePrice: 320,
        unit: 'per month',
        category: 'Content',
        addons: [
          { id: 'reels-edit', name: 'Includes 4 Short Video Edits', price: 150 }
        ]
      }
    ]
  },
  {
    id: 'photo',
    businessName: 'Lumière Photo & Film',
    tagline: 'Portraits, Commercial & Event Photography',
    categoryName: 'Photography',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    currency: 'USD',
    currencySymbol: '$',
    defaultSelectedId: 'portrait-session',
    services: [
      {
        id: 'portrait-session',
        name: 'Signature Portrait Session',
        description: '60 min studio or outdoor shoot, 2 outfit changes, 15 high-res retouched photos.',
        basePrice: 220,
        unit: 'per session',
        category: 'Portrait',
        isPopular: true,
        addons: [
          { id: 'extra-30m', name: 'Extra 30 Min Shooting Time', price: 65 },
          { id: 'all-raws', name: 'Complete Unedited RAW Gallery', price: 80 },
          { id: 'express-retouch', name: '24-Hour Express Retouching', price: 50 }
        ]
      },
      {
        id: 'event-coverage',
        name: 'Half-Day Event Coverage (4 Hours)',
        description: 'Corporate summits, celebrations, launch parties. 150+ color-graded images delivered in 5 days.',
        basePrice: 580,
        unit: 'per event',
        category: 'Events',
        addons: [
          { id: 'second-shooter', name: 'Second Photographer', price: 200 },
          { id: 'highlight-video', name: '60-sec Highlight Reel', price: 175 }
        ]
      }
    ]
  },
  {
    id: 'detailing',
    businessName: 'Apex Mobile Car Spa',
    tagline: 'Eco-Friendly Mobile Auto Detailing at Your Doorstep',
    categoryName: 'Auto Care',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    currency: 'USD',
    currencySymbol: '$',
    defaultSelectedId: 'deep-clean',
    services: [
      {
        id: 'deep-clean',
        name: 'Full Interior & Exterior Ceramic Wash',
        description: 'Foam hand wash, clay bar, steam interior sanitize, leather conditioning & rim shine.',
        basePrice: 130,
        unit: 'per vehicle',
        category: 'Detailing',
        isPopular: true,
        addons: [
          { id: 'engine-bay', name: 'Engine Bay Steam Degrease', price: 45 },
          { id: 'pet-hair', name: 'Severe Pet Hair Extraction', price: 35 },
          { id: 'ceramic-seal', name: '6-Month Ceramic Sealant Coating', price: 75 }
        ]
      },
      {
        id: 'express-wash',
        name: 'Weekly Maintenance Express Detail',
        description: 'Quick exterior decontamination wash, glass polish, vacuum & tire dressing.',
        basePrice: 65,
        unit: 'per visit',
        category: 'Maintenance',
        addons: [
          { id: 'ozone-odor', name: 'Ozone Odor Eliminator', price: 30 }
        ]
      }
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'How does Menuvv connect with my WhatsApp?',
    answer: 'There is zero setup or complicated API registration. You simply enter your WhatsApp phone number and add your services. When clients select their package on your Menuvv link, Menuvv generates a pre-formatted message with exact services, quantities, selected add-ons, and calculated total, and opens directly into your chat with one tap.'
  },
  {
    question: 'Do my clients need to install an app or create an account?',
    answer: 'Never! Your Menuvv rate card is a lightning-fast web link that loads in under 0.5 seconds on any mobile browser or desktop. Clients just tap, pick what they need, see the total, and hit "Send to WhatsApp".'
  },
  {
    question: 'Can I change my prices or add new services on the fly?',
    answer: 'Yes, instantly! Any change you make inside your Menuvv dashboard updates your live rate card in real time. You never have to re-export and re-send heavy PDF rate cards again.'
  },
  {
    question: 'What currencies and languages are supported?',
    answer: 'Menuvv supports over 35 global currencies (USD, EUR, GBP, AUD, CAD, INR, BRL, AED, SGD, MXN, NGN, etc.) with automatic locale number formatting and custom currency symbols.'
  },
  {
    question: 'How does the $1 Founder Launch Pass work?',
    answer: 'You get complete, unrestricted access to all Menuvv Pro features for your first 7 days for only $1. After the 7-day trial, your subscription continues at our locked-in founder discount rate of just $15/month (normally $49/mo). You can cancel anytime with 1 click in your account settings.'
  },
  {
    question: 'Can I embed Menuvv into my Instagram bio or WhatsApp Business auto-reply?',
    answer: 'Absolutely. Over 80% of our service founders put their short Menuvv link directly in their WhatsApp Business "Away message" or "Greeting message", and in their Instagram / TikTok bio for effortless 24/7 lead conversion.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Marcus Vance',
    role: 'Founder & Creative Lead',
    business: 'Vance Design Co.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    quote: 'I used to spend 45 minutes messaging back-and-forth explaining my logo packages and add-on costs. With Menuvv, clients send me an exact itemized order ready for invoice. My closing rate doubled in the first week.',
    metrics: 'Saved 6+ hours/week',
    stars: 5
  },
  {
    name: 'Elena Rostova',
    role: 'Commercial Photographer',
    business: 'Elena Studio',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    quote: 'No more "can you send me a PDF of your prices?". Clients tap my Menuvv link in WhatsApp, customize their shooting hours & retouches, and message me ready to book. It is the slickest tool I have ever used.',
    metrics: '3.2x Faster Bookings',
    stars: 5
  },
  {
    name: 'Tariq Al-Mansoor',
    role: 'Owner',
    business: 'Precision Mobile Detailing',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    quote: 'Clients always ask for customized extras like ceramic coating or pet hair removal. Menuvv lets them toggle add-ons and see the total immediately. Best $1 investment I made this year.',
    metrics: '+42% Add-on Sales',
    stars: 5
  }
];
