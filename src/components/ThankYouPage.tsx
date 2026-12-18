import React, { useEffect, useState } from 'react';
import { Download, CheckCircle2, ShieldCheck, ArrowRight, Home, Receipt } from 'lucide-react';
import { EBOOK_DOWNLOAD_URL } from '../App';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export default function ThankYouPage() {
  const [paymentId, setPaymentId] = useState<string>('pay_live_demo12345');

  useEffect(() => {
    window.scrollTo(0, 0);

    const savedId = sessionStorage.getItem('md_payment_id');
    if (savedId) {
      setPaymentId(savedId);
    }

    // Fire Meta Pixel Purchase event once when #thank-you mounts
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Purchase', {
        content_name: 'Menopause Decoded — Complete Indian Edition',
        content_type: 'product',
        value: 299,
        currency: 'INR',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F2933] font-sans antialiased flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl w-full bg-white rounded-3xl p-8 sm:p-12 border-2 border-emerald-600 shadow-2xl text-center relative overflow-hidden">
        
        <div className="absolute top-0 left-0 right-0 bg-emerald-600 text-white py-2 px-4 text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-sm">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Payment Verified • Order Confirmed</span>
        </div>

        <div className="mt-6">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
            Digital World • Official Download Portal
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2933] mt-2">
            Payment Successful! Welcome to Menopause Decoded
          </h1>
          <p className="mt-3 text-stone-600 text-base sm:text-lg leading-relaxed">
            Thank you for ordering from <strong>Digital World</strong>. Your complete Indian edition PDF is ready below.
          </p>

          {/* Payment ID Badge */}
          <div className="mt-4 inline-flex items-center gap-2 bg-[#FAF7F2] border border-stone-200 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono text-stone-700 shadow-xs">
            <Receipt className="w-4 h-4 text-[#0F4C5C]" />
            <span>Razorpay Payment ID: <strong className="text-[#C85A32]">{paymentId}</strong></span>
          </div>
        </div>

        {/* Primary Download Action Box */}
        <div className="mt-8 bg-[#FAF7F2] rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-inner space-y-5">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#0F4C5C]">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Your 32-Page Digital Bundle is ready for instant download</span>
          </div>

          <a
            href={EBOOK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 sm:py-5 px-8 rounded-2xl font-bold text-lg sm:text-xl shadow-xl hover:shadow-2xl transition-all inline-flex items-center justify-center gap-3 cursor-pointer group"
          >
            <Download className="w-6 h-6 animate-bounce" />
            <span>Download Menopause Decoded PDF</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="text-xs text-stone-500 leading-relaxed">
            Save or bookmark this file to your phone/laptop right away. Need help? Contact Digital World support with your Razorpay Payment ID.
          </p>
        </div>

        {/* Return Home Link */}
        <div className="mt-8 pt-6 border-t border-stone-100">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.location.hash = '';
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C5C] hover:text-[#C85A32] transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Landing Page</span>
          </a>
        </div>

      </div>
    </div>
  );
}
