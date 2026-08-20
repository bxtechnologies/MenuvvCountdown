import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Check, 
  Sparkles, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Plus,
  Minus
} from 'lucide-react';
import { MenuvvLogo } from './MenuvvLogo';

interface InteractiveLiveCardProps {
  onClaim: () => void;
}

export const InteractiveLiveCard: React.FC<InteractiveLiveCardProps> = ({ onClaim }) => {
  const [selectedService, setSelectedService] = useState<'brand' | 'photo' | 'web'>('brand');
  const [hasRushDelivery, setHasRushDelivery] = useState(true);
  const [hasSourceFiles, setHasSourceFiles] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showWaPreview, setShowWaPreview] = useState(false);

  const services = {
    brand: { name: 'Brand Identity & Logo', price: 180, tag: 'Most Popular' },
    photo: { name: 'Commercial Photo Shoot', price: 240, tag: 'Studio Ready' },
    web: { name: 'Custom Landing Page', price: 380, tag: 'High Converting' }
  };

  const current = services[selectedService];
  const basePrice = current.price * quantity;
  const rushPrice = hasRushDelivery ? 40 : 0;
  const sourcePrice = hasSourceFiles ? 25 : 0;
  const totalPrice = basePrice + rushPrice + sourcePrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="relative w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 p-5 sm:p-6 shadow-xl shadow-slate-200/40 flex flex-col justify-between"
    >
      {/* Top Card Header */}
      <div>
        <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <MenuvvLogo size="sm" showText={false} />
            <div>
              <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                Studio Rate Card
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
              </div>
              <div className="text-[11px] text-slate-500">Live Client View Demo</div>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            Interactive
          </span>
        </div>

        {/* Service Selector Tabs */}
        <div className="space-y-1.5 mb-3">
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Select Service:
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(Object.keys(services) as Array<'brand' | 'photo' | 'web'>).map((key) => {
              const isSelected = selectedService === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedService(key)}
                  className={`p-2 rounded-xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-emerald-50/90 border-emerald-500/80 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-[11px] font-bold text-slate-900 truncate">
                    {services[key].name.split(' ')[0]}
                  </div>
                  <div className="text-xs font-mono font-extrabold text-slate-950 mt-0.5">
                    ${services[key].price}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Addons & Quantity Row */}
        <div className="space-y-2 mb-3 bg-slate-50/70 p-2.5 rounded-xl border border-slate-200/80">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium">Quantity / Scope:</span>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-5 h-5 rounded text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer text-xs"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-4 text-center font-mono font-bold text-xs text-slate-900">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-5 h-5 rounded text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer text-xs"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <label className={`flex items-center justify-between p-1.5 rounded-lg border text-[11px] cursor-pointer transition-colors ${
              hasRushDelivery ? 'bg-emerald-50 border-emerald-300 text-slate-900 font-medium' : 'bg-white border-slate-200 text-slate-600'
            }`}>
              <div className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasRushDelivery}
                  onChange={() => setHasRushDelivery(!hasRushDelivery)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 h-3 w-3"
                />
                <span>24h Rush</span>
              </div>
              <span className="font-mono font-bold text-emerald-800">+$40</span>
            </label>

            <label className={`flex items-center justify-between p-1.5 rounded-lg border text-[11px] cursor-pointer transition-colors ${
              hasSourceFiles ? 'bg-emerald-50 border-emerald-300 text-slate-900 font-medium' : 'bg-white border-slate-200 text-slate-600'
            }`}>
              <div className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasSourceFiles}
                  onChange={() => setHasSourceFiles(!hasSourceFiles)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 h-3 w-3"
                />
                <span>Source Files</span>
              </div>
              <span className="font-mono font-bold text-emerald-800">+$25</span>
            </label>
          </div>
        </div>
      </div>

      {/* Bottom Action & Calculation */}
      <div className="pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estimated Total</div>
            <div className="text-xs text-slate-500">{current.name} (x{quantity})</div>
          </div>
          <motion.div 
            key={totalPrice}
            initial={{ scale: 1.15, color: '#16a34a' }}
            animate={{ scale: 1, color: '#0f172a' }}
            className="text-2xl font-black font-mono tracking-tight"
          >
            ${totalPrice}
          </motion.div>
        </div>

        {/* WhatsApp Send Trigger */}
        <button
          type="button"
          onClick={() => setShowWaPreview(!showWaPreview)}
          className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-98 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
        >
          <Send className="w-4 h-4 fill-white" />
          <span>{showWaPreview ? 'Hide WhatsApp Message' : 'Simulate Send to WhatsApp'}</span>
        </button>

        {/* Animated Inbound WhatsApp Bubble */}
        <AnimatePresence>
          {showWaPreview && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2.5 p-2.5 rounded-xl bg-[#EFEAE2] border border-slate-200 text-[11px] overflow-hidden"
            >
              <div className="bg-white text-slate-800 p-2 rounded-lg rounded-tl-none shadow-2xs font-sans whitespace-pre-line leading-relaxed border border-slate-200">
                💬 *Incoming WhatsApp Quote:*
                • {current.name} (Qty: {quantity})
                {hasRushDelivery ? '• +24h Rush Delivery ($40)\n' : ''}
                {hasSourceFiles ? '• +Source Files Package ($25)\n' : ''}
                💰 *Total: ${totalPrice}*
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
