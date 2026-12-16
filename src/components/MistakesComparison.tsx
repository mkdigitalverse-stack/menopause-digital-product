import React from 'react';
import { XCircle, CheckCircle, AlertTriangle } from 'lucide-react';

export default function MistakesComparison() {
  const comparisons = [
    {
      mistake: "Belly Fat kam karne ke liye Dinner skip karna ya Crash Dieting karna",
      solution: "Balanced Indian meal plans with healthy fats (ghee, nuts) and adequate protein for sustained energy."
    },
    {
      mistake: "Sirf Morning Walk karna aur Strength Training na karna",
      solution: "Walk dil ke liye acchi hai, par ghutno aur spine ko bachane ke liye thigh aur core muscles ki strength zaroori hai."
    },
    {
      mistake: "Social Media ke unverified 'Hormone Balance Powders' khana",
      solution: "Bina doctor ki salah ke liye gaye powders liver aur thyroid par bura asar daal sakte hain. Follow safe guidance."
    },
    {
      mistake: "Vaginal Dryness, Intimate Pain ya Urine Leakage ko sharam ke maare chupana",
      solution: "Hot flushes time ke saath kam ho jaate hain, par yeh takleef bina sahi care ke badhti jaati hai. Safe solutions inside."
    },
    {
      mistake: "Menopause ke 12 mahine baad hone wali halka si spotting ko ignore karna",
      solution: "Yeh ek critical medical red flag hai jise turant gynaecologist se check karwana zaroori hai."
    }
  ];

  return (
    <section id="mistakes" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-white px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            Chapter 10 Spotlight
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            Kahin Aap Bhi Yeh 5 Badi Galtiyan Toh Nahi Kar Rahin?
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Chapter 10 mein humne 10 Costly Mistakes detail mein cover ki hain jo anjaane mein aapki takleef badha rahi hain. Dekhiye kya avoid karna chahiye:
          </p>
        </div>

        {/* 2-Column Comparison Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Common Mistakes Column */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-red-600 font-serif font-bold text-xl mb-6 pb-4 border-b border-stone-100">
                <AlertTriangle className="w-6 h-6 shrink-0" />
                <span>What Most Women Do (The Costly Mistakes)</span>
              </div>
              <div className="space-y-6">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-red-600 block">Mistake #{idx + 1}</span>
                      <p className="text-stone-800 text-sm sm:text-base font-medium">{item.mistake}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-stone-100 text-xs text-red-600 font-semibold">
              Result: Continued fatigue, joint pain, and hormonal imbalance.
            </div>
          </div>

          {/* Right Approach Column */}
          <div className="bg-[#0F4C5C] text-white p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
            <div>
              <div className="flex items-center gap-2 text-amber-200 font-serif font-bold text-xl mb-6 pb-4 border-b border-white/10">
                <CheckCircle className="w-6 h-6 shrink-0 text-emerald-400" />
                <span>The 'Menopause Decoded' Way (Smart Approach)</span>
              </div>
              <div className="space-y-6">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-emerald-300 block">Solution #{idx + 1}</span>
                      <p className="text-stone-100 text-sm sm:text-base">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 text-xs text-amber-200 font-semibold flex items-center justify-between">
              <span>Result: Natural energy, pain-free mobility & confidence.</span>
              <span className="bg-[#C85A32] text-white px-2.5 py-1 rounded text-[10px]">Chapter 10</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
