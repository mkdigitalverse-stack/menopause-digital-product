import React, { useState } from 'react';
import { ChevronDown, Check, BookOpen, Utensils, Activity, FileText, HeartPulse } from 'lucide-react';

export default function CurriculumAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const modules = [
    {
      part: "PART 1 (Chapters 1–3)",
      title: "Understanding Menopause",
      icon: <BookOpen className="w-5 h-5 text-[#0F4C5C]" />,
      summary: "Apne stage ko pehchanein (chahe periods abhi irregular hi kyun na hon) aur mimicking conditions ko alag karein.",
      details: [
        "Perimenopause vs. Menopause vs. Postmenopause: Apne stage ko pehchanein.",
        "Conditions That Mimic Menopause: Thyroid, Anaemia, B12, Vitamin D aur Diabetes ko kaise alag pehchanein.",
        "Red Flags List: Kaunse 7 symptoms dikhne par bina der kiye doctor ke paas jaana chahiye."
      ]
    },
    {
      part: "PART 2 (Chapters 4–6)",
      title: "Symptoms — Head to Toe",
      icon: <HeartPulse className="w-5 h-5 text-[#C85A32]" />,
      summary: "Knee pain, emotional health, brain fog, and intimate health solutions without shame.",
      details: [
        "Knee Pain, Back Pain & Joint Stiffness Ka Poora Science: Falling oestrogen aapke cartilage aur thigh muscles ko kaise affect karta hai.",
        "Emotional & Mental Health: Brain fog, achanak gussa, anxiety, panic attacks, aur free Govt helpline (Tele-MANAS 14416) ki jaankari.",
        "Intimate & Urinary Health (GSM): Dryness, burning, recurrent UTIs, aur urine leakage ka safe, shame-free solution."
      ]
    },
    {
      part: "PART 3 (Chapters 7–9)",
      title: "Impact on Daily Life & Family",
      icon: <Utensils className="w-5 h-5 text-[#0F4C5C]" />,
      summary: "Energy reset from 6 AM to night and long-term protection against osteoporosis & heart disease.",
      details: [
        "Subah 6 AM se Raat Tak Ka Energy Reset: Kitchen ki garmi, midday crash, aur 3 PM chai-craving ko kaise handle karein.",
        "Long-Term Protection: 40 ke baad Osteoporosis (bone loss) aur Heart Health ko protect karne ka roadmap."
      ]
    },
    {
      part: "PART 4 (Chapters 10–17)",
      title: "Complete Management System",
      icon: <Activity className="w-5 h-5 text-[#C85A32]" />,
      summary: "Medical treatments, North & South Indian Meal Plans, knee-safe yoga, and sleep/ayurveda protocols.",
      details: [
        "Medical Treatments Explained Simply: MHT/HRT, local vaginal oestrogen, aur non-hormonal options kab safe hain.",
        "An Indian Menopause Plate (North & South Indian Plans): Ragi, Moong Chilla, Alsi, Til, Paneer, Sambar, Drumstick aur Haldi.",
        "Knee- & Back-Friendly Yoga + Pranayama: Chair sit-to-stands, Setu Bandhasana, Viparita Karani, aur Sheetali Pranayama.",
        "Sleep, Ayurveda & Supplements Guide: 3 a.m. wake-up protocol, Abhyanga, aur Vitamin D3, Calcium, B12, Magnesium lene ka tareeka."
      ]
    },
    {
      part: "PART 5 (Chapters 18–23)",
      title: "Your 30-Day Action Plan & Printable Vault",
      icon: <FileText className="w-5 h-5 text-[#0F4C5C]" />,
      summary: "Office hacks, doctor consultation checklist, special guide for husbands & family, and printable trackers.",
      details: [
        "Chapter 18 (Menopause & Work): Office meetings aur deadlines ke beech brain fog aur hot flushes manage karne ke smart hacks.",
        "Chapter 19 (Talking to Your Doctor): 8 zaroori midlife blood tests/screenings aur 6 Smart Questions jo aapko gynaecologist se poochne chahiye.",
        "Chapter 20 (Special Guide for Husbands & Children): Ek aisa chapter jo aap seedha apne husband, bete ya beti ko padhne ke liye de sakti hain!",
        "Chapter 22 (30-Day Reset Roadmap + Printable Trackers): Week-by-week action plan + Printable Weekly Symptom/Joint Tracker."
      ]
    }
  ];

  return (
    <section id="curriculum" className="py-20 bg-[#FAF7F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-white px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            32-Page Complete Edition Breakdown
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            32 Pages Mein Poora A-to-Z Blueprint: Dekhiye Aapko Kya-Kya Milega
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Yeh koi 200 page ki boring medical textbook nahi hai. Yeh 32 pages ka crisp, structured, aur action-oriented manual hai jise aap ek weekend mein padh kar Monday se apply kar sakti hain.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {modules.map((mod, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-stone-50/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] flex items-center justify-center shrink-0 border border-stone-100">
                      {mod.icon}
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C85A32]">{mod.part}</span>
                      <h3 className="font-serif font-bold text-lg text-[#1F2933]">{mod.title}</h3>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 transition-transform ${isOpen ? 'rotate-180 bg-[#0F4C5C] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-stone-100 bg-[#FAF7F2]/30">
                    <p className="text-stone-700 text-sm sm:text-base font-medium mb-4">{mod.summary}</p>
                    <div className="space-y-2.5">
                      {mod.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2.5 text-sm text-stone-700">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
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
