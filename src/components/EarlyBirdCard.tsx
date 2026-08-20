import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';

interface EarlyBirdCardProps {
  onClaim: () => void;
}

export const EarlyBirdCard: React.FC<EarlyBirdCardProps> = ({ onClaim }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[340px] sm:max-w-[360px] mx-auto my-3 sm:my-4 group"
    >
      {/* 1. Dynamic Rotating Gradient Border Beam */}
      <div className="absolute -inset-[1.5px] rounded-2xl sm:rounded-[22px] bg-gradient-to-r from-[#38B34A] via-emerald-300 to-[#38B34A] opacity-60 group-hover:opacity-100 blur-[1px] transition-all duration-500" />
      
      {/* 2. Soft Ambient Halo Glow */}
      <div 
        className="absolute -inset-2 rounded-3xl bg-[#38B34A]/25 blur-xl opacity-60 group-hover:opacity-90 transition duration-700 pointer-events-none animate-pulse"
        style={{ animationDuration: '3.5s' }}
      />

      {/* 3. Main Compact Glass Card Body */}
      <div className="relative rounded-2xl sm:rounded-[20px] bg-[#0c0f17]/95 border border-white/[0.12] p-4 sm:p-5 backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.85)] overflow-hidden text-center">
        
        {/* Subtle Radial Top Light */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#38B34A]/20 rounded-full blur-xl pointer-events-none" />

        {/* Header Row: Micro Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#38B34A]/10 border border-[#38B34A]/30 text-[#4ade80] text-[10px] sm:text-[11px] font-bold tracking-wider uppercase font-display mb-2 shadow-[0_0_10px_rgba(56,179,74,0.2)]">
          <Sparkles className="w-3 h-3 text-[#38B34A] animate-spin" style={{ animationDuration: '5s' }} />
          <span>Launch Special Offer</span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg md:text-[19px] font-extrabold text-white font-display tracking-[-0.025em] leading-snug">
          Limited Early Bird Access
        </h3>

        {/* Subtitle - Elevated refined typography */}
        <p className="mt-1 text-xs sm:text-[12.5px] text-slate-300/90 font-medium font-display tracking-[-0.012em] leading-relaxed max-w-[270px] mx-auto">
          Get 1 week full access when we launch for just $1
        </p>

        {/* Compact & Punchy High-Craft Price Section */}
        <div className="my-3 sm:my-3.5 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_4px_16px_rgba(0,0,0,0.5)]">
            <span className="text-2xl sm:text-[28px] font-black text-white font-display tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(56,179,74,0.4)]">
              $1
            </span>
            <div className="h-3.5 w-[1px] bg-white/15" />
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-emerald-300 font-display tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38B34A] animate-pulse" />
              <span>7 Days Full Access</span>
            </div>
          </div>
        </div>

        {/* High-Impact Green CTA Button */}
        <motion.button
          type="button"
          onClick={onClaim}
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.975 }}
          className="relative w-full py-2.5 sm:py-3 px-5 rounded-xl bg-[#38B34A] hover:bg-[#32a242] active:bg-[#2b8f39] text-slate-950 font-black text-xs sm:text-sm font-display flex items-center justify-center gap-1.5 shadow-[0_6px_20px_rgba(56,179,74,0.4)] hover:shadow-[0_8px_25px_rgba(56,179,74,0.6)] transition-all duration-200 cursor-pointer overflow-hidden group/btn"
        >
          {/* Animated Light Sheen Sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out" />
          
          <Lock className="w-3.5 h-3.5 text-slate-950 relative z-10" />
          <span className="relative z-10 tracking-tight font-extrabold">Secure My $1 Access</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10 group-hover/btn:translate-x-0.5 transition-transform" />
        </motion.button>

        {/* Bottom Trust & Guarantee Micro-Row */}
        <div className="mt-2.5 flex items-center justify-center gap-2 text-[10px] sm:text-[10.5px] text-slate-400 font-medium">
          <span>Cancel anytime</span>
          <span className="text-slate-600">•</span>
          <div className="flex items-center gap-1 text-[#4ade80]">
            <ShieldCheck className="w-3 h-3 text-[#38B34A]" />
            <span>Instant Activation</span>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
