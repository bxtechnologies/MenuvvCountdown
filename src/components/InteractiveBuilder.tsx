import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, ExternalLink, ArrowRight, Share2, Copy, Check } from 'lucide-react';

interface CustomService {
  id: string;
  name: string;
  price: number;
  unit: string;
}

interface InteractiveBuilderProps {
  onClaimOffer: () => void;
}

export const InteractiveBuilder: React.FC<InteractiveBuilderProps> = ({ onClaimOffer }) => {
  const [businessName, setBusinessName] = useState('My Studio Services');
  const [services, setServices] = useState<CustomService[]>([
    { id: '1', name: 'Standard Service Session', price: 99, unit: 'per session' },
    { id: '2', name: 'Premium Package + Consultation', price: 180, unit: 'package' },
  ]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [copied, setCopied] = useState(false);

  const addService = () => {
    if (!newName.trim() || !newPrice) return;
    setServices([
      ...services,
      {
        id: Date.now().toString(),
        name: newName.trim(),
        price: Number(newPrice) || 0,
        unit: 'per order'
      }
    ]);
    setNewName('');
    setNewPrice('');
  };

  const removeService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 md:py-20 relative bg-[#0B111D] border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-display">
            Test Creating Your Own Rate Card in 30 Seconds
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Type your services below to see how clean your client rate card will look.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0E1626] border border-white/10 p-5 sm:p-7 rounded-3xl shadow-xl">
          {/* Left: Input Simulator */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Your Business or Service Name:
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Acme Web & Brand Agency"
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Add a Service:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Service Name (e.g. Logo Design)"
                  className="flex-1 bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  onKeyDown={(e) => e.key === 'Enter' && addService()}
                />
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="$ Price"
                  className="w-24 bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs sm:text-sm font-mono text-white focus:outline-none focus:border-emerald-500/50"
                  onKeyDown={(e) => e.key === 'Enter' && addService()}
                />
                <button
                  type="button"
                  onClick={addService}
                  className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Added Services list */}
            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Current Services ({services.length}):
              </span>
              {services.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-white/5 text-xs text-white"
                >
                  <span className="font-medium truncate pr-2">{item.name}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-emerald-400 font-bold">${item.price}</span>
                    <button
                      onClick={() => removeService(item.id)}
                      className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Instant Rendered Result */}
          <div className="lg:col-span-6 flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-emerald-500/30">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>Live Generated Rate Card</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  menu<span className="text-[#38B34A] font-bold">vv</span>.com/{businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'studio'}
                </span>
              </div>

              <h4 className="font-bold text-white text-base mb-1 font-display">
                {businessName || 'Your Business Name'}
              </h4>
              <p className="text-[11px] text-slate-400 mb-3">
                Select a service to calculate quote & send to WhatsApp:
              </p>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {services.map((s, idx) => (
                  <div
                    key={s.id}
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${
                      idx === 0
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-white'
                        : 'bg-slate-900/60 border-white/5 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white">{s.name}</div>
                      <div className="text-[10px] text-slate-400">{s.unit}</div>
                    </div>
                    <span className="font-mono text-emerald-400 font-bold text-sm">
                      ${s.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <button
                onClick={onClaimOffer}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <span>Deploy This Rate Card for $1 Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
