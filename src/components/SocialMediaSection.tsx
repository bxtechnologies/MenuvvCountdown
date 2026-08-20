import React from 'react';
import { motion } from 'motion/react';

interface SocialChannel {
  name: string;
  type: 'youtube' | 'twitter' | 'tiktok';
  link: string;
  hoverBorder: string;
  hoverGlow: string;
}

// Destination links for official social channels
const socialChannels: SocialChannel[] = [
  {
    name: 'YouTube',
    type: 'youtube',
    link: 'https://www.youtube.com/@MenuvvApp',
    hoverBorder: 'hover:border-[#FF0000]/60',
    hoverGlow: 'hover:shadow-[0_0_35px_rgba(255,0,0,0.3)]',
  },
  {
    name: 'X (Twitter)',
    type: 'twitter',
    link: 'https://x.com/menuvvapp',
    hoverBorder: 'hover:border-white/60',
    hoverGlow: 'hover:shadow-[0_0_35px_rgba(255,255,255,0.25)]',
  },
  {
    name: 'TikTok',
    type: 'tiktok',
    link: 'https://www.tiktok.com/@menuvv.app',
    hoverBorder: 'hover:border-[#00F2FE]/60',
    hoverGlow: 'hover:shadow-[0_0_35px_rgba(0,242,254,0.25)]',
  },
];

export const SocialMediaSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 relative overflow-hidden bg-[#000000] border-t border-white/[0.06]">
      {/* Subtle emerald background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[200px] bg-[#38B34A]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-heading tracking-[-0.03em] leading-tight mb-2 sm:mb-3"
        >
          Follow us on social media
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="text-xs sm:text-[13.5px] text-slate-300/80 font-normal font-body tracking-[-0.01em] max-w-md mx-auto leading-relaxed mb-8 sm:mb-10"
        >
          Stay connected for feature drops, creator insights, and launch updates
        </motion.p>

        {/* The 3 Official Coloured Social Media Logo Boxes */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8 max-w-md mx-auto">
          {socialChannels.map((item, idx) => (
            <motion.a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow us on ${item.name}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl sm:rounded-3xl bg-[#090D14] border border-white/[0.1] flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 ${item.hoverBorder} ${item.hoverGlow} group shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer`}
            >
              {/* YouTube Official Coloured Logo (Pixel-perfect Red badge with pure white play triangle) */}
              {item.type === 'youtube' && (
                <svg 
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-110" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" 
                    fill="#FF0000"
                  />
                  <polygon points="9.545,15.568 15.818,12 9.545,8.432" fill="#FFFFFF" />
                </svg>
              )}

              {/* X (Twitter) Official Clean Icon (High-Contrast White Vector) */}
              {item.type === 'twitter' && (
                <svg 
                  className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 fill-white transition-transform duration-300 group-hover:scale-110" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              )}

              {/* TikTok Official Coloured Multi-tone Logo */}
              {item.type === 'tiktok' && (
                <svg 
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 transition-transform duration-300 group-hover:scale-110" 
                  viewBox="0 0 448 512" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Cyan Glow/Offset */}
                  <path 
                    fill="#25F4EE" 
                    d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" 
                    transform="translate(-6, -4)"
                  />
                  {/* Red/Magenta Glow/Offset */}
                  <path 
                    fill="#FE2C55" 
                    d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" 
                    transform="translate(6, 4)"
                  />
                  {/* Foreground White */}
                  <path 
                    fill="#FFFFFF" 
                    d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" 
                  />
                </svg>
              )}
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
