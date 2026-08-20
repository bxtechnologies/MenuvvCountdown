import React, { useState, useEffect } from 'react';
import { Flame, Clock } from 'lucide-react';

interface CountdownTimerProps {
  compact?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ compact = false }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 2,
    hours: 14,
    minutes: 48,
    seconds: 22
  });

  useEffect(() => {
    const storageKey = 'menuvv_launch_deadline_v2';
    let targetTime = sessionStorage.getItem(storageKey);
    
    if (!targetTime) {
      const deadline = new Date(Date.now() + (2 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (48 * 60 * 1000));
      targetTime = deadline.toISOString();
      sessionStorage.setItem(storageKey, targetTime);
    }

    const calculateTimeLeft = () => {
      const difference = new Date(targetTime!).getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pad = (num: number) => num.toString().padStart(2, '0');

  if (compact) {
    return (
      <div id="compact-countdown" className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full shadow-xs">
        <Clock className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
        <span>
          {pad(timeLeft.days)}d : {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
        </span>
      </div>
    );
  }

  return (
    <div id="hero-countdown-container" className="w-full max-w-lg mx-auto">
      <div className="relative rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              $1 Launch Deal Closes In
            </span>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            <span className="text-emerald-800 font-bold">18 / 100</span> Spots Remaining
          </div>
        </div>

        {/* 4-box grid: Days | Hours | Minutes | Seconds inside bg-slate-50 border border-slate-200 */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
          {[
            { label: 'DAYS', value: pad(timeLeft.days) },
            { label: 'HOURS', value: pad(timeLeft.hours) },
            { label: 'MINUTES', value: pad(timeLeft.minutes) },
            { label: 'SECONDS', value: pad(timeLeft.seconds) },
          ].map((item, idx) => (
            <div
              key={idx}
              id={`timer-unit-${item.label.toLowerCase()}`}
              className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 shadow-2xs group hover:bg-slate-100/70 hover:border-slate-300 transition-colors"
            >
              <span className="font-mono text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {item.value}
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-wider text-slate-500 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Allocation Bar */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
          <span>Allocation:</span>
          <div className="flex-1 max-w-[200px] bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200/80">
            <div 
              className="bg-emerald-500 h-full rounded-full w-[82%]"
              title="82% Claimed"
            />
          </div>
          <span className="font-mono font-bold text-emerald-800">82% Claimed</span>
        </div>
      </div>
    </div>
  );
};
