import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  SlidersHorizontal, 
  Calculator, 
  MessageSquareShare, 
  Globe2, 
  Sparkles, 
  LineChart
} from 'lucide-react';

interface FeatureCard {
  icon: React.ElementType;
  title: string;
  description: string;
}

const features: FeatureCard[] = [
  {
    icon: SlidersHorizontal,
    title: 'Smart Rate Cards',
    description: 'Present your service packages with interactive tier options that clients can explore effortlessly.',
  },
  {
    icon: Calculator,
    title: 'Live Price Estimates',
    description: 'Empower clients to calculate instant totals with add-ons and quantities before reaching out.',
  },
  {
    icon: MessageSquareShare,
    title: 'WhatsApp Order Routing',
    description: 'Direct qualified inquiries into your chat with an itemized, pre-formatted project brief.',
  },
  {
    icon: Globe2,
    title: 'Instant Web Link',
    description: 'Share a single lightweight link anywhere — no client downloads or account signups required.',
  },
  {
    icon: Sparkles,
    title: 'Custom Brand Identity',
    description: 'Tailor colors, logos, and local currency to mirror your brand identity with precision.',
  },
  {
    icon: LineChart,
    title: 'Conversion Analytics',
    description: 'Monitor rate card views and popular service selections to optimize your pricing strategy.',
  },
];

export const EverythingYouNeed: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-14 sm:py-18 relative overflow-hidden bg-[#06080d]">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[250px] bg-[#38B34A]/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header - Clean, High-Contrast Modern Tech Typography */}
        <div className="text-center max-w-lg mx-auto mb-9 sm:mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-2xl sm:text-3xl md:text-[34px] font-bold text-white font-heading tracking-[-0.03em] leading-[1.18]"
          >
            Everything you need to close sales
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-2.5 sm:mt-3 text-xs sm:text-[13.5px] text-slate-300/85 font-normal font-body tracking-[-0.01em] leading-relaxed"
          >
            Streamlined tools and interactive rate cards designed to turn inquiries into confirmed bookings.
          </motion.p>
        </div>

        {/* 6-Card Grid with Crisp Typography, Proportional Corners & Classic Spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4 md:gap-4.5">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative rounded-xl sm:rounded-2xl bg-[#0b0e17]/95 border border-white/[0.08] hover:border-[#38B34A]/40 p-4.5 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_12px_28px_rgba(0,0,0,0.85),0_0_18px_rgba(56,179,74,0.12)] flex flex-col justify-between overflow-hidden"
              >
                {/* Micro Ambient Hover Sheen */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#38B34A]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Compact Icon Box */}
                  <div className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-lg bg-white/[0.03] border border-white/[0.08] group-hover:border-[#38B34A]/40 group-hover:bg-[#38B34A]/10 flex items-center justify-center text-[#38B34A] transition-all duration-300 mb-3.5 shadow-sm">
                    <Icon className="w-4 h-4 sm:w-[17px] sm:h-[17px] transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  {/* Title with Clean Optical Kerning */}
                  <h3 className="text-[14.5px] sm:text-[15px] font-semibold text-white font-heading tracking-[-0.02em] group-hover:text-emerald-300 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description with Classic Body Styling */}
                  <p className="mt-1.5 text-[12px] sm:text-[12.5px] text-slate-400 font-normal font-body leading-[1.58] tracking-[-0.008em]">
                    {feature.description}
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
