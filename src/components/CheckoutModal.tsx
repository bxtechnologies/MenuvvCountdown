import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, ExternalLink, CheckCircle2 } from 'lucide-react';
import { WhopCheckoutEmbed } from '@whop/checkout/react';
import { MenuvvLogo } from './MenuvvLogo';
import { getWhopCheckoutUrl } from '../lib/leads';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const planId = 'plan_n4G6SB3oQn3Hg';
  const directWhopUrl = getWhopCheckoutUrl();
  const [returnUrl, setReturnUrl] = useState('https://menuvv.app');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setReturnUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 320 }}
            className="relative w-full max-w-5xl my-auto rounded-3xl bg-[#0c1017] border border-slate-800 shadow-[0_25px_70px_rgba(0,0,0,0.95)] text-left overflow-hidden z-10 flex flex-col md:flex-row"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#38B34A] to-transparent opacity-90" />
            
            {/* Close button - absolute positioned so it stays on top right */}
            <div className="absolute top-4 right-4 z-50">
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Left Column: Custom Recreated Product Info (since Whop embed doesn't provide it) */}
            <div className="w-full md:w-[45%] bg-[#06080b] p-8 sm:p-10 md:p-12 border-b md:border-b-0 md:border-r border-slate-800/60 flex flex-col justify-center relative">
              
              {/* Subtle background glow */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#38B34A]/[0.02] via-transparent to-transparent pointer-events-none" />

              <div className="mb-8 relative z-10">
                <MenuvvLogo size="sm" textColor="text-white" showStatusDot={false} />
              </div>
              
              <h3 className="text-xl sm:text-[22px] font-semibold text-slate-100 font-display leading-snug mb-3 relative z-10">
                Menuvv — VIP Founder Pass ($1 Launch Access)
              </h3>
              
              <p className="text-[15px] text-slate-400 leading-relaxed mb-8 relative z-10">
                Transform WhatsApp DMs Into Structured, High-Ticket Invoices & Paid Orders.
              </p>
              
              <div className="mb-1 relative z-10 flex items-baseline gap-3">
                <span className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">$1.00</span>
                <span className="text-lg text-slate-500 font-medium line-through decoration-slate-500/70">$30.00</span>
              </div>
              <p className="text-[13px] text-slate-500 font-medium relative z-10">One-time payment.</p>
              
              <div className="mt-10 flex items-start gap-3 bg-[#11161d] border border-slate-800/80 rounded-xl p-5 relative z-10">
                <CheckCircle2 className="w-4 h-4 text-[#38B34A] shrink-0 mt-0.5" />
                <p className="text-[13px] text-slate-300 leading-relaxed">
                  You're locking in the founder rate. Access will be granted immediately upon launch.
                </p>
              </div>
            </div>

            {/* Right Column: Whop Checkout Embed */}
            <div className="w-full md:w-[55%] p-6 sm:p-8 relative flex flex-col bg-[#0c1017]">
              <div className="flex-1 w-full min-h-[500px]">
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
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-center text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-[#38B34A]" />
                  Whop 256-Bit SSL Secured Checkout
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
