import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { 
  Flame,
  ArrowRight,
  ShieldCheck,
  Clock,
  Lock,
  Rocket,
  Sliders,
  MessageSquare,
  Globe2,
  Layers
} from 'lucide-react';

interface LaunchOfferBannerProps {
  onClaim: () => void;
}

export const LaunchOfferBanner: React.FC<LaunchOfferBannerProps> = ({ onClaim }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Smooth mouse-tracking parallax spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const features = [
    {
      icon: Sliders,
      tag: 'Interactive Builder',
      title: 'Dynamic Rate Cards',
      desc: 'Clients configure services, add-ons, and timelines with real-time automatic quote calculation.',
    },
    {
      icon: MessageSquare,
      tag: 'Instant Orders',
      title: '1-Tap WhatsApp Invoicing',
      desc: 'Dispatches crystal-clear itemized receipts and order summaries directly into your WhatsApp chat.',
    },
    {
      icon: Globe2,
      tag: 'Global Ready',
      title: 'Multi-Currency & Custom Branding',
      desc: 'Supports USD, EUR, GBP, AED, INR, CAD, AUD with smooth localized conversions.',
    },
    {
      icon: Layers,
      tag: 'High Ticket',
      title: 'Retainers, Add-Ons & Rush Fees',
      desc: 'Add upfront deposit requirements, express delivery fees, and custom deliverables seamlessly.',
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#000000] relative overflow-hidden text-center select-none border-t border-white/[0.06]">
      
      {/* Dynamic Animated Ambient Glow Halo */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.14, 0.25, 0.14],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] sm:w-[1150px] h-[460px] sm:h-[580px] bg-gradient-to-r from-[#38B34A]/25 via-[#2fa33f]/30 to-[#45cd58]/20 rounded-full blur-[175px] pointer-events-none" 
      />

      {/* Geometric Ambient Floating Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            y: [0, -28, 0],
            x: [0, 18, 0],
            opacity: [0.25, 0.65, 0.25]
          }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-[#38B34A]/12 blur-[95px]" 
        />
        <motion.div 
          animate={{ 
            y: [0, 28, 0],
            x: [0, -18, 0],
            opacity: [0.2, 0.55, 0.2]
          }} 
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-[8%] w-80 h-80 rounded-full bg-[#45cd58]/12 blur-[105px]" 
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Master Descriptive Showcase Card */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl sm:rounded-[36px] bg-gradient-to-b from-[#0c1219]/95 via-[#080b10]/95 to-[#040609]/95 border border-[#38B34A]/40 hover:border-[#38B34A]/70 p-6 sm:p-12 md:p-14 shadow-[0_30px_90px_rgba(0,0,0,0.95),0_0_80px_rgba(56,179,74,0.14)] transition-all duration-500 overflow-hidden group"
        >
          {/* Subtle Geometric Dot Grid Accent */}
          <div className="absolute inset-0 bg-[radial-gradient(#38b34a15_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none opacity-60" />

          {/* Continuous Iridescent Top Laser Pulse */}
          <motion.div 
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-transparent via-[#48CA5B] to-transparent opacity-90 shadow-[0_0_15px_#38B34A]" 
          />

          {/* Mouse Spotlight Layer */}
          <motion.div 
            className="pointer-events-none absolute -inset-px rounded-[36px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: useTransform(
                [mouseX, mouseY],
                ([x, y]) => `radial-gradient(650px circle at ${x}px ${y}px, rgba(56, 179, 74, 0.14), transparent 40%)`
              )
            }}
          />

          {/* Top Floating Badge - Classic & Premium */}
          <div className="flex justify-center mb-6 sm:mb-7">
            <motion.div
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#112315]/90 border border-[#38B34A]/50 text-[#38B34A] text-xs font-semibold tracking-wide uppercase shadow-[0_0_25px_rgba(56,179,74,0.25)] backdrop-blur-md cursor-default"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38B34A] opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38B34A]"></span>
              </span>
              <span className="flex items-center gap-1.5 font-heading text-[11px] sm:text-xs font-semibold tracking-wider">
                <Flame className="w-3.5 h-3.5 fill-[#38B34A]" />
                VIP Launch Reservation • 1-Week Access
              </span>
            </motion.div>
          </div>

          {/* Master Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-black text-white font-heading tracking-tight leading-[1.12] max-w-3xl mx-auto">
            Transform Your WhatsApp Into A{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#38B34A] via-[#5ae86e] to-[#38B34A] drop-shadow-[0_0_35px_rgba(56,179,74,0.4)]">
              High-Ticket Closing Engine.
            </span>
          </h2>

          {/* Subtitle with Refined Font Hierarchy */}
          <p className="mt-4 sm:mt-5 text-xs sm:text-sm md:text-[15.5px] text-slate-200 font-heading font-normal max-w-2xl mx-auto leading-relaxed tracking-normal">
            Stop sending messy text messages and ignored PDF price lists. Lock in your VIP access to receive your interactive rate card the instant we launch.
          </p>

          {/* 4 Feature Interactive Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-3xl mx-auto text-left">
            {features.map((item, idx) => {
              const Icon = item.icon;
              const isHovered = hoveredIdx === idx;
              return (
                <motion.div
                  key={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className={`relative p-4.5 sm:p-5 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 overflow-hidden cursor-default ${
                    isHovered 
                      ? 'bg-gradient-to-br from-[#121c27] to-[#0d141e] border-[#38B34A]/60 shadow-[0_8px_30px_rgba(56,179,74,0.18)]' 
                      : 'bg-white/[0.03] border-white/[0.08] hover:border-white/[0.18]'
                  }`}
                >
                  <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isHovered 
                      ? 'bg-[#38B34A] text-slate-950 shadow-[0_0_20px_rgba(56,179,74,0.5)] scale-105' 
                      : 'bg-[#132316] border border-[#38B34A]/40 text-[#38B34A]'
                  }`}>
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  <div className="min-w-0 relative z-10">
                    <h4 className="text-xs sm:text-[14.5px] font-bold text-white font-heading tracking-tight leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11.5px] sm:text-[12.5px] text-slate-300 font-body font-normal mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Pricing Highlight & Ultimate Futuristic Button Section */}
          <div className="mt-9 sm:mt-11 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#080d14] to-[#03060a] border border-[#38B34A]/35 max-w-xl mx-auto flex flex-col items-center justify-center gap-4.5 shadow-[0_15px_40px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.08)]">
            
            {/* Offer Pricing Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-heading">
              <span className="text-slate-400 line-through font-medium">Standard $30/mo</span>
              <span className="px-3 py-0.5 rounded-full bg-[#162e1a] text-[#38B34A] font-bold text-[11px] sm:text-xs border border-[#38B34A]/50 shadow-inner">
                VIP Launch Pass
              </span>
              <span className="text-white font-black text-lg sm:text-xl tracking-tight flex items-baseline gap-1">
                $1 <span className="text-xs font-normal text-slate-400">for 7 Days</span>
              </span>
            </div>

            {/* Clear Launch Notification Banner */}
            <div className="w-full py-2 px-3.5 rounded-xl bg-[#16291a]/80 border border-[#38B34A]/35 flex items-center justify-center gap-2 text-xs font-heading font-semibold text-[#52db66] shadow-sm">
              <Rocket className="w-3.5 h-3.5 text-[#38B34A] shrink-0 animate-bounce" />
              <span>Full 7-day all-feature pass delivered to your inbox on official launch day</span>
            </div>

            {/* MIND-BLOWING MULTI-LAYER GLOWING CTA BUTTON */}
            <div className="relative group/btn w-full sm:w-auto mt-1">
              
              {/* Outer Pulsing Glow Halo */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#38B34A] via-[#5ae86e] to-[#2fa33f] opacity-70 blur-lg group-hover/btn:opacity-100 group-hover/btn:blur-xl transition-all duration-300 group-hover/btn:duration-200 animate-pulse" style={{ animationDuration: '3s' }} />

              {/* Main Button */}
              <motion.button
                type="button"
                onClick={onClaim}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#38B34A] via-[#48d25d] to-[#32a843] text-slate-950 font-black text-xs sm:text-sm tracking-tight flex items-center justify-center gap-3 shadow-[0_10px_35px_rgba(56,179,74,0.45),inset_0_1px_2px_rgba(255,255,255,0.6)] transition-all duration-200 cursor-pointer min-h-[54px] overflow-hidden"
              >
                {/* Continuous Shimmer Light Streak */}
                <div className="absolute inset-0 -translate-x-full group-hover/btn:animate-[shimmer-fast_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none" />

                <span className="relative z-10 font-heading font-black tracking-tight drop-shadow-sm flex items-center gap-2">
                  <span>Reserve $1 Launch Pass (7 Days Access)</span>
                  <ArrowRight className="w-4 h-4 stroke-[3] group-hover/btn:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </div>

            <p className="text-[11.5px] text-slate-300 font-heading font-medium tracking-tight">
              Lock in your $1 founder pass now • Priority access on launch day • Cancel anytime with 1 click
            </p>
          </div>

          {/* Micro Trust Indicators with Custom Icons */}
          <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-[11.5px] sm:text-xs text-slate-300 font-heading font-medium">
            <div className="flex items-center gap-1.5 text-slate-200">
              <Clock className="w-4 h-4 text-[#38B34A]" />
              <span>Full 7-day all-feature trial on launch</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5 text-slate-200">
              <ShieldCheck className="w-4 h-4 text-[#38B34A]" />
              <span>100% money-back guarantee</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-1.5 text-slate-200">
              <Lock className="w-3.5 h-3.5 text-[#38B34A]" />
              <span>Secure 256-bit reservation</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
