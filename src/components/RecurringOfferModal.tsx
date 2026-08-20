import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Lock 
} from 'lucide-react';

interface RecurringOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaim: () => void;
}

export const RecurringOfferModal: React.FC<RecurringOfferModalProps> = ({
  isOpen,
  onClose,
  onClaim
}) => {
  const modalContentRef = useRef<HTMLDivElement>(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop - Click outside to dismiss */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            aria-label="Click backdrop to dismiss"
          />

          {/* Compact Early Bird Popup Card */}
          <motion.div
            ref={modalContentRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ type: "spring", damping: 26, stiffness: 340 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[350px] sm:max-w-[370px] my-auto z-10 group select-none"
          >
            {/* 1. Dynamic Rotating Gradient Border Beam */}
            <div className="absolute -inset-[1.5px] rounded-2xl sm:rounded-[22px] bg-gradient-to-r from-[#38B34A] via-emerald-300 to-[#38B34A] opacity-75 group-hover:opacity-100 blur-[1px] transition-all duration-500" />
            
            {/* 2. Soft Ambient Halo Glow */}
            <div 
              className="absolute -inset-2 rounded-3xl bg-[#38B34A]/30 blur-xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none animate-pulse"
              style={{ animationDuration: '3.5s' }}
            />

            {/* 3. Main Compact Glass Card Body */}
            <div className="relative rounded-2xl sm:rounded-[20px] bg-[#0c0f17]/95 border border-white/[0.12] p-5 sm:p-6 backdrop-blur-2xl shadow-[0_25px_50px_rgba(0,0,0,0.9)] overflow-hidden text-center">
              
              {/* Subtle Radial Top Light */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#38B34A]/25 rounded-full blur-xl pointer-events-none" />

              {/* Header Row: Micro Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38B34A]/10 border border-[#38B34A]/30 text-[#4ade80] text-[10px] sm:text-[11px] font-bold tracking-wider uppercase font-display mb-2.5 shadow-[0_0_12px_rgba(56,179,74,0.25)]">
                <Sparkles className="w-3 h-3 text-[#38B34A] animate-spin" style={{ animationDuration: '5s' }} />
                <span>Launch Special Offer</span>
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-extrabold text-white font-display tracking-[-0.025em] leading-snug">
                Limited Early Bird Access
              </h3>

              {/* Subtitle */}
              <p className="mt-1 text-xs sm:text-[13px] text-slate-300/90 font-medium font-display tracking-[-0.012em] leading-relaxed max-w-[270px] mx-auto">
                Get 1 week full access when we launch for just $1
              </p>

              {/* Compact Price Badge */}
              <div className="my-3.5 sm:my-4 flex items-center justify-center">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_4px_16px_rgba(0,0,0,0.5)]">
                  <span className="text-2xl sm:text-[28px] font-black text-white font-display tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(56,179,74,0.4)]">
                    $1
                  </span>
                  <div className="h-4 w-[1px] bg-white/15" />
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 font-display tracking-tight">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38B34A] animate-pulse" />
                    <span>7 Days Full Access</span>
                  </div>
                </div>
              </div>

              {/* High-Impact Green CTA Button */}
              <motion.button
                type="button"
                onClick={() => {
                  onClose();
                  onClaim();
                }}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                className="relative w-full py-3 px-5 rounded-xl bg-[#38B34A] hover:bg-[#32a242] active:bg-[#2b8f39] text-slate-950 font-black text-xs sm:text-sm font-display flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(56,179,74,0.4)] hover:shadow-[0_8px_25px_rgba(56,179,74,0.6)] transition-all duration-200 cursor-pointer overflow-hidden group/btn min-h-[46px]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out" />
                
                <Lock className="w-3.5 h-3.5 text-slate-950 relative z-10" />
                <span className="relative z-10 tracking-tight font-extrabold">Secure My $1 Access</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10 group-hover/btn:translate-x-0.5 transition-transform" />
              </motion.button>

              {/* Bottom Trust & Guarantee Row */}
              <div className="mt-3 flex items-center justify-center gap-2 text-[10.5px] sm:text-[11px] text-slate-400 font-medium">
                <span>Cancel anytime</span>
                <span className="text-slate-600">•</span>
                <div className="flex items-center gap-1 text-[#4ade80]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#38B34A]" />
                  <span>Instant Activation</span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
