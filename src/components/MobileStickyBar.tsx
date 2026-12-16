import React, { useState, useEffect } from 'react';
import { Download, Sparkles } from 'lucide-react';

export default function MobileStickyBar({ onCheckoutClick }: { onCheckoutClick: () => void }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0F4C5C]/95 backdrop-blur-md border-t border-white/10 p-3 sm:hidden shadow-2xl flex items-center justify-between gap-3 animate-fadeIn">
      <div>
        <div className="flex items-center gap-1.5 text-xs text-amber-200 font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Launch Price</span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="font-serif font-bold text-2xl text-white">₹299</span>
          <span className="text-xs text-stone-300 line-through">₹999</span>
        </div>
      </div>

      <button
        onClick={onCheckoutClick}
        className="bg-[#C85A32] hover:bg-[#b04d2a] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg flex items-center gap-2 active:scale-95 transition-transform"
      >
        <Download className="w-4 h-4" />
        <span>Download Now</span>
      </button>
    </div>
  );
}
