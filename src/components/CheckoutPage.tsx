import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Lock,
  ExternalLink
} from 'lucide-react';
import { WhopCheckoutEmbed } from '@whop/checkout/react';
import { MenuvvLogo } from './MenuvvLogo';
import { ScrollToTopButton } from './ScrollToTopButton';
import { getWhopCheckoutUrl } from '../lib/leads';

interface CheckoutPageProps {
  onBack: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack }) => {
  const planId = 'plan_n4G6SB3oQn3Hg';
  const directWhopUrl = getWhopCheckoutUrl();
  const [returnUrl, setReturnUrl] = useState('https://menuvv.app');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setReturnUrl(window.location.origin);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#07090E] text-slate-100 flex flex-col font-sans relative selection:bg-[#38B34A]/30 selection:text-emerald-200">
      
      {/* Ambient background glow */}
      <div className="fixed inset-0 bg-deep-mesh pointer-events-none -z-20" />

      {/* TOP HEADER: BACK ARROW + BRAND + SECURITY */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#07090E]/95 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
          
          {/* Back Button with Arrow */}
          <button
            type="button"
            onClick={onBack}
            className="group flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-[#38B34A]/15 border border-white/[0.08] hover:border-[#38B34A]/40 text-slate-200 hover:text-[#4ade80] transition-all cursor-pointer text-xs sm:text-sm font-semibold tracking-tight shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-[#38B34A] group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>

          {/* Centered Logo */}
          <div className="flex items-center">
            <MenuvvLogo size="md" textColor="text-white" showStatusDot={false} />
          </div>

          {/* Security Indicator */}
          <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#38B34A]" />
              Whop 256-Bit Encrypted
            </span>
            <div className="w-2 h-2 rounded-full bg-[#38B34A] animate-pulse" />
          </div>

        </div>
      </header>

      {/* CHECKOUT CONTENT: DIRECT EMBED ONLY */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center justify-center">
        
        {/* Whop Official Checkout Embed Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-xl rounded-3xl bg-[#0c1017] border border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-4 sm:p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#38B34A] to-transparent" />

          {/* Official Whop Checkout Embed for plan_n4G6SB3oQn3Hg */}
          <div className="w-full min-h-[500px]">
            <WhopCheckoutEmbed
              planId={planId}
              theme="dark"
              themeOptions={{
                accentColor: 'green',
                backgroundColor: '#0c1017',
                borderRadius: 16
              }}
              returnUrl={returnUrl}
              fallback={
                <div className="flex flex-col items-center justify-center p-12 text-center min-h-[420px]">
                  <div className="w-10 h-10 border-3 border-[#38B34A] border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-sm font-semibold text-white font-display">Loading Whop Checkout...</p>
                  <p className="text-xs text-slate-400 mt-1">Connecting to 256-bit encrypted gateway</p>
                </div>
              }
            />
          </div>

          {/* Direct Whop Checkout link */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Lock className="w-3.5 h-3.5 text-[#38B34A]" />
              Whop 256-Bit SSL
            </span>
            <a
              href={directWhopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4ade80] hover:underline flex items-center gap-1 font-medium"
            >
              <span>Direct Link</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

      </main>

      {/* FOOTER */}
      <footer className="py-6 border-t border-slate-800/60 text-xs text-slate-500 text-center mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </button>
          <span>© {new Date().getFullYear()} Menuvv by BX Technologies • Whop Verified</span>
        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <ScrollToTopButton />

    </div>
  );
};
