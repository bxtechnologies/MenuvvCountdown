import React from 'react';
import { motion } from 'motion/react';
import { Layers, Share2, Sliders, MessageSquare } from 'lucide-react';

interface StepItem {
  number: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const steps: StepItem[] = [
  {
    number: '01',
    icon: Layers,
    title: 'Create Your Menu',
    description: 'Set up packages, deliverables, and add-on pricing.',
  },
  {
    number: '02',
    icon: Share2,
    title: 'Share Your Link',
    description: 'Place your live link in your Instagram bio, TikTok, or DMs.',
  },
  {
    number: '03',
    icon: Sliders,
    title: 'Clients Customize',
    description: 'Clients pick options and view live totals in real time.',
  },
  {
    number: '04',
    icon: MessageSquare,
    title: 'Close on WhatsApp',
    description: 'Receive clean, itemized order briefs ready to invoice.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 relative overflow-hidden bg-[#000000] border-t border-white/[0.05]">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[180px] bg-[#38B34A]/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-md mx-auto mb-8 sm:mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="text-2xl sm:text-3xl md:text-[32px] font-bold text-white font-heading tracking-[-0.03em] leading-tight"
          >
            How it works
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mt-1.5 text-xs sm:text-[13.5px] text-slate-300/80 font-normal font-body tracking-[-0.01em] max-w-xs sm:max-w-sm mx-auto leading-relaxed"
          >
            Streamline your client booking workflow in four simple steps
          </motion.p>
        </div>

        {/* 4 Steps Horizontal Layout with BIGGER Icons & Crisp Spacing */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-5 items-start">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center group"
              >
                {/* BIG Modern Classic Icon Container */}
                <div className="relative mb-3.5 sm:mb-4">
                  {/* Outer glow on hover */}
                  <div className="absolute -inset-1.5 rounded-2xl bg-[#38B34A]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Main Icon Box */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#090D14] border border-white/[0.1] flex items-center justify-center text-white relative transition-all duration-300 group-hover:border-[#38B34A]/60 group-hover:-translate-y-1 shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-[#38B34A] group-hover:scale-110 transition-transform duration-300 stroke-[1.8]" />
                    
                    {/* Small number badge pill in top right corner */}
                    <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full bg-[#38B34A] text-black font-black text-[9px] sm:text-[10px] font-mono shadow-sm">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-sm sm:text-[15px] font-bold text-white font-heading tracking-[-0.02em] mb-1 group-hover:text-emerald-300 transition-colors">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-[12.5px] text-slate-400 font-normal font-body leading-relaxed max-w-[170px] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
