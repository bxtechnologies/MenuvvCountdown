import React from 'react';
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Clock, 
  Flame,
  CheckCircle2
} from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

interface PricingCardProps {
  onClaimOffer: () => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ onClaimOffer }) => {
  return (
    <section id="pricing" className="py-16 md:py-24 relative bg-white border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Limited Founder Access</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
            Lock In Your Founder Pass Today
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Get complete, instant access for just $1. Cancel anytime with 1 click.
          </p>
        </div>

        {/* Elevated Founder Offer Card */}
        <div className="max-w-lg mx-auto">
          <div
            id="founder-pricing-card"
            className="relative rounded-3xl bg-white border-2 border-emerald-500/80 p-6 sm:p-9 shadow-xl flex flex-col"
          >
            {/* Top Badge: Launch Special */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold tracking-wide uppercase shadow-sm">
              Launch Special • 82% Claimed
            </div>

            {/* Plan Header */}
            <div className="border-b border-slate-200 pb-6 mb-6 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-950 font-display">
                    Founder Launch Pass
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Unlimited interactive rate cards & WhatsApp order routing
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  SAVE 70%
                </div>
              </div>

              {/* Price: $1 for your first week, then $15/month after. Cancel anytime. */}
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-black text-slate-950 font-mono tracking-tight">
                  $1
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    For First Week
                  </div>
                  <div className="text-xs text-slate-500">
                    then <span className="font-bold text-slate-900">$15/month after</span> • <span className="line-through text-slate-400">$49/mo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown bar inside card */}
            <div className="mb-6 bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                <Clock className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Price locks out in:</span>
              </div>
              <CountdownTimer compact={true} />
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3 mb-8 flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Included in Your Founder Pass:
              </div>

              {[
                'Instant setup in under 60 seconds (no coding needed)',
                'Interactive service selection & live calculation engine',
                'Direct 1-tap WhatsApp order message routing',
                'Multi-currency formatting (USD, EUR, GBP, CAD, INR, AED, etc.)',
                'Unlimited client calculations & rate card link visits',
                'Update prices & packages in real-time anytime',
                'Custom business logo, branding colors & bio links',
                'Priority WhatsApp founder support'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>

            {/* Big Action Button: Start $1 Trial */}
            <button
              id="pricing-claim-btn"
              onClick={onClaimOffer}
              className="w-full py-4 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white font-bold text-base sm:text-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>Start $1 Trial</span>
              <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Security Guarantee */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>SSL Encrypted Checkout</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-800" />
                <span>Cancel Anytime with 1 Click</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
