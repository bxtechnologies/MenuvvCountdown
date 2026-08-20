import React from 'react';
import { Shield } from 'lucide-react';
import { MenuvvLogo } from './MenuvvLogo';

export const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="bg-slate-50 border-t border-slate-200 py-12 pb-24 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <MenuvvLogo size="sm" showLiveDot={false} />
            <div>
              <p className="text-xs text-slate-500">
                Interactive rate cards & quotes for WhatsApp service businesses.
              </p>
            </div>
          </div>

          {/* Minimalist links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-600 font-medium">
            <a href="#showcase" className="hover:text-slate-900 transition-colors">
              Product Showcase
            </a>
            <a href="#features" className="hover:text-slate-900 transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">
              Pricing
            </a>
            <a href="#faqs" className="hover:text-slate-900 transition-colors">
              FAQ
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Privacy
            </a>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-600 font-medium">
            Powered by BX Technologies. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <Shield className="w-3.5 h-3.5 text-emerald-800" />
            <span>Secure 256-Bit SSL • WhatsApp Business Compatible</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
