import React, { useState, useEffect } from 'react';
import { Download, Sparkles, CheckCircle2, Zap, Smartphone, Lock, HelpCircle, Star } from 'lucide-react';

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

  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes countdown

  useEffect(() => {
    window.localStorage.setItem(COPIES_STORAGE_KEY, String(copiesLeft));
  }, [copiesLeft]);

  useEffect(() => {
    const copyTimer = setInterval(() => {
      setCopiesLeft((prev) => (prev > MIN_COPIES ? prev - 1 : prev));
    }, 40000);
    return () => clearInterval(copyTimer);
  }, []);

  useEffect(() => {
    const countdownTimer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdownTimer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const valueItems = [
    { name: "Menopause Decoded — Complete 32-Page Digital Edition (PDF)", value: "₹499" },
    { name: "North & South Indian Menopause Thali & Weekly Yoga Schedule", value: "₹199" },
    { name: "Printable Doctor Visit Sheet, 8-Test Checklist & Symptom Tracker", value: "₹199" },
    { name: "Bonus Chapter 20: Special Guide for Husbands & Family", value: "₹99" }
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How will I receive the eBook after payment?",
      a: "Immediately after your UPI/card payment is completed, you'll see a direct Download PDF button on screen, and a copy of the link + invoice is sent to your email right away."
    },
    {
      q: "Can I read it on my phone or print it?",
      a: "Yes. The PDF is formatted cleanly for comfortable reading on mobile phones, tablets, and laptops, and the trackers/checklists are printable on standard A4 paper."
    },
    {
      q: "What if my UPI payment fails or I don't receive the email?",
      a: "Check your Spam/Promotions folder first. If you still don't see it or were charged twice, simply reply to your confirmation email with your transaction ID and Team Digital World will send your copy manually within 24–48 hours."
    }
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

          {/* 10-Minute Checkout Reservation Timer (Top of Checkout Card) */}
          <div className="bg-[#FAF7F2] border border-[#C85A32]/30 rounded-xl p-3.5 mb-6 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#1F2933]">
            <span className="text-lg">⏳</span>
            <span>Your ₹299 Launch Offer copy is reserved for <span className="text-[#C85A32] font-mono font-bold">{formatTime(timeLeft)}</span> minutes.</span>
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
          <div className="space-y-6 text-center">
            <button
              onClick={onCheckoutClick}
              className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 sm:py-5 px-8 rounded-2xl font-bold text-lg sm:text-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95 group"
            >
              <Download className="w-6 h-6 animate-bounce" />
              <span>🚀 Haan! Mujhe Menopause Decoded Chahiye — ₹299</span>
            </button>

            {/* Trust Badges + Testimonials + Checkout FAQ (Below Pay Button) */}
            <div className="space-y-6 pt-2">
              
              {/* Trust Strip (3 compact icon badges in a single responsive row) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white/80 p-4 rounded-xl border border-stone-200 text-xs text-stone-700 font-medium">
                <div className="flex items-center justify-center gap-2 text-center">
                  <Lock className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                  <span>Secure UPI, Card & NetBanking via Razorpay</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-center">
                  <Zap className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                  <span>Instant PDF Download on Screen + Email</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-center">
                  <Smartphone className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                  <span>Mobile, Tablet & Printable A4 Ready</span>
                </div>
              </div>

              {/* 2 Short Indian Buyer Testimonials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm relative">
                  <div className="flex items-center gap-1 text-amber-500 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 italic mb-2">
                    "Subah uthkar ghutno ki stiffness aur raat ki neend ke liye jo Indian kitchen swaps diye hain, unse 2 hafton mein farak feel hua. Worth much more than ₹299!"
                  </p>
                  <span className="text-xs font-bold text-[#0F4C5C]">— Sunita Sharma, 48, Jaipur</span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm relative">
                  <div className="flex items-center gap-1 text-amber-500 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 italic mb-2">
                    "Bought it for my mother and printed the 8-test blood decoder before her gynaecologist visit. Finally she felt heard and understood."
                  </p>
                  <span className="text-xs font-bold text-[#0F4C5C]">— Ananya Iyer, 31, Bengaluru</span>
                </div>
              </div>

              {/* Compact 3-Question Checkout FAQ */}
              <div className="bg-white rounded-xl border border-stone-200 p-5 text-left shadow-sm">
                <h4 className="font-serif font-bold text-sm text-[#0F4C5C] mb-3 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#C85A32]" />
                  <span>Frequently Asked Questions Before Checkout</span>
                </h4>
                <div className="space-y-3">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="border-b border-stone-100 pb-2.5 last:border-0 last:pb-0">
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full text-left font-semibold text-xs sm:text-sm text-[#1F2933] flex items-center justify-between gap-2 cursor-pointer hover:text-[#C85A32] transition-colors"
                      >
                        <span>{faq.q}</span>
                        <span className="text-stone-400 font-mono text-base">{openFaq === idx ? '−' : '+'}</span>
                      </button>
                      {openFaq === idx && (
                        <p className="mt-2 text-xs text-stone-600 leading-relaxed pl-1">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
