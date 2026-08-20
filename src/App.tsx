import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Shield,
  Zap, 
  Flame, 
  CreditCard,
  X,
  Star,
  ChevronDown,
  Smartphone,
  Layers,
  Check,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Users,
  Calculator,
  Share2,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Analytics } from '@vercel/analytics/react';
import { MenuvvLogo } from './components/MenuvvLogo';
import { MenuvvWord } from './components/MenuvvWord';
import { GoTallStyleDevice } from './components/GoTallStyleDevice';
import { FlipCountdown } from './components/FlipCountdown';
import { EarlyBirdCard } from './components/EarlyBirdCard';
import { EverythingYouNeed } from './components/EverythingYouNeed';
import { SeeMenuvvInAction } from './components/SeeMenuvvInAction';
import { HowItWorks } from './components/HowItWorks';
import { SocialMediaSection } from './components/SocialMediaSection';
import { SupportSection } from './components/SupportSection';
import { LaunchOfferBanner } from './components/LaunchOfferBanner';
import { RecurringOfferModal } from './components/RecurringOfferModal';
import { FloatingSupportButton } from './components/FloatingSupportButton';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { CheckoutModal } from './components/CheckoutModal';
import { getWhopCheckoutUrl } from './lib/leads';

// Smooth spring animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'checkout'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/checkout' || path.startsWith('/checkout') || hash === '#checkout') {
        return 'checkout';
      }
    }
    return 'home';
  });

  const [isRecurringModalOpen, setIsRecurringModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Synchronize route with browser history (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname.toLowerCase();
        const hash = window.location.hash.toLowerCase();
        if (path === '/checkout' || path.startsWith('/checkout') || hash === '#checkout') {
          setIsCheckoutOpen(true);
        } else {
          setIsCheckoutOpen(false);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleStartCheckout = (_source: string = 'VIP $1 Access') => {
    setIsCheckoutOpen(true);
  };

  const handleBackToHome = () => {
    setCurrentRoute('home');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // 2-minute recurring popup timer (120,000ms) - only on home page
  useEffect(() => {
    if (currentRoute === 'checkout' || isRecurringModalOpen || isCheckoutOpen) return;

    const timer = setTimeout(() => {
      setIsRecurringModalOpen(true);
    }, 120000);

    return () => clearTimeout(timer);
  }, [currentRoute, isRecurringModalOpen, isCheckoutOpen]);

  

  

  const faqs = [
    {
      icon: MessageSquare,
      q: (
        <span>How does <MenuvvWord /> work with my WhatsApp?</span>
      ),
      a: (
        <span>
          You create your rate card in seconds with your services, deliverables, and add-on pricing. You get a sleek, personal link to place in your Instagram bio, TikTok, or send directly to client inquiries. When clients open your link, they select what they want, calculate live totals, and tap &ldquo;Send to WhatsApp&rdquo;—delivering a crystal-clear, itemized brief ready for you to confirm and invoice.
        </span>
      )
    },
    {
      icon: Users,
      q: 'Do my clients need to install an app or create an account?',
      a: (
        <span>
          No, not at all. <MenuvvWord /> opens instantly in any mobile or desktop web browser with zero app downloads, zero logins, and zero friction for your clients. It works immediately across iOS, Android, and desktop.
        </span>
      )
    },
    {
      icon: Calculator,
      q: 'Can I customize prices, services, and multi-currency options?',
      a: 'Yes. You can add unlimited packages, custom add-ons, turnaround times, and deposit requirements. You can also switch between international currencies ($ USD, € EUR, £ GBP, ₹ INR, AED, AUD, CAD, and more) at any time with live conversion formatting.'
    },
    {
      icon: Share2,
      q: (
        <span>How do I share my <MenuvvWord /> rate card with clients?</span>
      ),
      a: (
        <span>
          Every <MenuvvWord /> rate card comes with a fast, memorable link (e.g., menu<span className="text-[#38B34A]">vv</span>.com/yourbrand) plus an instant QR code. You can paste it into your Instagram/TikTok bio, WhatsApp profile, auto-responders, or DM it directly whenever a lead asks &ldquo;What are your rates?&rdquo;.
        </span>
      )
    },
    {
      icon: Clock,
      q: 'What is included with the $1 Founder Trial?',
      a: (
        <span>
          You get full unlimited access to <MenuvvWord /> Pro for 7 days for just $1.00. Create unlimited rate cards, accept unlimited WhatsApp quote orders, and enjoy priority support. After 7 days, your account seamlessly continues at the locked-in founder discount of $15/month (regularly $49/mo).
        </span>
      )
    },
    {
      icon: Shield,
      q: 'Can I cancel my subscription at any time?',
      a: 'Yes, anytime with one click directly from your dashboard settings. There are no long-term contracts, hidden fees, or cancellation penalties.'
    }
  ];

  return (
    <div className="min-h-screen w-full bg-[#07090E] text-slate-100 relative overflow-x-hidden selection:bg-[#38B34A]/30 selection:text-emerald-200 font-sans">
      
      {/* GoTall-style Ambient Glowing Mesh Background with brand green #38B34A */}
      <div className="fixed inset-0 bg-deep-mesh pointer-events-none -z-20" />

      {/* 1. TOP CENTERED NAVIGATION */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#07090E]/85 border-b border-slate-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-center">
          <MenuvvLogo size="md" textColor="text-white" showStatusDot={false} />
        </div>
      </header>

      {/* 2. HERO SECTION (Fully Centered, Highly Responsive, Fluid Motion) */}
      <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden text-center">
        
        {/* Glowing Aurora Lights */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[90vw] max-w-[720px] h-[340px] bg-gradient-to-b from-[#38B34A]/20 via-[#38B34A]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-aura" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center">
          
          {/* Main Headline (Clean, Classic, Animated) */}
          <motion.h1 
            custom={0}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-display leading-[1.12] sm:leading-[1.08] max-w-3xl"
          >
            Turn WhatsApp Chats Into <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38B34A] via-emerald-300 to-[#38B34A]">
              Clear, Confident Orders.
            </span>
          </motion.h1>

          {/* Subheadline (High-craft typography: Plus Jakarta Sans display pairing, crisp optical tracking & line-height) */}
          <motion.p 
            custom={1}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-4 sm:mt-5 text-sm sm:text-base md:text-[17.5px] text-slate-200/95 max-w-2xl leading-[1.65] text-center font-display font-medium tracking-[-0.022em] px-4"
          >
            <MenuvvWord /> helps you turn your services and prices into a <span className="text-[#4ade80] font-semibold tracking-[-0.015em]">simple rate card</span> that clients can open, understand, and send back to you on WhatsApp.
          </motion.p>

          {/* Split-Flap Classic 3D Flip Countdown & Big Launching in.. Header */}
          <motion.div 
            custom={2}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="w-full flex justify-center"
          >
            <FlipCountdown />
          </motion.div>

          {/* Limited Early Bird Access Pricing Card with Menuvv Branding & Eye-Catchy Animation */}
          <motion.div 
            custom={3}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="w-full flex justify-center"
          >
            <EarlyBirdCard onClaim={handleStartCheckout} />
          </motion.div>




        </div>
      </section>

      {/* 2. EVERYTHING YOU NEED TO GROW - 6 FEATURE GRID (Responsive & Interactive) */}
      <EverythingYouNeed />

      {/* 3. SEE MENUVV IN ACTION - 3 PHONE SHOWCASE (Matches requested reference layout) */}
      <SeeMenuvvInAction />

      {/* 4. HOW IT WORKS - 4 STEP HORIZONTAL FLOW (Matches reference layout & branding) */}
      <HowItWorks />

      {/* 5. FOLLOW US ON SOCIAL MEDIA - 3 CLASSIC LARGE CARDS */}
      <SocialMediaSection />

      {/* 6. SUPPORT & HELP CENTER (Matches image reference & Menuvv branding) */}
      <SupportSection />

      {/* 7. FAQS (Clean, Modern, and Professional) */}
      <section className="py-16 sm:py-24 border-t border-white/[0.06] bg-[#000000] relative overflow-hidden">
        {/* Subtle ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[220px] bg-[#38B34A]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-lg mx-auto mb-10 sm:mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-heading tracking-[-0.03em] leading-tight"
            >
              Frequently Asked Questions
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="mt-2 text-xs sm:text-[13.5px] text-slate-300/80 font-normal font-body tracking-[-0.01em] leading-relaxed"
            >
              Everything you need to know about <MenuvvWord />, rate cards, and WhatsApp client orders.
            </motion.p>
          </div>

          {/* Accordion List */}
          <div className="space-y-3.5 sm:space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const IconComponent = faq.icon;
              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`rounded-2xl bg-[#0e1219] border transition-all duration-300 overflow-hidden text-left ${
                    isOpen 
                      ? 'border-[#38B34A]/40 shadow-[0_4px_25px_rgba(56,179,74,0.1)]' 
                      : 'border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-3.5 sm:p-4.5 text-left flex items-center justify-between gap-3.5 sm:gap-4 cursor-pointer min-h-[56px] group"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      {/* Left Squarish Icon Badge matching Reference Image */}
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#16291a] border border-[#2fa33f]/40 flex items-center justify-center text-[#38B34A] shrink-0 shadow-inner group-hover:border-[#38B34A]/60 transition-colors">
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                      </div>

                      {/* Question Text */}
                      <span className={`font-bold text-xs sm:text-[14.5px] md:text-[15.5px] font-heading tracking-tight transition-colors duration-200 ${
                        isOpen ? 'text-[#38B34A]' : 'text-white group-hover:text-slate-100'
                      }`}>
                        {faq.q}
                      </span>
                    </div>

                    {/* Chevron Arrow on Right */}
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-slate-400 shrink-0 transition-transform duration-300 group-hover:text-white ${
                        isOpen ? 'rotate-180 text-[#38B34A]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="pl-15 sm:pl-18 pr-5 pb-5 pt-1 text-xs sm:text-[13.5px] text-slate-300 leading-relaxed border-t border-white/[0.04] font-normal font-body">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. DESCRIPTIVE LAUNCH OFFER BANNER (High-converting CTA right after FAQ) */}
      <LaunchOfferBanner onClaim={handleStartCheckout} />

      {/* 9. MINIMAL CENTERED FOOTER */}
      <footer className="py-10 sm:py-12 border-t border-slate-800/80 text-xs text-slate-500 bg-[#07090E] text-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-3.5">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <MenuvvLogo size="sm" showStatusDot={false} />
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400 text-xs">Turn WhatsApp into structured orders.</span>
          </div>

          <div className="text-slate-500 font-normal text-[11px] sm:text-xs">
            Powered by BX Technologies. All rights reserved.
          </div>
        </div>
      </footer>

      {/* 7. RECURRING LAUNCH OFFER POPUP (Appears every 2 mins) */}
      <RecurringOfferModal
        isOpen={isRecurringModalOpen}
        onClose={() => setIsRecurringModalOpen(false)}
        onClaim={() => {
          setIsRecurringModalOpen(false);
          handleStartCheckout('Recurring Exit Popup');
        }}
      />

      {/* 8. FLOATING SUPPORT BUTTON (Follows scroll, hides when Support section is in view) */}
      <FloatingSupportButton />

      {/* 9. FLOATING SCROLL TO TOP BUTTON (Bottom center, appears after scrolling) */}
      <ScrollToTopButton />

      {/* 10. CHECKOUT MODAL */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      
      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
