import React, { useEffect, useRef } from 'react';
import { X, FileText, ShieldCheck, RefreshCw, Scale, Lock, AlertCircle } from 'lucide-react';

export type LegalTab = 'terms' | 'privacy' | 'refund';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

const TABS: { id: LegalTab; label: string; icon: React.ReactNode }[] = [
  { id: 'terms', label: 'Terms & Conditions', icon: <FileText className="w-4 h-4 shrink-0" /> },
  { id: 'privacy', label: 'Privacy Policy', icon: <ShieldCheck className="w-4 h-4 shrink-0" /> },
  { id: 'refund', label: 'Refund Policy', icon: <RefreshCw className="w-4 h-4 shrink-0" /> }
];

export default function LegalModal({ activeTab, onSelectTab, onClose }: LegalModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeTab) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeTab, onClose]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1F2933]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7F2] text-[#1F2933] w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-[#0F4C5C] text-[#FAF7F2] px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-200 font-medium">
              <Scale className="w-3.5 h-3.5 shrink-0" />
              <span>Digital World · Official Legal Policy</span>
            </div>
            <h2 id="legal-modal-title" className="font-serif font-bold text-xl sm:text-2xl text-white mt-1">
              {activeTab === 'terms' && 'Terms & Conditions'}
              {activeTab === 'privacy' && 'Privacy Policy'}
              {activeTab === 'refund' && 'Refund & Cancellation Policy'}
            </h2>
            <p className="text-xs text-stone-300 mt-1">
              Effective Date: December 2026 · Applicable to Menopause Decoded — Complete Indian Edition by Digital World
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal policy modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Switcher Tabs */}
        <div className="bg-white border-b border-stone-200 px-4 sm:px-8 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F4C5C] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-stone-700 hover:bg-stone-200/70 hover:text-[#0F4C5C]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Policy Body */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#1F2933]"
        >
          {activeTab === 'terms' && <TermsContent />}
          {activeTab === 'privacy' && <PrivacyContent />}
          {activeTab === 'refund' && <RefundContent />}
        </div>

        {/* Modal Footer */}
        <div className="bg-white border-t border-stone-200 px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-600 shrink-0">
          <span>
            Publisher &amp; Legal Owner: <strong className="text-[#0F4C5C]">Digital World</strong> · Jurisdiction: India
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-lg bg-[#0F4C5C] hover:bg-[#0d3f4c] text-white font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Close Policy
          </button>
        </div>
      </div>
    </div>
  );
}

function TermsContent() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200">
        <p className="text-stone-700">
          Welcome to the official digital storefront of <strong className="text-[#0F4C5C]">Digital World</strong>. By
          accessing this page or purchasing{' '}
          <strong>"Menopause Decoded — Complete Indian Edition (Digital PDF Bundle)"</strong>, you agree to be bound by
          these Terms &amp; Conditions.
        </p>
      </div>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">1. Acceptance of Terms &amp; Eligibility</h3>
        <p className="text-stone-700">
          By placing an order or downloading any digital publication from <strong>Digital World</strong>, you confirm that
          you are at least <strong>18 years of age</strong> (or accessing this platform under the supervision of a parent
          or legal guardian) and are legally capable of entering into a binding agreement under Indian law. If you do not
          agree with any part of these terms, please refrain from purchasing or using our digital publications.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">2. Digital Product Nature &amp; Personal License</h3>
        <p className="text-stone-700">
          <strong>"Menopause Decoded — Complete Indian Edition (Digital PDF Bundle)"</strong> is a purely digital,
          non-tangible publication delivered electronically (32-page PDF ebook, regional Indian meal plans, yoga
          schedules, and printable trackers). Upon verified payment, <strong>Digital World</strong> grants you a{' '}
          <strong>personal, non-exclusive, non-transferable, single-user license</strong> to download, view, and print
          copies solely for your own personal and immediate household wellness reference.
        </p>
        <p className="text-stone-700">
          You are <strong>strictly prohibited</strong> from reselling, sublicensing, redistributing, uploading to public
          cloud drives, WhatsApp/Telegram broadcast groups, file-sharing websites, or commercially exploiting any portion
          of this digital bundle.
        </p>
      </section>

      <section className="bg-[#E6EFEA] p-5 rounded-xl border border-[#0F4C5C]/20 space-y-2">
        <div className="flex items-center gap-2 text-[#0F4C5C] font-serif font-bold text-lg">
          <AlertCircle className="w-5 h-5 text-[#C85A32] shrink-0" />
          <h3>3. Educational &amp; Medical Disclaimer</h3>
        </div>
        <p className="text-stone-800">
          <strong>"Menopause Decoded"</strong> by <strong>Digital World</strong> is created strictly for{' '}
          <strong>educational and health awareness purposes only</strong>. It does <strong>NOT</strong> constitute medical
          advice, clinical diagnosis, prescription, or treatment. Individual health conditions vary widely, and symptoms
          such as joint pain, irregular bleeding, postmenopausal spotting, fatigue, or mood shifts require personalized
          clinical evaluation.
        </p>
        <p className="text-stone-800">
          Always consult a qualified gynaecologist, physician, or licensed healthcare provider before starting or modifying
          any medical treatment, hormone therapy, dietary regimen, supplement protocol, or exercise routine. Never
          disregard professional medical advice or delay seeking clinical care because of content read in this guide.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">4. Pricing &amp; Payments</h3>
        <p className="text-stone-700">
          All prices are listed in <strong>Indian Rupees (INR)</strong>. The current promotional launch price is{' '}
          <strong>₹299</strong> (regular price <strong>₹799</strong>), inclusive of digital access to the 32-page
          edition and included bonus trackers. <strong>Digital World</strong> reserves the right to revise promotional
          pricing or launch offers at any time prior to order confirmation. All payments are processed securely via{' '}
          <strong>SuperProfile (powered by Razorpay)</strong> supporting UPI, debit/credit cards, and net banking.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">5. Intellectual Property Rights</h3>
        <p className="text-stone-700">
          All editorial content, Hinglish copy, chapter structures, Indian meal plans, symptom trackers, doctor
          consultation checklists, graphics, and brand marks associated with <strong>Menopause Decoded</strong> are the
          exclusive intellectual property of <strong>Digital World</strong> and are protected under the Indian Copyright
          Act, 1957 and applicable international copyright laws. Unauthorized reproduction or distribution will attract
          strict legal action.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">6. Limitation of Liability &amp; Governing Law</h3>
        <p className="text-stone-700">
          To the maximum extent permitted by applicable law, <strong>Digital World</strong> shall not be liable for any
          indirect, incidental, consequential, or health-related damages arising from the use or interpretation of this
          educational PDF guide. Total liability, in any event, shall not exceed the purchase price paid by you (₹299).
        </p>
        <p className="text-stone-700">
          These Terms &amp; Conditions are governed by and construed in accordance with the{' '}
          <strong>Laws of India</strong>, and any disputes shall be subject to the exclusive jurisdiction of competent{' '}
          <strong>courts in India</strong>.
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200">
        <p className="text-stone-700">
          This Privacy Policy describes how <strong className="text-[#0F4C5C]">Digital World</strong> collects, uses,
          and protects your personal information when you browse or purchase from this page, in compliance with India&apos;s{' '}
          <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the Information Technology Act, 2000.
        </p>
      </div>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">1. Information We Collect</h3>
        <p className="text-stone-700">
          When you purchase <strong>"Menopause Decoded — Complete Indian Edition (Digital PDF Bundle)"</strong> or submit
          a checkout/support request, <strong>Digital World</strong> collects only the information necessary to fulfill
          your order:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-stone-700">
          <li>Full name</li>
          <li>Email address (for instant PDF delivery and purchase receipts)</li>
          <li>WhatsApp / phone number (for order delivery confirmation and customer support)</li>
          <li>Billing city and state (when provided at checkout)</li>
          <li>Payment transaction IDs, order IDs, and payment status metadata</li>
        </ul>
        <p className="text-stone-700 bg-white p-3.5 rounded-lg border border-stone-200 text-xs sm:text-sm flex items-start gap-2">
          <Lock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>
            <strong>Payment Security Note:</strong> Your credit/debit card numbers, CVV, UPI PINs, and net-banking
            credentials are processed directly by PCI-DSS compliant payment gateway{' '}
            <strong>SuperProfile (powered by Razorpay)</strong> over encrypted connections and are <strong>never</strong>{' '}
            stored on <strong>Digital World</strong> servers.
          </span>
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">2. How We Use Your Information</h3>
        <p className="text-stone-700">
          <strong>Digital World</strong> processes your personal data strictly for the following legitimate purposes:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-stone-700">
          <li>Delivering instant access to the 32-page PDF ebook and printable trackers via screen, email, or WhatsApp.</li>
          <li>Issuing payment confirmations, invoices, and resolving duplicate payment or download support requests.</li>
          <li>
            Sending optional wellness guides, updated edition notices, or relevant product updates—every promotional
            communication includes a clear one-click opt-out/unsubscribe option.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">3. Cookies, Analytics &amp; Meta Pixel Disclosure</h3>
        <p className="text-stone-700">
          This page uses essential browser storage, standard analytics tools, and the{' '}
          <strong>Meta Pixel (Pixel ID: 1690038282474925)</strong> provided by Meta Platforms, Inc. These technologies
          help <strong>Digital World</strong> understand aggregate visitor traffic, measure the effectiveness of ad
          campaigns, track completed purchases, and improve page loading and user experience.
        </p>
        <p className="text-stone-700">
          You may manage or block cookies and tracking scripts at any time through your browser settings or Meta&apos;s
          ad preference controls.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">4. Data Sharing &amp; Security</h3>
        <p className="text-stone-700">
          <strong>Digital World</strong> <strong>does not sell, rent, or trade</strong> your personal information to
          third-party marketers or data brokers. Your data is shared strictly on a need-to-know basis with trusted
          infrastructure providers required to operate your purchase—specifically authorized payment processor{' '}
          <strong>SuperProfile (powered by Razorpay)</strong> and transactional email/WhatsApp delivery services, or when
          legally required by Indian regulatory authorities.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">5. Your Rights Under DPDP Act 2023 &amp; Support Contact</h3>
        <p className="text-stone-700">
          Under India&apos;s Digital Personal Data Protection Act, 2023, you have the right to request access to the
          personal data we hold about you, request correction of inaccurate details, withdraw consent for promotional
          updates, or request erasure of your personal data (subject to statutory tax/accounting retention requirements).
        </p>
        <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-1 text-stone-700">
          <p className="font-semibold text-[#0F4C5C]">Data Protection &amp; Support Desk</p>
          <p>Legal Entity / Publisher: Digital World</p>
          <p>Jurisdiction: Laws of India (Governing Courts: India)</p>
          <p className="text-xs text-stone-600 pt-1">
            To submit a data access, correction, or deletion request, please reply to your order confirmation email from{' '}
            <strong>Digital World</strong> with your registered email address and order/transaction reference. We respond
            to all verified privacy requests within 7 business days.
          </p>
        </div>
      </section>
    </div>
  );
}

function RefundContent() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200">
        <p className="text-stone-700">
          Please read this Refund &amp; Cancellation Policy carefully before purchasing{' '}
          <strong>"Menopause Decoded — Complete Indian Edition (Digital PDF Bundle)"</strong> from{' '}
          <strong className="text-[#0F4C5C]">Digital World</strong>.
        </p>
      </div>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">1. Strict Digital Download Policy (No-Refund Once Delivered)</h3>
        <p className="text-stone-700">
          Because <strong>"Menopause Decoded"</strong> by <strong>Digital World</strong> is a{' '}
          <strong>non-tangible, instant-access downloadable digital PDF bundle</strong> (containing the 32-page ebook,
          North &amp; South Indian meal plans, knee-safe yoga routines, and printable symptom trackers), digital goods
          cannot be physically returned once accessed.
        </p>
        <p className="text-stone-700">
          Accordingly, <strong>all sales are final and non-refundable</strong> once the download link or PDF file access
          has been delivered to your screen, email, or WhatsApp. Order cancellations are not supported after instant
          digital fulfillment is triggered.
        </p>
      </section>

      <section className="bg-[#E6EFEA] p-5 rounded-xl border border-[#0F4C5C]/20 space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">2. Eligible Exceptions (Duplicate Charge or Delivery Failure)</h3>
        <p className="text-stone-800">
          <strong>Digital World</strong> stands behind every genuine buyer and guarantees fair resolution in the
          following two situations:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-stone-800">
          <li>
            <strong>Duplicate Payment:</strong> If your bank account, UPI, or card was charged twice for the same order
            due to a payment gateway or network error, the extra amount will be refunded in full.
          </li>
          <li>
            <strong>Verified Technical Delivery Failure:</strong> If you were charged successfully via SuperProfile
            (powered by Razorpay), did not receive your PDF download access, and the <strong>Digital World</strong>{' '}
            support team is unable to manually deliver the bundle to your email or WhatsApp within{' '}
            <strong>48 hours</strong> of your ticket, you will receive a 100% refund.
          </li>
        </ul>
        <p className="text-stone-800 text-xs sm:text-sm pt-1">
          <strong>Processing Timeline:</strong> Approved refunds are initiated back to your original UPI, card, or bank
          account via SuperProfile (powered by Razorpay) within <strong>5–7 business days</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="font-serif font-bold text-lg text-[#0F4C5C]">3. How to Request Delivery Help or a Refund Review</h3>
        <p className="text-stone-700">
          If you experience a duplicate deduction or have not received your PDF within 15 minutes of payment (after
          checking your email Promotions/Spam folder), please follow these steps within{' '}
          <strong>48 hours of purchase</strong>:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-stone-700">
          <li>
            Keep your <strong>Registered Email Address</strong> and <strong>WhatsApp / Phone Number</strong> entered at
            checkout ready.
          </li>
          <li>
            Locate your <strong>SuperProfile / Razorpay Transaction ID / Payment ID</strong> (e.g., <code>pay_...</code>)
            or UPI reference screenshot from your confirmation SMS/app.
          </li>
          <li>
            Contact the <strong>Digital World Support Team</strong> via your SuperProfile (powered by Razorpay) payment
            receipt / order confirmation channel with those three details so our team can verify the gateway log and
            either re-deliver your PDF immediately or process your eligible refund within 5–7 business days.
          </li>
        </ol>
      </section>
    </div>
  );
}
