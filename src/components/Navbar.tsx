import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MenuvvLogo } from './MenuvvLogo';

interface NavbarProps {
  onClaimOffer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onClaimOffer }) => {
  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-all"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Menuvv Logo with pulsing status dot */}
        <a href="#" className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg">
          <MenuvvLogo size="md" showLiveDot={true} />
        </a>

        {/* Center Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="#showcase" className="hover:text-slate-900 transition-colors">
            Rate Card Preview
          </a>
          <a href="#features" className="hover:text-slate-900 transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">
            Founder Pricing
          </a>
          <a href="#faqs" className="hover:text-slate-900 transition-colors">
            FAQ
          </a>
        </nav>

        {/* Right: Limited Launch badge & Claim $1 Access button */}
        <div className="flex items-center gap-3">
          <div
            id="nav-launch-badge"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Limited Launch</span>
          </div>

          <button
            id="nav-claim-btn"
            onClick={onClaimOffer}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-semibold text-xs sm:text-sm tracking-tight transition-all shadow-sm cursor-pointer"
          >
            <span>Claim $1 Access</span>
            <ArrowRight className="w-4 h-4 text-emerald-400" />
          </button>
        </div>
      </div>
    </header>
  );
};
