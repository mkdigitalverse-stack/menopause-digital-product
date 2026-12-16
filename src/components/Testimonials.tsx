import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Sunita S. (44)",
      role: "Homemaker",
      location: "Lucknow",
      text: "Mujhe lagta tha 43 ki umar mein mujhe arthritis ho gaya hai aur main pagal ho rahi hoon kyunki choti baat par rona aata tha. Is guide ke Chapter 4 aur 19 padh kar maine apna Vitamin D, B12 aur thyroid check karwaya aur Ragi-Alsi diet + chair exercises shuru ki. 3 hafte mein neend aur ghutno mein farak dikhne laga.",
      rating: 5,
      date: "Verified Reader"
    },
    {
      name: "Ananya R. (26)",
      role: "IT Professional",
      location: "Bengaluru",
      text: "Maine yeh book apni mummy (49) ke liye download ki thi. Chapter 20 padh kar mujhe aur papa ko pehli baar samajh aaya ki mummy itni thaki hui aur chidchidi kyun rehti thin. Har bete aur beti ko yeh padhna chahiye.",
      rating: 5,
      date: "Verified Reader"
    },
    {
      name: "Meenakshi K. (48)",
      role: "School Teacher",
      location: "Pune",
      text: "Sabse acchi baat yeh hai ki ismein koi fake promise nahi hai. Seedhi bhasha mein bataya gaya hai ki kaunsa symptom normal hai, kaunsa red flag hai, aur doctor se kya poochna hai.",
      rating: 5,
      date: "Verified Reader"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold tracking-wider uppercase text-[#C85A32] bg-[#FAF7F2] px-3.5 py-1.5 rounded-full mb-3 border border-stone-200">
            Real Reader Stories
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933]">
            Indian Women Aur Unke Parivaar Kya Keh Rahe Hain?
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Hear how women and their families across India are finding relief, clarity, and peace of mind.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-[#FAF7F2] p-8 rounded-2xl border border-stone-200 flex flex-col justify-between relative shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="absolute top-6 right-6 text-stone-300">
                <Quote className="w-8 h-8 opacity-40" />
              </div>
              
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-stone-800 text-sm sm:text-base leading-relaxed italic mb-6">
                  "{review.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-stone-900">{review.name}</h4>
                  <p className="text-xs text-stone-500">{review.role} · {review.location}</p>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 text-xs font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
