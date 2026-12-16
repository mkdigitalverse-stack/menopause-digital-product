import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function QualificationSection() {
  const forWhom = [
    "Indian women in their late 30s, 40s, and 50s experiencing early perimenopause or menopause symptoms",
    "Women seeking natural dietary and lifestyle remedies without relying solely on heavy medications",
    "Daughters or husbands wanting to understand and support their mothers or wives with empathy",
    "Anyone looking for a structured, affordable, 32-page actionable guide tailored for Indian homes"
  ];

  const notForWhom = [
    "Those looking for a massive 200-page academic medical textbook filled with complex clinical jargon",
    "Readers who want overnight magical cures without making any lifestyle or dietary adjustments",
    "Men or women searching for generic western wellness advice that ignores Indian food & joint care"
  ];

  return (
    <section className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-white px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            Right Fit Check
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            Who This Ebook Is For (And Who It Is Not For)
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            We believe in 100% transparency. Check if Menopause Decoded is the right fit for you before downloading.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Who This Is For */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#0F4C5C]">This Is Perfect For You If...</h3>
                  <p className="text-xs text-stone-500">You want practical, natural relief tailored for India</p>
                </div>
              </div>
              <div className="space-y-4">
                {forWhom.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-stone-700 text-sm sm:text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-stone-100 text-xs font-semibold text-emerald-700">
              Instant PDF download compatible with mobile, tablet, and laptop.
            </div>
          </div>

          {/* Who This Is Not For */}
          <div className="bg-stone-100/80 p-8 rounded-2xl border border-stone-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-stone-200">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  ✕
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-stone-800">This Is NOT For You If...</h3>
                  <p className="text-xs text-stone-500">Please save your ₹299 if these apply</p>
                </div>
              </div>
              <div className="space-y-4">
                {notForWhom.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-stone-600 text-sm sm:text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-stone-200 text-xs font-semibold text-stone-500">
              No hard feelings—we want only committed readers!
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
