import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, ArrowLeft, CheckCircle2, Sparkles, BookOpen, Check, User, Mail, Phone } from 'lucide-react';

declare global {
  interface Window {
    Razorpay?: any;
    fbq?: (...args: unknown[]) => void;
  }
}

export default function CheckoutPage() {
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes countdown

  // Form state for buyer prefill
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerEmail, setBuyerEmail] = useState<string>('');
  const [buyerPhone, setBuyerPhone] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleRazorpayPayment = () => {
    setErrorMessage('');

    // Validate required fields
    if (!buyerName.trim() || !buyerEmail.trim() || !buyerPhone.trim()) {
      setErrorMessage('Please enter your Name, Email, and Phone number to proceed with Razorpay checkout.');
      return;
    }

    // Fire Meta Pixel InitiateCheckout event
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Menopause Decoded — Complete Indian Edition',
        content_type: 'product',
        value: 299,
        currency: 'INR',
      });
    }

    const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || '';

    if (!RAZORPAY_KEY_ID) {
      alert('Razorpay Key ID is not configured. Please set VITE_RAZORPAY_KEY_ID in your environment variables.');
      return;
    }

    if (typeof window === 'undefined' || !window.Razorpay) {
      alert('Razorpay SDK failed to load. Please check your internet connection or ad blocker.');
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: 29900, // ₹299 in paise
      currency: 'INR',
      name: 'Digital World',
      description: 'Menopause Decoded — Complete Indian Edition (PDF)',
      prefill: {
        name: buyerName.trim(),
        email: buyerEmail.trim(),
        contact: buyerPhone.trim(),
      },
      theme: {
        color: '#0F4C5C',
      },
      handler: function (response: { razorpay_payment_id?: string }) {
        const paymentId = response?.razorpay_payment_id || `pay_live_${Math.random().toString(36).substring(2, 11)}`;
        sessionStorage.setItem('md_payment_id', paymentId);
        window.location.hash = '#thank-you';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      modal: {
        ondismiss: function () {
          // User closed modal
        },
      },
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Razorpay initialization error:', err);
      alert('Unable to open Razorpay checkout popup. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F2933] font-sans antialiased py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Top Navigation Back */}
        <div className="mb-6 flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '';
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F4C5C] hover:text-[#C85A32] transition-colors bg-white px-4 py-2 rounded-xl shadow-xs border border-stone-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Back to Landing Page</span>
          </a>
          <span className="text-xs font-semibold text-stone-500 bg-stone-200/60 px-3 py-1 rounded-full">
            Digital World • Secure Razorpay Checkout
          </span>
        </div>

        {/* Sticky Top FOMO Reservation Timer */}
        <div className="bg-[#FAF7F2] border-2 border-[#C85A32] rounded-2xl p-4 mb-8 text-center shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1F2933]">
            <span className="text-lg">⏳</span>
            {timeLeft > 0 ? (
              <span>Your ₹299 Launch Offer copy is reserved for <span className="text-[#C85A32] font-mono font-bold text-base">{formatTime(timeLeft)}</span> minutes.</span>
            ) : (
              <span className="text-[#C85A32]">⚡ Launch Offer (₹299) is still available — complete your download below.</span>
            )}
          </div>
        </div>

        {/* Main Checkout Card / Hero Split */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#C85A32] shadow-2xl relative overflow-hidden mb-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-10 border-b border-stone-200">
            
            {/* Left Side: Mockup Image Frame */}
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-br from-[#FAF7F2] to-stone-100 p-3 rounded-2xl shadow-xl border border-stone-200 overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/aistudio/Untitled_design_27a61a23.png"
                  alt="Menopause Decoded Complete Indian Edition Ebook Mockup"
                  className="w-full h-auto object-contain rounded-xl shadow-md hover:scale-102 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Right Side: Order Summary & Buyer Details */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block bg-[#0F4C5C]/10 text-[#0F4C5C] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Instant PDF Download • 32+ Pages • Complete Indian Edition
              </span>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F2933] leading-tight">
                Menopause Decoded: Complete Indian Woman’s Guide + Meal &amp; Yoga Plan
              </h1>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#C85A32]">₹299</span>
                <span className="text-lg text-stone-400 line-through font-mono">₹999</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">Save 70% — Launch Offer</span>
              </div>

              {/* Buyer Details Form */}
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-stone-200 space-y-3 mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F4C5C]">
                  Enter Your Details for Instant Access &amp; Receipt:
                </h3>

                {errorMessage && (
                  <div className="bg-red-50 text-red-700 p-2.5 rounded-lg text-xs font-medium border border-red-200">
                    {errorMessage}
                  </div>
                )}

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Full Name (e.g. Sunita Sharma)"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-[#0F4C5C]"
                  />
                </div>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="Email Address (for PDF &amp; invoice)"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-[#0F4C5C]"
                  />
                </div>

                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp / Phone Number (10 digits)"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-[#0F4C5C]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRazorpayPayment}
                  className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95 group"
                >
                  <ShieldCheck className="w-6 h-6" />
                  <span>Pay ₹299 Securely with Razorpay</span>
                </button>
              </div>

              <div className="text-xs text-stone-600 font-medium pt-1 text-center">
                🔒 100% Secure UPI, Card &amp; NetBanking via Razorpay Standard Checkout
              </div>
            </div>

          </div>

          {/* Formatted, High-Converting About & Bundle Breakdown */}
          <div className="space-y-10 text-left">
            
            {/* ABOUT THE GUIDE */}
            <div className="bg-[#FAF7F2] p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-4">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#0F4C5C] flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#C85A32]" />
                <span>ABOUT THE GUIDE</span>
              </h2>

              <p className="text-stone-900 font-medium text-base sm:text-lg leading-relaxed italic">
                "Kya 38–55 ki age ke baad achanak knee pain, lower back stiffness, 3 baje neend khulna, hot flushes, mood swings ya hair fall badh gaya hai — aur har jagah se bas ek hi jawaab milta hai: 'It's just age, adjust karo'?"
              </p>

              <p className="text-[#C85A32] font-bold text-sm sm:text-base">
                Aap akeli nahi hain — aur aapko chupchap suffer karne ki zaroorat nahi hai.
              </p>

              <div className="space-y-3 text-stone-700 text-sm sm:text-base leading-relaxed">
                <p>
                  India mein natural menopause Western countries se jaldi (average 46–48 years ki age mein) aata hai, aur perimenopause 30s ke end ya early 40s mein hi shuru ho sakta hai. Lekin sahi Indian-context guidance na hone ki wajah se zyada tar mahilayein (aur unki families) confusion, galat diets aur scattered advice mein uljhi rehti hain.
                </p>
                <p>
                  <strong>"Menopause Decoded" by Digital World</strong> ek complete, easy-to-follow 32+ page Indian digital guide hai jo aapko bina kisi fake miracle claims ya mehenge imported supplements ke, step-by-step clarity aur practical daily solutions deti hai.
                </p>
              </div>
            </div>

            {/* AAPKO IS BUNDLE MEIN KYA MILEGA */}
            <div className="space-y-6">
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#0F4C5C] text-center">
                AAPKO IS BUNDLE MEIN KYA MILEGA (INSTANT DIGITAL ACCESS):
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Card 1 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-stone-200 shadow-sm relative flex flex-col justify-between">
                  <div className="absolute top-4 right-4 bg-[#0F4C5C] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div className="space-y-3 pr-8">
                    <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">
                      Menopause Decoded — Complete Digital Edition (PDF)
                    </h3>
                    <ul className="space-y-2 text-stone-700 text-xs sm:text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Perimenopause, Menopause aur Postmenopause ke 3 stages aur Indian timeline ki clear samajh</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>30+ physical aur emotional symptoms ka breakdown (including knee pain, back stiffness, brain fog, anxiety aur intimate/urinary health)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>10 common mistakes jo symptoms ko badhati hain — aur unka sahi solution</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-stone-200 shadow-sm relative flex flex-col justify-between">
                  <div className="absolute top-4 right-4 bg-[#0F4C5C] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div className="space-y-3 pr-8">
                    <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">
                      7-Day North &amp; South Indian Menopause Meal Plan + 12 Healing Recipes
                    </h3>
                    <ul className="space-y-2 text-stone-700 text-xs sm:text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Ghar ke regular kitchen ingredients (ragi, sattu, alsi, til, dal, curd) se bone density aur hormonal balance support karne wali Indian Thali guide</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Step-by-step recipes jaise Ragi-Moong Protein Chilla, Roasted Alsi-Til Podi, Sattu Cooling Chaas, Drumstick Sambar aur Haldi-Nutmeg Bedtime Milk</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-stone-200 shadow-sm relative flex flex-col justify-between">
                  <div className="absolute top-4 right-4 bg-[#0F4C5C] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div className="space-y-3 pr-8">
                    <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">
                      14-Day Knee-Safe &amp; Back-Safe Exercise &amp; Yoga Routine
                    </h3>
                    <ul className="space-y-2 text-stone-700 text-xs sm:text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Subah bed-to-floor 5-minute mobility sequence aur joint-friendly strength exercises jo knees aur lower back par bina pressure dale stiffness kam karein</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Hot flushes aur anxiety shaant karne ke liye simple Pranayama techniques</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white p-6 rounded-2xl border-2 border-stone-200 shadow-sm relative flex flex-col justify-between">
                  <div className="absolute top-4 right-4 bg-[#0F4C5C] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div className="space-y-3 pr-8">
                    <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">
                      Doctor Consultation Checklist, 8-Test Decoder &amp; Printable Trackers
                    </h3>
                    <ul className="space-y-2 text-stone-700 text-xs sm:text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Gynaecologist ke paas jaane se pehle kaunsa blood test (Thyroid, Ferritin, Vitamin D, B12, HbA1c, DEXA) samajhna zaroori hai</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Printable Period Log, Sleep &amp; Night-Sweat Tracker, aur Pain Journal</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Bonus Chapter 20: Husbands, Daughters aur Family ke liye special understanding guide</span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>

            {/* YEH GUIDE KISKE LIYE HAI? */}
            <div className="bg-[#E6EFEA] p-6 sm:p-8 rounded-2xl border border-[#0F4C5C]/20 space-y-4">
              <h2 className="font-serif font-bold text-xl text-[#0F4C5C]">
                YEH GUIDE KISKE LIYE HAI?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-stone-200">
                  <div className="p-1 bg-emerald-100 text-emerald-700 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-stone-800 text-xs sm:text-sm font-medium">
                    38 se 55+ age ki har Indian woman jo apni body ke changes ko samajhna aur naturally manage karna chahti hai
                  </span>
                </div>

                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-stone-200">
                  <div className="p-1 bg-emerald-100 text-emerald-700 rounded-full shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-stone-800 text-xs sm:text-sm font-medium">
                    Daughters, sons aur husbands jo apni mother ya wife ko sahi support dena chahte hain
                  </span>
                </div>
              </div>
            </div>

            {/* HOW DELIVERY WORKS */}
            <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-300 flex items-start gap-4">
              <div className="p-3 bg-[#C85A32] text-white rounded-xl shrink-0">
                <Zap className="w-6 h-6 animate-bounce" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-base text-[#0F4C5C]">HOW DELIVERY WORKS:</h3>
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                  UPI, Debit/Credit Card ya NetBanking se payment complete karte hi aapko turant screen par aur aapke email/WhatsApp par complete PDF bundle download karne ka direct link mil jayega.
                </p>
              </div>
            </div>

            {/* Repeat Primary Payment Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleRazorpayPayment}
                className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer active:scale-95 group"
              >
                <ShieldCheck className="w-6 h-6" />
                <span>Pay ₹299 Securely with Razorpay</span>
              </button>
            </div>

            {/* Medical Disclaimer Footer */}
            <div className="pt-4 border-t border-stone-200 text-center">
              <p className="text-xs text-stone-500 italic">
                Note: Yeh guide educational aur awareness purpose ke liye hai aur kisi doctor ki medical advice ya treatment ka substitute nahi hai.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
