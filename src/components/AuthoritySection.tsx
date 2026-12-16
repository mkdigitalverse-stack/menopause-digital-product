import React from 'react';
import { ShieldCheck, BookOpen, Heart, Award } from 'lucide-react';

export default function AuthoritySection() {
  const pillars = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#0F4C5C]" />,
      title: "Vitamin D & Calcium Focus",
      description: "70% se 100% Indians mein Vitamin D ki kami aur average se aadha Calcium intake—jiski wajah se Knee Pain aur Osteoporosis jaldi attack karta hai."
    },
    {
      icon: <Heart className="w-6 h-6 text-[#C85A32]" />,
      title: "Ruling Out Mimicking Conditions",
      description: "Thyreoid, Anaemia (khoon ki kami) aur Vitamin B12 deficiency ke symptoms bilkul menopause jaise dikhte hain—aur bina sahi test ke log saalon tak galat ilaaj karte rehte hain."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-[#0F4C5C]" />,
      title: "Ghar & Office Double Zimmedari",
      description: "Subah 5:30 baje tiffin se lekar raat tak sabka khayal rakhte-rakhte auratein apni sehat ko sabse aakhri number par rakhti hain."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6EFEA] text-[#0F4C5C] text-xs font-semibold border border-emerald-200">
                <Award className="w-4 h-4 text-[#C85A32]" />
                <span>Published by Digital World</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
                Internet Ki Adhoori Jaankari Aur Western Blogs Indian Women Ko Kyun Fail Karte Hain?
              </h2>
              <p className="text-stone-600 text-base leading-relaxed">
                Jab aap Google ya YouTube par menopause search karti hain, toh aapko milta hai: avocado, kale, salmon, aur 52 saal ki Western lifestyle ke hisaab se advice. Par ek Indian woman ki reality bilkul alag hai!
              </p>
              <p className="text-stone-700 text-sm leading-relaxed font-medium bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
                Isi gap ko khatam karne ke liye Digital World ne taiyaar kiya hai—<strong className="text-[#0F4C5C]">Menopause Decoded</strong>: ek 32-page, zero-fluff, medical-awareness edition jisme har woh sawaal aur solution ek hi jagah hai jiske liye aapko kahin aur bhatakne ki zaroorat nahi padegi.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-4 shadow-xs">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] flex items-center justify-center shrink-0 border border-stone-100">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#1F2933] mb-1">{pillar.title}</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* About Digital World */}
        <div className="mt-8 bg-[#E6EFEA] rounded-3xl p-8 sm:p-10 border border-[#0F4C5C]/15">
          <div className="max-w-4xl mx-auto text-center space-y-3">
            <span className="inline-block text-xs font-semibold tracking-wider uppercase text-[#0F4C5C]">
              About Digital World
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2933] text-balance">
              About Digital World: Practical Health &amp; Lifestyle Guides Built for Indian Homes
            </h3>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              Digital World creates research-backed, easy-to-follow digital resources designed specifically for Indian households—bridging everyday kitchen nutrition, joint-safe movement, and clear health awareness without fear-mongering, confusing medical jargon, or expensive gimmicks.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
