import React, { useState } from 'react';
import { DEMO_TEMPLATES } from '../data/mockData';
import { 
  Send, 
  Check, 
  Plus, 
  Minus, 
  Sparkles, 
  MessageCircle, 
  ExternalLink,
  Lock,
  ArrowRight
} from 'lucide-react';
import { MenuvvLogo } from './MenuvvLogo';
import { MenuvvWord } from './MenuvvWord';

export const ProductPreview: React.FC = () => {
  const [activeTemplateIndex, setActiveTemplateIndex] = useState(0);
  const currentTemplate = DEMO_TEMPLATES[activeTemplateIndex];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(currentTemplate.defaultSelectedId);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['rush-48h']);
  const [customNote, setCustomNote] = useState<string>('Need this for our launch campaign next week!');
  const [showWhatsAppSentModal, setShowWhatsAppSentModal] = useState<boolean>(false);
  const [currencySymbol, setCurrencySymbol] = useState<string>('$');

  const handleSelectTemplate = (idx: number) => {
    setActiveTemplateIndex(idx);
    const tmpl = DEMO_TEMPLATES[idx];
    setSelectedServiceId(tmpl.defaultSelectedId);
    setQuantity(1);
    setSelectedAddons(tmpl.services[0].addons?.[0] ? [tmpl.services[0].addons[0].id] : []);
  };

  const activeService = currentTemplate.services.find(s => s.id === selectedServiceId) || currentTemplate.services[0];

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId) 
        : [...prev, addonId]
    );
  };

  const baseTotal = activeService.basePrice * quantity;
  const addonsTotal = (activeService.addons || [])
    .filter(addon => selectedAddons.includes(addon.id))
    .reduce((sum, addon) => sum + addon.price, 0);
  const grandTotal = baseTotal + addonsTotal;

  const generateWhatsAppMessage = () => {
    const selectedAddonObjs = (activeService.addons || []).filter(a => selectedAddons.includes(a.id));
    const addonLines = selectedAddonObjs.length > 0
      ? `\n*Selected Add-ons:*\n` + selectedAddonObjs.map(a => `• ${a.name} (+${currencySymbol}${a.price})`).join('\n')
      : '';
    
    return `👋 Hi ${currentTemplate.businessName}! I just configured an order on your Menuvv rate card:

📋 *Order Details:*
• *Service:* ${activeService.name} (Qty: ${quantity})
• *Base Price:* ${currencySymbol}${activeService.basePrice} ${activeService.unit || ''}${addonLines}

💰 *Estimated Total:* ${currencySymbol}${grandTotal}
${customNote ? `\n💬 *Note:* "${customNote}"` : ''}

Can you confirm availability to get started?`;
  };

  return (
    <section id="showcase" className="py-16 md:py-24 relative bg-[#FAFAFC] border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Product Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-display tracking-tight">
            See What Your Clients Experience
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clients tap your link, configure services with transparent calculations, and send a pre-filled quote straight to WhatsApp.
          </p>

          {/* Template Switcher Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">Try Niche:</span>
            {DEMO_TEMPLATES.map((tmpl, idx) => (
              <button
                key={tmpl.id}
                onClick={() => handleSelectTemplate(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTemplateIndex === idx
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span>{tmpl.categoryName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Window-framed browser mockup container */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          
          {/* Browser Window Header with subtle dots */}
          <div className="bg-slate-100/90 border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
            </div>

            {/* Simulated Address Bar */}
            <div className="flex-1 max-w-md bg-white border border-slate-200/90 rounded-lg px-3 py-1 text-xs text-slate-500 font-mono flex items-center justify-center gap-1.5 shadow-2xs">
              <Lock className="w-3 h-3 text-emerald-800" />
              <span className="text-slate-700">menu<span className="text-[#38B34A] font-bold">vv</span>.com/{currentTemplate.id}-rates</span>
            </div>

            {/* Currency selector */}
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-xs text-slate-700 shadow-2xs">
              <span className="text-slate-400 hidden sm:inline">Currency:</span>
              <select
                value={currencySymbol}
                onChange={(e) => setCurrencySymbol(e.target.value)}
                className="bg-transparent text-emerald-800 font-bold focus:outline-none cursor-pointer"
              >
                <option value="$">$ USD</option>
                <option value="€">€ EUR</option>
                <option value="£">£ GBP</option>
                <option value="₹">₹ INR</option>
                <option value="AED ">AED</option>
              </select>
            </div>
          </div>

          {/* Rate Card Content Interior */}
          <div className="p-4 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 bg-white">
            
            {/* Left: Service Selection */}
            <div className="md:col-span-7 space-y-4">
              {/* Profile Card */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <img
                  src={currentTemplate.avatar}
                  alt={currentTemplate.businessName}
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                    {currentTemplate.businessName}
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" title="Verified Business" />
                  </h3>
                  <p className="text-xs text-slate-500">
                    {currentTemplate.tagline}
                  </p>
                </div>
              </div>

              {/* Services List */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                  Choose a Service:
                </div>

                {currentTemplate.services.map((service) => {
                  const isSelected = service.id === selectedServiceId;
                  return (
                    <div
                      key={service.id}
                      onClick={() => {
                        setSelectedServiceId(service.id);
                        setQuantity(1);
                      }}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50/70 border-emerald-400 shadow-2xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <div
                            className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                              {service.name}
                              {service.isPopular && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wide">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-bold text-slate-900 font-mono text-base">
                            {currencySymbol}{service.basePrice}
                          </div>
                          <div className="text-[10px] text-slate-400">{service.unit}</div>
                        </div>
                      </div>

                      {/* Selected Expansion Controls */}
                      {isSelected && (
                        <div className="mt-3.5 pt-3 border-t border-emerald-200/70 space-y-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-700 font-medium">Quantity / Scope:</span>
                            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1 shadow-2xs">
                              <button
                                type="button"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center font-mono font-bold text-slate-900">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {service.addons && service.addons.length > 0 && (
                            <div className="space-y-1.5">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                                Recommended Add-ons:
                              </span>
                              {service.addons.map((addon) => {
                                const isAddonActive = selectedAddons.includes(addon.id);
                                return (
                                  <label
                                    key={addon.id}
                                    className={`flex items-center justify-between p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                                      isAddonActive
                                        ? 'bg-emerald-100/60 border-emerald-300 text-slate-900 font-medium'
                                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="checkbox"
                                        checked={isAddonActive}
                                        onChange={() => toggleAddon(addon.id)}
                                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-3.5 w-3.5 cursor-pointer"
                                      />
                                      <span>{addon.name}</span>
                                    </div>
                                    <span className="font-mono text-emerald-800 font-bold">
                                      +{currencySymbol}{addon.price}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          )}

                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">
                              Special Instructions / Scope Notes:
                            </label>
                            <input
                              type="text"
                              value={customNote}
                              onChange={(e) => setCustomNote(e.target.value)}
                              placeholder="Any specific instructions..."
                              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live Quote Totals & Send to WhatsApp */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4">
              
              {/* Calculation Summary Card */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Quote Summary
                    </span>
                    <span className="text-[11px] text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                      Live Calculated
                    </span>
                  </div>

                  <div className="py-3.5 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>{activeService.name} (x{quantity})</span>
                      <span className="font-mono font-semibold text-slate-900">{currencySymbol}{baseTotal}</span>
                    </div>

                    {selectedAddons.length > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Selected Add-ons ({selectedAddons.length})</span>
                        <span className="font-mono font-semibold text-emerald-800">+{currencySymbol}{addonsTotal}</span>
                      </div>
                    )}

                    <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                      <span className="text-sm font-bold text-slate-900">Total Price:</span>
                      <span className="text-3xl font-extrabold font-mono text-slate-950">
                        {currencySymbol}{grandTotal}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  {/* Send to WhatsApp Button */}
                  <button
                    id="preview-send-whatsapp-btn"
                    onClick={() => setShowWhatsAppSentModal(true)}
                    className="w-full mt-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    <span>Send to WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-center text-slate-500 mt-2">
                    Generates clean itemized order into WhatsApp chat.
                  </p>
                </div>
              </div>

              {/* Simulated Inbound WhatsApp Bubble */}
              <div className="p-3.5 rounded-xl bg-[#EFEAE2] border border-slate-200 text-xs shadow-inner">
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-slate-300/60 text-[11px] text-slate-600 font-semibold">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-800" />
                  <span>Incoming Order Message Preview:</span>
                </div>

                <div className="bg-white text-slate-800 p-2.5 rounded-lg rounded-tl-none shadow-xs font-sans text-xs leading-relaxed whitespace-pre-line border border-slate-200">
                  {generateWhatsAppMessage()}
                  <div className="text-[10px] text-slate-400 text-right mt-1">12:45 PM ✓✓</div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Modal for Testing WhatsApp */}
        {showWhatsAppSentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="max-w-md w-full rounded-2xl bg-white border border-slate-200 p-6 shadow-2xl text-left">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 mb-3.5">
                <Send className="w-5 h-5 fill-current" />
              </div>

              <h3 className="text-xl font-bold text-slate-950 font-display">
                Ready to Send to WhatsApp
              </h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                When your client clicks this button, <MenuvvWord /> opens WhatsApp with this structured order already prepared:
              </p>

              <div className="mt-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-line max-h-48 overflow-y-auto">
                {generateWhatsAppMessage()}
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  onClick={() => {
                    const encoded = encodeURIComponent(generateWhatsAppMessage());
                    window.open(`https://wa.me/?text=${encoded}`, '_blank');
                    setShowWhatsAppSentModal(false);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Test Real WhatsApp</span>
                </button>

                <button
                  onClick={() => setShowWhatsAppSentModal(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
