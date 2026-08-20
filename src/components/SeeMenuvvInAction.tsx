import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MenuvvWord } from './MenuvvWord';

interface PhoneShowcaseItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
}

const showcaseItems: PhoneShowcaseItem[] = [
  {
    id: 'create-rate-card',
    title: 'Build Your Rate Card',
    description: 'Set up your services, custom package deliverables, pricing tiers, and optional add-ons in seconds.',
    imageSrc: '/createcard.png',
    alt: 'Build Your Rate Card screen',
  },
  {
    id: 'customer-selecting',
    title: 'Clients Select & Calculate',
    description: 'Clients explore your packages, pick add-ons, and watch their live total quote update with zero friction.',
    imageSrc: '/selectproducts.png',
    alt: 'Clients Select & Calculate screen',
  },
  {
    id: 'whatsapp-order',
    title: 'Instant WhatsApp Order',
    description: 'Clients send an itemized, pre-formatted order brief directly into your WhatsApp inbox—ready to close.',
    imageSrc: '/whatsapp.png',
    alt: 'Instant WhatsApp Order screen',
  },
];

export const SeeMenuvvInAction: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-[#020408] border-t border-white/[0.05]">
      {/* Ambient backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[360px] bg-[#38B34A]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-2xl sm:text-3xl md:text-[34px] font-bold text-white font-heading tracking-[-0.03em] leading-tight"
          >
            See <MenuvvWord /> in action
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-2.5 sm:mt-3 text-xs sm:text-[13.5px] text-slate-300/80 font-normal font-body tracking-[-0.01em] max-w-md mx-auto leading-relaxed"
          >
            Get a preview of the seamless 3-step workflow from setting up your rates to getting paid via WhatsApp.
          </motion.p>
        </div>

        {/* 3-Phone Showcase Grid (Compact, balanced scale with high-definition 3D realism) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-end max-w-[560px] lg:max-w-[620px] mx-auto">
          {showcaseItems.map((item, idx) => {
            const isCenter = idx === 1;
            const isLeft = idx === 0;
            const isRight = idx === 2;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`flex flex-col items-center text-center group ${
                  isCenter ? 'md:translate-y-1.5' : 'md:translate-y-0'
                }`}
              >
                {/* 3D Phone Chassis Container */}
                <div className="w-full flex justify-center">
                  
                  <div 
                    className={`relative w-full ${
                      isCenter 
                        ? 'max-w-[130px] sm:max-w-[142px] md:max-w-[154px]' 
                        : 'max-w-[120px] sm:max-w-[132px] md:max-w-[142px]'
                    } mx-auto mb-3 sm:mb-3.5`}
                  >
                    
                    {/* Deep Multi-Layer 3D Ground Occlusion Shadows */}
                    <div 
                      className="absolute -bottom-4 inset-x-2 h-4 rounded-[100%] bg-black/95 blur-md pointer-events-none" 
                    />
                    <div 
                      className="absolute -bottom-2 inset-x-3.5 h-2.5 rounded-[100%] bg-black/90 blur-xs pointer-events-none" 
                    />

                    {/* Soft White-Greyish 3D Ambient Back-Glow */}
                    <div 
                      className={`absolute -inset-2.5 rounded-[26px] bg-gradient-to-b from-white/20 via-slate-200/10 to-transparent blur-lg transition-opacity duration-300 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-50'
                      }`} 
                    />

                    {/* 3D Extruded Bezel Depth Shadow */}
                    <div 
                      className={`absolute inset-0 rounded-[19px] sm:rounded-[21px] bg-[#0c1017] pointer-events-none ${
                        isLeft 
                          ? 'translate-x-[2px] translate-y-[2px] shadow-[-1px_1px_3px_rgba(255,255,255,0.15)]' 
                          : isRight 
                            ? '-translate-x-[2px] translate-y-[2px] shadow-[1px_1px_3px_rgba(255,255,255,0.15)]' 
                            : 'translate-y-[2px]'
                      }`}
                    />

                    {/* Physical Hardware Buttons Extrusions */}
                    <div className="absolute -left-[1.8px] top-[26%] w-[1.8px] h-3 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-[1px] shadow-sm pointer-events-none" />
                    <div className="absolute -left-[1.8px] top-[34%] w-[1.8px] h-5 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-[1px] shadow-sm pointer-events-none" />
                    <div className="absolute -left-[1.8px] top-[45%] w-[1.8px] h-5 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-[1px] shadow-sm pointer-events-none" />
                    <div className="absolute -right-[1.8px] top-[32%] w-[1.8px] h-6 bg-gradient-to-l from-slate-400 to-slate-600 rounded-r-[1px] shadow-sm pointer-events-none" />

                    {/* Outer Chassis Frame (Polished Titanium / Metallic Chamfer) */}
                    <div 
                      className="relative w-full rounded-[18px] sm:rounded-[20px] p-[1.6px] bg-gradient-to-b from-slate-200 via-slate-500 to-slate-800 shadow-[0_12px_26px_rgba(0,0,0,0.95),0_0_15px_rgba(255,255,255,0.1),inset_0_1px_1.5px_rgba(255,255,255,0.7)]"
                    >
                      
                      {/* Inner Dark Screen Chassis Bezel */}
                      <div className="w-full rounded-[16.5px] sm:rounded-[18.5px] bg-[#05070c] overflow-hidden flex flex-col relative border border-black/95">
                        
                        {/* Dynamic Island / Hardware Sensor Pill */}
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
                          <div className="w-7 sm:w-8 h-1.8 sm:h-2 rounded-full bg-black flex items-center justify-between px-0.8 shadow-inner border border-white/10">
                            <div className="w-0.6 h-0.6 rounded-full bg-slate-950 border border-slate-800" />
                            <div className="w-1 h-1 rounded-full bg-[#0d0d0d] flex items-center justify-center">
                              <div className="w-0.4 h-0.4 rounded-full bg-[#1b341f]" />
                            </div>
                          </div>
                        </div>

                        {/* Screen Content Wrapper - Matches Screenshot Aspect Ratio (202x438) for 100% Crisp 1:1 Rendering */}
                        <div className="w-full relative overflow-hidden bg-black flex items-center justify-center aspect-[202/438]">
                          
                          {/* Exact Real Screenshot Displayed at 100% Natural Proportions */}
                          <img
                            src={item.imageSrc}
                            alt={item.alt}
                            className="w-full h-full block select-none pointer-events-none"
                            loading="eager"
                            decoding="sync"
                          />

                          {/* Subtle Bezel Inner Border Line */}
                          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />
                        </div>

                        {/* Bottom Home Indicator Bar */}
                        <div className="absolute bottom-0.8 left-1/2 -translate-x-1/2 w-8 h-0.4 rounded-full bg-black/70 backdrop-blur-xs z-30 pointer-events-none" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Text Content Below Phone */}
                <div className="max-w-[185px] mt-0.5">
                  <h3 className="text-[13px] sm:text-[14px] font-bold text-white font-heading tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[10.5px] sm:text-[11px] text-slate-400 font-normal font-body leading-[1.45] tracking-[-0.005em]">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
