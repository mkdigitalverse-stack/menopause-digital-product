import React, { useState } from 'react';
import { X, ShieldCheck, Download, Sparkles, CheckCircle2, Lock, ArrowRight } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful checkout
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-stone-200">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A32] bg-[#FAF7F2] px-3 py-1 rounded-full w-fit mb-3 border border-stone-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Digital World Secure Checkout</span>
            </div>

            <h3 className="font-serif font-bold text-2xl text-[#1F2933]">
              Menopause Decoded (32-Page Edition)
            </h3>
            <p className="text-stone-600 text-sm mt-1 mb-6">
              Instant PDF delivery to your email and WhatsApp. Secure UPI, Card & NetBanking payment.
            </p>

            <div className="bg-[#FAF7F2] p-4 rounded-xl border border-stone-200 mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 block">Total Payable Amount</span>
                <span className="font-serif font-bold text-2xl text-[#0F4C5C]">₹299</span>
                <span className="text-xs text-stone-400 line-through ml-2">₹999</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-100 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4" />
                <span>70% Launch Discount</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sunita Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0F4C5C] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Email Address (For PDF Delivery)</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sunita@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0F4C5C] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">WhatsApp Number (For Instant PDF)</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#0F4C5C] text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C85A32] hover:bg-[#b04d2a] text-white py-4 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-6 active:scale-95"
              >
                <Lock className="w-4 h-4" />
                <span>Pay ₹299 & Download Instantly</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-center gap-2 text-xs text-stone-500 pt-4 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Razorpay 256-Bit SSL Encrypted Payment Gateway</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-serif font-bold text-2xl text-[#0F4C5C]">
              Payment Successful! 🎉
            </h3>
            <p className="text-stone-600 text-sm max-w-xs mx-auto">
              Thank you {name}! Your copy of <strong>Menopause Decoded</strong> has been sent to <span className="text-[#0F4C5C] font-medium">{email || 'your email'}</span> and WhatsApp.
            </p>

            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-stone-200 text-left my-6 space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Order ID: #DW-{Math.floor(100000 + Math.random() * 900000)}</span>
                <span>Amount: ₹299</span>
              </div>
              <div className="font-serif font-bold text-stone-800 text-base">
                Menopause Decoded (32-Page Complete Edition)
              </div>
            </div>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Simulated PDF download started! In a live production environment, your 32-page PDF will download immediately.");
                onClose();
              }}
              className="w-full bg-[#0F4C5C] hover:bg-[#0d3f4c] text-white py-4 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer block"
            >
              <Download className="w-5 h-5" />
              <span>Download PDF Guide Now</span>
            </a>

            <button
              onClick={onClose}
              className="text-xs text-stone-500 hover:text-stone-700 underline mt-2 block mx-auto cursor-pointer"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
