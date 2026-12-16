import React from 'react';
import { BookOpen, ShieldCheck, Heart } from 'lucide-react';
import type { LegalTab } from './LegalModal';

interface FooterProps {
  onCheckoutClick: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export default function Footer({ onCheckoutClick, onOpenLegal }: FooterProps) {
  const handleLegalClick = (e: React.MouseEvent<HTMLAnchorElement>, tab: LegalTab) => {
    e.preventDefault();
    onOpenLegal(tab);
  };

  return (
    <footer className="bg-[#0F4C5C] text-[#FAF7F2] pt-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Closing CTA Box inside Footer */}
        <div className="bg-white/5 rounded-3xl p-8 sm:p-12 border border-white/10 mb-16 text-center max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-4">
            Apni Sehat Ko Sabse Aakhri Number Par Rakhna Band Karein.
          </h3>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6">
            Aapne saalon tak poore parivaar ki neend, khane aur sehat ka khayal rakha hai. Ab waqt hai khud ko samajhne ka, apni body ko support karne ka, aur bina dard ya dar ke apni life ke is naye phase ko enjoy karne ka.
          </p>
          <button
            onClick={onCheckoutClick}
            className="bg-[#C85A32] hover:bg-[#b04d2a] text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg transition-all cursor-pointer active:scale-95 inline-flex items-center gap-2"
          >
            <span>👉 Abhi Download Karein Menopause Decoded (32-Page Complete Edition) — ₹299</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <BookOpen className="w-5 h-5 text-amber-200" />
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-white">Menopause Decoded</span>
                <span className="block text-xs text-amber-200 tracking-wider">By Digital World</span>
              </div>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed max-w-md">
              Digital World creates research-backed, easy-to-follow digital resources designed specifically for Indian households—bridging everyday kitchen nutrition, joint-safe movement, and clear health awareness.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-3 text-left">
            <h4 className="font-serif font-bold text-amber-200 text-lg">Digital World</h4>
            <p className="text-sm text-stone-300">
              Published with 🇮🇳 pride for Indian women and families by <strong className="text-white">Digital World</strong>. Instant digital PDF delivery via Razorpay secure checkout.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Verified Secure Payment Gateway · Digital World</span>
            </div>
          </div>

        </div>

        {/* Educational Disclaimer, Legal Links & Copyright */}
        <div className="pt-8 text-xs text-stone-300 space-y-4">
          <p className="leading-relaxed">
            <strong className="text-amber-200">© 2026 Digital World. All Rights Reserved. Educational Disclaimer:</strong>{' '}
            Yeh digital guide sirf educational aur health awareness purpose ke liye hai aur kisi qualified gynaecologist ya physician ki medical advice, diagnosis ya treatment ka substitute nahi hai.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
            <p>© 2026 Digital World. All Rights Reserved.</p>

            <nav aria-label="Legal policies" className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-amber-100">
              <a
                href="#terms"
                onClick={(e) => handleLegalClick(e, 'terms')}
                className="hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap"
              >
                Terms &amp; Conditions
              </a>
              <span className="text-white/30" aria-hidden="true">·</span>
              <a
                href="#privacy"
                onClick={(e) => handleLegalClick(e, 'privacy')}
                className="hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </a>
              <span className="text-white/30" aria-hidden="true">·</span>
              <a
                href="#refund"
                onClick={(e) => handleLegalClick(e, 'refund')}
                className="hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap"
              >
                Refund Policy
              </a>
            </nav>

            <div className="flex items-center gap-1 text-stone-300">
              <span>Crafted by Digital World</span>
              <Heart className="w-3.5 h-3.5 text-[#C85A32] fill-current" />
              <span>for Indian Women</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
