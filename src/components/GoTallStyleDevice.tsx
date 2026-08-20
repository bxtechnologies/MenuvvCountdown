import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Plus, 
  Minus, 
  Sparkles, 
  Sliders,
  Smartphone
} from 'lucide-react';
import { MenuvvLogo } from './MenuvvLogo';

interface GoTallStyleDeviceProps {
  onClaim: () => void;
}

export const GoTallStyleDevice: React.FC<GoTallStyleDeviceProps> = ({ onClaim }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'customize'>('preview');
  
  // Customizer state
  const [businessName, setBusinessName] = useState('Apex Creative');
  const [tagline, setTagline] = useState('Digital Design & Branding Studio');
  const [serviceName, setServiceName] = useState('Brand Identity Package');
  const [servicePrice, setServicePrice] = useState(250);
  const [currency, setCurrency] = useState('$');

  // Interactive selection state
  const [quantity, setQuantity] = useState(1);
  const [addonRush, setAddonRush] = useState(true);
  const [addonSource, setAddonSource] = useState(false);
  const [addonSocial, setAddonSocial] = useState(true);
  const [showWhatsAppSent, setShowWhatsAppSent] = useState(false);

  const rushPrice = 45;
  const socialPrice = 50;

  const calculatedTotal = (servicePrice * quantity) + 
    (addonRush ? rushPrice : 0) + 
    (addonSource ? 30 : 0) + 
    (addonSocial ? socialPrice : 0);

  const handleSimulateWhatsApp = () => {
    setShowWhatsAppSent(true);
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto flex flex-col items-center">
      
      {/* Device Mode Switcher (GoTall inspired pills, responsive) */}
      <div className="flex items-center gap-1 p-1 bg-slate-900/85 border border-slate-800/90 rounded-full mb-4 backdrop-blur-xl shadow-lg w-full max-w-[340px] justify-center">
        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-1.5 px-3 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[38px] ${
            activeTab === 'preview'
              ? 'bg-[#38B34A] text-slate-950 shadow-md shadow-[#38B34A]/25 font-extrabold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Client App View</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('customize')}
          className={`flex-1 py-1.5 px-3 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[38px] ${
            activeTab === 'customize'
              ? 'bg-[#38B34A] text-slate-950 shadow-md shadow-[#38B34A]/25 font-extrabold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Edit Rate Card</span>
        </button>
      </div>

      {/* Futuristic Floating Smartphone Container */}
      <div className="relative w-full rounded-[34px] sm:rounded-[38px] p-2 sm:p-2.5 bg-gradient-to-b from-slate-700/50 via-slate-800/40 to-slate-900/70 border border-slate-700/60 shadow-2xl backdrop-blur-2xl">
        
        {/* Dynamic Island / Top Notch */}
        <div className="absolute top-3.5 sm:top-4 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-3.5 sm:h-4 bg-slate-950 rounded-full z-30 flex items-center justify-end px-2">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#38B34A] animate-pulse" />
        </div>

        {/* Screen Bezel */}
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-slate-950 border border-slate-800/80 overflow-hidden text-slate-100 flex flex-col justify-between pt-6 pb-4 px-3 sm:px-4 min-h-[450px]">
          
          {/* Subtle screen shine */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#38B34A]/10 rounded-full blur-2xl pointer-events-none" />

          {activeTab === 'preview' ? (
            /* Live Rate Card Preview Mode */
            <div className="space-y-3 flex-1 flex flex-col justify-between">
              
              {/* Profile Bar */}
              <div className="flex items-center gap-2.5 sm:gap-3 pb-2.5 border-b border-slate-800/80">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#38B34A]/20 border border-[#38B34A]/40 flex items-center justify-center p-1 shrink-0 shadow-inner">
                  <MenuvvLogo size="sm" showText={false} />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-1.5 truncate">
                    {businessName}
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38B34A] inline-block shrink-0" />
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">{tagline}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[9px] sm:text-[10px] font-mono text-[#38B34A] font-bold shrink-0">
                  {currency} RATES
                </span>
              </div>

              {/* Service Item (Active) */}
              <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-900/90 border border-[#38B34A]/40 shadow-sm space-y-2 text-left">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      {serviceName}
                      <span className="px-1.5 py-0.2 rounded bg-[#38B34A]/20 text-[#38B34A] text-[9px] font-bold uppercase">
                        Active
                      </span>
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                      Includes concept discovery, revisions & final delivery.
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs sm:text-sm font-mono font-black text-[#38B34A]">
                      {currency}{servicePrice}
                    </div>
                  </div>
                </div>

                {/* Quantity adjuster */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-400 text-[10px] sm:text-[11px]">Quantity / Units:</span>
                  <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-5 h-5 rounded text-slate-400 hover:bg-slate-800 flex items-center justify-center cursor-pointer text-xs"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-4 text-center font-mono font-bold text-xs text-white">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-5 h-5 rounded text-slate-400 hover:bg-slate-800 flex items-center justify-center cursor-pointer text-xs"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Addons List */}
              <div className="space-y-1 text-left">
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 px-1">
                  Select Add-ons:
                </div>
                
                <div className="grid grid-cols-1 gap-1.5">
                  <label className={`flex items-center justify-between p-2 rounded-xl border text-[11px] sm:text-xs cursor-pointer transition-colors ${
                    addonRush ? 'bg-[#38B34A]/10 border-[#38B34A]/50 text-white font-semibold' : 'bg-slate-900/60 border-slate-800/80 text-slate-400'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addonRush}
                        onChange={() => setAddonRush(!addonRush)}
                        className="rounded border-slate-700 text-[#38B34A] focus:ring-[#38B34A] h-3.5 w-3.5"
                      />
                      <span>⚡ 24h Priority Turnaround</span>
                    </div>
                    <span className="font-mono text-[#38B34A] font-bold">+{currency}{rushPrice}</span>
                  </label>

                  <label className={`flex items-center justify-between p-2 rounded-xl border text-[11px] sm:text-xs cursor-pointer transition-colors ${
                    addonSocial ? 'bg-[#38B34A]/10 border-[#38B34A]/50 text-white font-semibold' : 'bg-slate-900/60 border-slate-800/80 text-slate-400'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addonSocial}
                        onChange={() => setAddonSocial(!addonSocial)}
                        className="rounded border-slate-700 text-[#38B34A] focus:ring-[#38B34A] h-3.5 w-3.5"
                      />
                      <span>📱 Social Media Formats</span>
                    </div>
                    <span className="font-mono text-[#38B34A] font-bold">+{currency}{socialPrice}</span>
                  </label>
                </div>
              </div>

              {/* Live Calculated Total & WhatsApp Action */}
              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <div className="flex items-baseline justify-between px-1">
                  <span className="text-[11px] sm:text-xs text-slate-400">Total Calculated Quote:</span>
                  <motion.span 
                    key={calculatedTotal}
                    initial={{ scale: 1.15, color: '#38B34A' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="text-xl sm:text-2xl font-black font-mono tracking-tight"
                  >
                    {currency}{calculatedTotal}
                  </motion.span>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateWhatsApp}
                  className="w-full py-2.5 px-3.5 rounded-xl bg-[#38B34A] hover:bg-[#2ea03f] text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#38B34A]/25 transition-all cursor-pointer active:scale-98 min-h-[42px]"
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-slate-950" />
                  <span>Send Quote to WhatsApp</span>
                </button>

                {/* Animated WhatsApp Message Bubble */}
                <AnimatePresence>
                  {showWhatsAppSent && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: 5 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-2.5 rounded-xl bg-[#0b141a] border border-[#1f2c34] text-[10px] sm:text-[11px] text-slate-200 shadow-xl text-left"
                    >
                      <div className="flex items-center justify-between text-[10px] text-[#38B34A] font-bold pb-1 mb-1 border-b border-slate-800">
                        <span>✓ Ready in WhatsApp Chat:</span>
                        <span className="text-slate-500">Just Now</span>
                      </div>
                      <p className="whitespace-pre-line font-sans leading-relaxed text-slate-300">
                        👋 Hi {businessName}! Order config:
                        • {serviceName} (Qty: {quantity})
                        {addonRush ? `• +Rush Turnaround (+${currency}${rushPrice})\n` : ''}
                        {addonSocial ? `• +Social Assets (+${currency}${socialPrice})\n` : ''}
                        💰 *Total: {currency}{calculatedTotal}*
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          ) : (
            /* Interactive Sandbox Mode */
            <div className="space-y-2.5 text-left flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-slate-800 text-xs font-bold text-[#38B34A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Configure Your Rate Card:</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <label className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Business / Studio Name:
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#38B34A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Your Primary Service:
                    </label>
                    <input
                      type="text"
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#38B34A]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Base Price:
                      </label>
                      <input
                        type="number"
                        value={servicePrice}
                        onChange={(e) => setServicePrice(Number(e.target.value) || 0)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#38B34A]"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Currency Symbol:
                      </label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-[#38B34A] font-bold focus:outline-none"
                      >
                        <option value="$">$ USD</option>
                        <option value="€">€ EUR</option>
                        <option value="£">£ GBP</option>
                        <option value="₹">₹ INR</option>
                        <option value="AED ">AED</option>
                        <option value="A$">A$ AUD</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#38B34A] hover:bg-[#2ea03f] text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md min-h-[40px]"
                >
                  <span>Preview in Rate Card Mockup →</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
