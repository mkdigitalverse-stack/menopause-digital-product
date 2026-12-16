import React from 'react';
import { CheckCircle2, ShieldCheck, Star, ArrowRight, Download, Award, Sparkles, Lock } from 'lucide-react';

export default function Hero({ onCheckoutClick }: { onCheckoutClick: () => void }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#FAF7F2] via-[#f7f2ea] to-[#f0e9dd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Row: Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* Left Column: Text & Value Proposition (Eyebrow, Headline, Sub-headline, 3 Benefit Bullets) */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6EFEA] text-[#0F4C5C] text-xs font-semibold tracking-wide border border-emerald-200/80 shadow-2xs">
              <Award className="w-4 h-4 text-[#C85A32]" />
              <span>🇮🇳 SPECIALLY WRITTEN FOR INDIAN WOMEN (AGES 38–55+) & THEIR FAMILIES</span>
            </div>

            {/* Main Headline */}
            <h1 className="w-full">
              <span className="block text-lg sm:text-xl font-sans font-semibold text-[#0F4C5C] tracking-tight mb-2">
                Kya Aapki Body Bina Bataye Badal Rahi Hai?
              </span>
              <span className="flex flex-wrap items-center gap-2 my-3 font-sans">
                <span className="bg-amber-100/90 text-amber-950 border border-amber-300 px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                  🦴 Knee Pain
                </span>
                <span className="bg-teal-100/80 text-teal-950 border border-teal-300 px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                  ⏰ 3 AM Sleep Break
                </span>
                <span className="bg-rose-100/80 text-rose-950 border border-rose-300 px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                  💢 Achanak Gussa
                </span>
              </span>
              <span className="block font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2933] leading-[1.15] mt-2">
                Ab{' '}
                <span className="text-[#C85A32] underline decoration-[#C85A32]/40 decoration-4 underline-offset-4">
                  "Adjust Karo"
                </span>{' '}
                Kehna Band Karein!
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-normal">
              Bina crash dieting, bina mehenge imported supplements, aur bina kisi jhoote "miracle cure" ke—samajhiye Perimenopause aur Menopause ka poora sach. Is 32-page complete Indian guide mein aapko milega: Joint & Back Pain ka solution, Indian Thali Meal Plan, Knee-Safe Yoga, aur Doctor ke saamne rakhne wale Printable Trackers.
            </p>

            {/* 3 Benefit Bullets */}
            <div className="space-y-3.5 w-full pt-1">
              {[
                {
                  title: "Asli Wajah Samjhein",
                  desc: "India mein menopause jaldi (46–48 ki age mein) kyun aata hai aur kaunse blood tests karwana zaroori hai."
                },
                {
                  title: "Ghutno Aur Kamar Dard Se Rahat",
                  desc: "Falling oestrogen, Vitamin D aur muscle loss ka connection + safe ghar-baithe exercises."
                },
                {
                  title: "100% Indian Kitchen Friendly",
                  desc: "Dal, roti, ragi, sattu, alsi, til aur dahi se banne wala practical nutrition plan."
                }
              ].map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/90 p-3.5 rounded-xl border border-stone-200 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong className="text-stone-900 font-bold">✅ {bullet.title}:</strong> <span className="text-stone-700">{bullet.desc}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Visual Showcase (Ebook Cover Mockup Container) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            <div className="relative w-full max-w-md bg-white p-5 sm:p-6 rounded-3xl shadow-xl border border-stone-200/90 group hover:shadow-2xl transition-all">
              
              {/* Floating Badge */}
              <div className="absolute -top-3.5 -right-3.5 z-20 bg-[#C85A32] text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 animate-bounce">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>32 Pages • Instant PDF • Indian Edition</span>
              </div>

              {/* Book Cover Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border border-stone-100 bg-stone-900">
                <img
                  src="/assets/aistudio/Menopause_Decoded___The_Complete_Indian_Woman_s_Guide.pdf_fbec268e.jpeg"
                  alt="Menopause Decoded Ebook Cover"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider bg-[#0F4C5C] px-2.5 py-1 rounded font-semibold text-amber-200 shadow-xs">Complete Indian Edition</span>
                  <h3 className="font-serif font-bold text-xl mt-1.5 drop-shadow-sm">Menopause Decoded</h3>
                  <p className="text-xs text-stone-200 font-medium">By Digital World</p>
                </div>
              </div>

              {/* Rating Footer */}
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                  <span className="font-bold text-stone-800 ml-1">4.9 / 5.0</span>
                </div>
                <span className="font-semibold text-[#0F4C5C]">1,420+ Verified Readers</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Action Zone (Directly Below the Image / Hero Split) */}
        <div className="mt-10 sm:mt-12 max-w-3xl mx-auto text-center bg-white p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-[#C85A32]/30">
          
          <button
            onClick={onCheckoutClick}
            className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4.5 sm:py-5 px-8 rounded-2xl font-bold text-lg sm:text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95 group"
          >
            <Download className="w-6 h-6 animate-bounce" />
            <span>👉 Abhi Download Karein — Sirf ₹299 (62% OFF)</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Razorpay/UPI Trust Micro-Line */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Safe UPI, GPay, PhonePe & Card Checkout (Razorpay)</span>
            </div>
            <span className="text-stone-300">•</span>
            <span>📚 32 Pages • 5 Parts • 23 Chapters</span>
            <span className="text-stone-300">•</span>
            <span>👨‍👩‍👧‍👦 Family Guide Included</span>
          </div>

        </div>

      </div>
    </section>
  );
}
