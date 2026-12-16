import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Meri umar 40 / 42 hai aur periods abhi band nahi hue hain. Kya yeh book mere liye hai?",
      a: "Bilkul! India mein perimenopause aksar late 30s ya early 40s mein shuru ho jaata hai. Agar aapko irregular periods, neend ki kami, anxiety ya joint stiffness mehsoos ho rahi hai, toh abhi se sahi steps lena sabse smart decision hai."
    },
    {
      q: "Mujhe pehle se knee pain aur lower back pain hai. Kya ismein batayi exercises safe hain?",
      a: "Haan. Is book mein deep squats ya hard exercises nahi, balki chair-supported sit-to-stands, glute bridges, aur gentle restorative yoga bataya gaya hai jo ghutno aur kamar par pressure kam karta hai. (Sharp pain hone par physiotherapist/doctor se zaroor milein.)"
    },
    {
      q: "Kya yeh book doctor ki jagah leti hai?",
      a: "Nahi. Yeh book aapko ek aware aur confident patient banati hai. Ismein bataya gaya hai ki kaunse blood tests karwane hain, kaunse symptoms red flags hain, aur doctor se kya sawaal poochne hain—taaki aapka consultation 10x zyada effective ho."
    },
    {
      q: "Payment ke baad book kaise milegi?",
      a: "Razorpay par UPI, GPay, PhonePe, Card ya NetBanking se payment karte hi aapko turant download link screen par dikhega aur ek copy aapke email par bhi bhej di jayegi."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-[#FAF7F2] px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            Got Questions?
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Sabhi zaroori sawaalon ke jawaab ek hi jagah par.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#FAF7F2] rounded-2xl border border-stone-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-stone-100/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#0F4C5C] shrink-0" />
                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#1F2933]">{faq.q}</h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center text-stone-600 transition-transform ${isOpen ? 'rotate-180 bg-[#0F4C5C] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-stone-700 text-sm sm:text-base leading-relaxed border-t border-stone-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
