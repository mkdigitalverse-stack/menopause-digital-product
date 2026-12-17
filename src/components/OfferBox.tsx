import React, { useState, useEffect } from 'react';
import { Download, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

const COPIES_STORAGE_KEY = 'md_copies_left';
const DEFAULT_COPIES = 37;
const MIN_COPIES = 19;

export default function OfferBox({ onCheckoutClick }: { onCheckoutClick: () => void }) {
  const [copiesLeft, setCopiesLeft] = useState<number>(() => {
    if (typeof window === 'undefined') return DEFAULT_COPIES;
    const saved = window.localStorage.getItem(COPIES_STORAGE_KEY);
    const parsed = saved ? Number.parseInt(saved, 10) : NaN;
    if (!Number.isFinite(parsed) || parsed < MIN_COPIES || parsed > DEFAULT_COPIES) {
      return DEFAULT_COPIES;
    }
    return parsed;
  });

  useEffect(() => {
    window.localStorage.setItem(COPIES_STORAGE_KEY, String(copiesLeft));
  }, [copiesLeft]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCopiesLeft((prev) => (prev > MIN_COPIES ? prev - 1 : prev));
    }, 40000);
    return () => clearInterval(timer);
  }, []);

  const valueItems = [
    { name: "Menopause Decoded — Complete 32-Page Digital Edition (PDF)", value: "₹499" },
    { name: "North & South Indian Menopause Thali & Weekly Yoga Schedule", value: "₹199" },
    { name: "Printable Doctor Visit Sheet, 8-Test Checklist & Symptom Tracker", value: "₹199" },
    { name: "Bonus Chapter 20: Special Guide for Husbands & Family", value: "₹99" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Highlighted Border Card */}
        <div className="bg-gradient-to-b from-[#FAF7F2] to-[#f3ede1] rounded-3xl p-8 sm:p-12 border-2 border-[#C85A32] shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 bg-[#C85A32] text-white px-6 py-2 rounded-bl-2xl text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-sm tabular-nums">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Launch Offer Alert: Only {copiesLeft} Copies Left at ₹299</span>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
              Ek Doctor Consultation Ya Painkiller Box Se Bhi Kam Keemat Mein
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933] mt-2">
              Poori Zindagi Ki Clarity — Sirf ₹299
            </h2>
            <p className="mt-3 text-stone-600 text-base sm:text-lg leading-relaxed">
              Sochiye: Single specialist consultation ₹800–₹1500, random supplements ₹2000+/month. Aaj aapko mil raha hai sab kuch sirf ek choti si launch price par!
            </p>
          </div>

          {/* Value Breakdown List */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 mb-8 shadow-inner">
            <h3 className="font-serif font-bold text-lg text-[#0F4C5C] mb-4 pb-3 border-b border-stone-100 flex items-center justify-between">
              <span>🎁 Aapko Abhi Kya Milega:</span>
              <span className="text-xs font-sans text-stone-500 font-normal">Total Value: <span className="line-through">₹996</span></span>
            </h3>

            <div className="space-y-3.5">
              {valueItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm sm:text-base">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-stone-800 font-medium">{item.name}</span>
                  </div>
                  <span className="text-stone-500 font-mono line-through text-xs sm:text-sm">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between bg-[#E6EFEA] -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 p-6 rounded-b-2xl gap-4 text-center sm:text-left">
              <div>
                <span className="text-xs text-stone-600 block uppercase tracking-wider font-semibold">Special Launch Price (First 500 Buyers)</span>
                <div className="flex items-baseline justify-center sm:justify-start gap-2 mt-0.5">
                  <span className="font-serif font-bold text-3xl sm:text-4xl text-[#C85A32]">₹299</span>
                  <span className="text-xs text-stone-500 line-through">₹799 (Regular)</span>
                </div>
              </div>
              <div className="text-center sm:text-right">
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200">
                  All Inclusive • No Hidden Charges
                </span>
              </div>
            </div>
          </div>

          {/* Primary CTA Button */}
          <div className="space-y-4 text-center">
            <button
              onClick={onCheckoutClick}
              className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 sm:py-5 px-8 rounded-2xl font-bold text-lg sm:text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95 group"
            >
              <Download className="w-6 h-6 animate-bounce" />
              <span>🚀 Haan! Mujhe Menopause Decoded Chahiye — ₹299</span>
            </button>

            {/* Payment Trust & Icons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-stone-600 pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant Download via UPI / GPay / PhonePe / Card</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
