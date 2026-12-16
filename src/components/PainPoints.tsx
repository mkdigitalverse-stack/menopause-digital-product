import React from 'react';
import { AlertCircle, Moon, Activity, Flame, HeartHandshake } from 'lucide-react';

export default function PainPoints() {
  const symptoms = [
    {
      icon: <Activity className="w-6 h-6 text-[#C85A32]" />,
      title: "Knee & Lower Back Pain",
      description: "Subah uthte hi ghutno aur lower back mein akad mehsoos hoti hai. Staircases chadhne mein takleef."
    },
    {
      icon: <Moon className="w-6 h-6 text-[#0F4C5C]" />,
      title: "3 AM Sleep Loss & Night Sweats",
      description: "Raat ke 2 ya 3 baje achanak paseene (night sweats) ke saath neend khul jaati hai, aur phir poori raat karwatein badalte nikal jaati hai."
    },
    {
      icon: <Flame className="w-6 h-6 text-[#C85A32]" />,
      title: "Brain Fog & Sudden Irritability",
      description: "Kamre mein jaakar bhool jaati hain ki kya lene aayi thin. Choti-choti baaton par itna tez gussa ya rona aata hai."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#0F4C5C]" />,
      title: "The 'Adjust Karo' Silence",
      description: "Jab aap kisi se apni takleef share karti hain, toh wahi purane jawaab milte hain: 'Arre, yeh toh bas umar ka asar hai!'"
    }
  ];

  return (
    <section id="symptoms" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-[#FAF7F2] px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            Deep Emotional & Physical Pain-Point Agitation
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            Kya Aapko Bhi Aisa Lagta Hai Ki Aapki Body Aapke Control Se Bahar Ja Rahi Hai?
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed">
            Subah uthte hi ghutno aur lower back mein akad mehsoos hoti hai. Raat ke 2 ya 3 baje achanak paseene ke saath neend khul jaati hai. Aur jab aap kisi se poochti hain, toh kaha jaata hai: <em>"Thoda adjust karo."</em>
          </p>
        </div>

        {/* Symptom Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {symptoms.map((symptom, idx) => (
            <div
              key={idx}
              className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-200 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-xs mb-4">
                  {symptom.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1F2933] mb-2">{symptom.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{symptom.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-200/60 text-xs text-[#0F4C5C] font-semibold">
                Covered in Chapters 4–6
              </div>
            </div>
          ))}
        </div>

        {/* Indian Menopause Reality Callout Box */}
        <div className="mt-12 bg-[#E6EFEA] rounded-2xl p-6 sm:p-8 border border-[#0F4C5C]/20 flex flex-col md:flex-row items-center gap-6 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#0F4C5C] text-white flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6 text-amber-200" />
          </div>
          <div className="flex-1 text-stone-800 space-y-2">
            <h4 className="font-serif font-bold text-lg text-[#0F4C5C]">Ek Kadwa Sach Jo Koi Nahi Batata:</h4>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              Indian Menopause Society aur national health surveys ke mutabik, India mein natural menopause Western countries (51 years) ke muqable kaafi jaldi—lagbhag 46 se 48 saal ki umar mein—aa jaata hai. Aur iska transition phase (Perimenopause) aapke late 30s ya early 40s mein hi shuru ho sakta hai! <br className="my-1"/>
              <strong className="text-[#C85A32]">Chup rehne se menopause aasaan nahi hota. Chup rehne se aapki neend, aapke ghutno ki taqat, aapka confidence, aur aapki khushi chhin jaati hai.</strong>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
