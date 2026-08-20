import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Star, MessageSquareQuote } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { MenuvvWord } from './MenuvvWord';

interface HeroProps {
  onClaimOffer: () => void;
  onExploreDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onClaimOffer, onExploreDemo }) => {
  return (
    <section id="hero-section" className="relative pt-12 pb-16 md:pt-18 md:pb-24 overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-white border-b border-slate-200/60">
      {/* Subtle background gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-emerald-100/40 via-teal-50/20 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Eyebrow Badge: LIMITED FOUNDER'S ACCESS */}
        <div
          id="hero-eyebrow"
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-6 shadow-2xs"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>LIMITED FOUNDER'S ACCESS</span>
        </div>

        {/* Headline */}
        <h1
          id="hero-headline"
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-950 font-display max-w-3xl leading-[1.08]"
        >
          Turn WhatsApp Chats Into <span className="text-emerald-800">Clear, Confident Orders.</span>
        </h1>

        {/* Subheadline */}
        <p
          id="hero-subheadline"
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed font-normal"
        >
          <MenuvvWord /> turns messy services and prices into interactive rate cards that clients open, calculate, and send straight to your WhatsApp.
        </p>

        {/* Countdown Timer */}
        <div className="w-full mt-9 mb-8">
          <CountdownTimer />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
          <button
            id="hero-cta-button"
            onClick={onClaimOffer}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white font-bold text-base sm:text-lg shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <span>Lock In $1 Trial Now</span>
            <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-demo-button"
            onClick={onExploreDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-base font-semibold transition-all cursor-pointer shadow-2xs hover:border-slate-400"
          >
            <MessageSquareQuote className="w-4.5 h-4.5 text-emerald-800" />
            <span>Interactive Showcase ↓</span>
          </button>
        </div>

        {/* Trust subtext */}
        <div id="hero-trust-subtext" className="mt-4 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-800 shrink-0" />
          <span>7-day trial for $1, then $15/month after. Cancel anytime.</span>
        </div>

        {/* Clean Proof Badges */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-emerald-800" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">60-Sec Setup</div>
              <div className="text-[11px] text-slate-500">Zero coding needed</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-800" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">0% App Install</div>
              <div className="text-[11px] text-slate-500">Instant web links</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">4.9 / 5 Rating</div>
              <div className="text-[11px] text-slate-500">350+ service founders</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">100% Risk Free</div>
              <div className="text-[11px] text-slate-500">1-click cancellation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
