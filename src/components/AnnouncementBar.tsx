import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function AnnouncementBar({ onCheckoutClick }: { onCheckoutClick: () => void }) {
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="bg-[#0F4C5C] text-[#FAF7F2] border-b border-white/10 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs md:text-[13px] font-medium">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
          <span className="leading-snug">
            <strong className="text-amber-200 font-semibold">🔥 LAUNCH DEAL:</strong>{' '}
            Menopause Decoded sirf <strong className="text-white font-semibold">₹299</strong>{' '}
            <span className="text-emerald-200">(Save ₹500)</span>
            <span className="mx-1.5 text-white/40" aria-hidden="true">•</span>
            <span>Offer Ends Tonight:</span>
          </span>
          <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold text-amber-200 tabular-nums shrink-0">
            <Clock className="w-3.5 h-3.5 text-amber-200 shrink-0" />
            <span>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        <span className="hidden sm:inline-block h-4 w-px bg-white/20" aria-hidden="true" />

        <button
          onClick={onCheckoutClick}
          className="bg-[#C85A32] hover:bg-[#b04d2a] text-white px-3.5 py-1 rounded-md text-xs font-semibold transition-colors shadow-xs cursor-pointer whitespace-nowrap shrink-0"
        >
          Claim ₹299 Offer
        </button>
      </div>
    </div>
  );
}
