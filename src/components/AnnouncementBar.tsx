import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
  onClaim: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onClaim }) => {
  return (
    <aside
      id="top-announcement-bar"
      aria-label="Announcement"
      onClick={onClaim}
      className="w-full bg-slate-900 text-white text-xs sm:text-sm font-medium py-2 px-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-800 transition-colors border-b border-slate-800 select-none group"
    >
      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
        <Sparkles className="w-3.5 h-3.5" />
        🚀 Official Founder's Launch:
      </span>
      <span className="text-slate-200 group-hover:text-white transition-colors">
        $1 Trial Available Now
      </span>
      <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
    </aside>
  );
};
