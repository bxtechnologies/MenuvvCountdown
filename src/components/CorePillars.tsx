import React from 'react';
import { 
  Zap, 
  Calculator, 
  Send, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { MenuvvWord } from './MenuvvWord';

export const CorePillars: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
            <span>Built for Modern Service Businesses</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
            Stop Typing Prices in Chat. <br className="hidden sm:inline" />
            <span className="text-emerald-800">Start Closing Qualified Orders.</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            <MenuvvWord /> removes the friction between a client discovering your service and sending a confirmed, budgeted order to your WhatsApp.
          </p>
        </div>

        {/* 3-Column Grid in Clean Light Mode */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Pillar 1: Set up in minutes */}
          <div
            id="pillar-setup"
            className="rounded-2xl bg-slate-50/80 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800 mb-5">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                Pillar 01
              </div>
              <h3 className="text-xl font-bold text-slate-950 font-display">
                Set up in minutes
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                No technical skills required. Add your WhatsApp number, list your services, set your prices, and share your interactive rate card link anywhere.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Zero website code or hosting needed</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Add to WhatsApp & Instagram Bio</span>
              </div>
            </div>
          </div>

          {/* Pillar 2: Live quote calculations */}
          <div
            id="pillar-calc"
            className="rounded-2xl bg-slate-50/80 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-700 mb-5">
                <Calculator className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">
                Pillar 02
              </div>
              <h3 className="text-xl font-bold text-slate-950 font-display">
                Live quote calculations
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Clients select options, adjust quantities, and toggle premium add-ons with real-time total calculations before messaging you.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Auto-calculates add-ons & packages</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Multi-currency formatting</span>
              </div>
            </div>
          </div>

          {/* Pillar 3: Direct WhatsApp routing */}
          <div
            id="pillar-routing"
            className="rounded-2xl bg-slate-50/80 border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800 mb-5">
                <Send className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                Pillar 03
              </div>
              <h3 className="text-xl font-bold text-slate-950 font-display">
                Direct WhatsApp routing
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Orders drop straight into your chat with all parameters filled, neatly itemized with selected services and estimated total.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Structured, legible chat messages</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>Eliminates back-and-forth price debates</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
