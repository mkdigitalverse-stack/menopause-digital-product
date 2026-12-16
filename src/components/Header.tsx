import React from 'react';
import { BookOpen, ShieldCheck } from 'lucide-react';

export default function Header({ onCheckoutClick }: { onCheckoutClick: () => void }) {
  return (
    <header className="bg-[#FAF7F2]/90 backdrop-blur-md border-b border-stone-200 sticky top-[37px] sm:top-[41px] z-40 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a href="#" className="flex items-center gap-2.5 text-stone-900 group">
          <div className="w-9 h-9 rounded-lg bg-[#0F4C5C] flex items-center justify-center text-white shadow-xs group-hover:bg-[#0d3f4c] transition-colors">
            <BookOpen className="w-5 h-5 text-amber-200" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg tracking-tight text-[#0F4C5C]">Menopause Decoded</span>
            <span className="text-[10px] uppercase tracking-wider text-stone-500 font-medium">By Digital World</span>
          </div>
        </a>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-600">
          <a href="#symptoms" className="hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0">Symptoms</a>
          <a href="#mistakes" className="hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0">Mistakes</a>
          <a href="#curriculum" className="hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0">What's Inside</a>
          <a href="#testimonials" className="hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0">Reviews</a>
          <a href="#faq" className="hover:text-[#0F4C5C] transition-colors whitespace-nowrap shrink-0">FAQ</a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Instant PDF Access</span>
          </div>
          <button
            onClick={onCheckoutClick}
            className="bg-[#C85A32] hover:bg-[#b04d2a] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Guide @ ₹299
          </button>
        </div>
      </div>
    </header>
  );
}
