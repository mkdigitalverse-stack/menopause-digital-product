import React, { useState, useEffect, useCallback } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import MistakesComparison from './components/MistakesComparison';
import AuthoritySection from './components/AuthoritySection';
import CurriculumAccordion from './components/CurriculumAccordion';
import Testimonials from './components/Testimonials';
import QualificationSection from './components/QualificationSection';
import OfferBox from './components/OfferBox';
import FaqAccordion from './components/FaqAccordion';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import SocialProofToast from './components/SocialProofToast';
import LegalModal, { LegalTab } from './components/LegalModal';
import CheckoutPage from './components/CheckoutPage';
import ThankYouPage from './components/ThankYouPage';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const RAZORPAY_PAYMENT_URL = 'YOUR_RAZORPAY_PAYMENT_PAGE_URL';
export const EBOOK_DOWNLOAD_URL = 'https://drive.google.com/file/d/1vwXZWBxFk58bPVSU_En1ySdkiQHuYS_m/view?usp=sharing';

type ViewMode = 'landing' | 'checkout' | 'thank-you';

function getViewModeFromHash(hash: string): ViewMode {
  const normalized = hash.replace('#', '').toLowerCase();
  if (normalized === 'checkout') return 'checkout';
  if (normalized === 'thank-you') return 'thank-you';
  return 'landing';
}

function getLegalTabFromHash(hash: string): LegalTab | null {
  const normalized = hash.replace('#', '').toLowerCase();
  if (normalized === 'terms' || normalized === 'privacy' || normalized === 'refund') {
    return normalized;
  }
  return null;
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    if (typeof window === 'undefined') return 'landing';
    return getViewModeFromHash(window.location.hash);
  });

  const [legalTab, setLegalTab] = useState<LegalTab | null>(() => {
    if (typeof window === 'undefined') return null;
    return getLegalTabFromHash(window.location.hash);
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      setViewMode(getViewModeFromHash(hash));
      setLegalTab(getLegalTabFromHash(hash));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenLegal = useCallback((tab: LegalTab) => {
    setLegalTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
  }, []);

  const handleCloseLegal = useCallback(() => {
    setLegalTab(null);
    if (getLegalTabFromHash(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleOpenCheckout = () => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Menopause Decoded — Complete Indian Edition',
        content_type: 'product',
        value: 299,
        currency: 'INR',
      });
    }
    window.location.hash = '#checkout';
    window.scrollTo(0, 0);
  };

  if (viewMode === 'checkout') {
    return (
      <>
        <CheckoutPage />
        <LegalModal
          activeTab={legalTab}
          onSelectTab={handleOpenLegal}
          onClose={handleCloseLegal}
        />
      </>
    );
  }

  if (viewMode === 'thank-you') {
    return (
      <>
        <ThankYouPage />
        <LegalModal
          activeTab={legalTab}
          onSelectTab={handleOpenLegal}
          onClose={handleCloseLegal}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F2933] font-sans antialiased selection:bg-[#C85A32] selection:text-white">
      {/* Top Announcement / Ethical FOMO Bar */}
      <AnnouncementBar onCheckoutClick={handleOpenCheckout} />

      {/* Header */}
      <Header onCheckoutClick={handleOpenCheckout} />

      {/* Main Funnel Sections in Exact Order */}
      <main>
        {/* Section 1: Above-the-Fold Hero */}
        <Hero onCheckoutClick={handleOpenCheckout} />

        {/* Section 2: Empathy & Pain-Point Agitation Grid */}
        <PainPoints />

        {/* Section 3: Costly Mistakes vs. What to Do Instead */}
        <MistakesComparison />

        {/* Section 4: Authority & Solution Introduction */}
        <AuthoritySection />

        {/* Section 5: Interactive 'What's Inside the 32-Page Guide' Accordion */}
        <CurriculumAccordion />

        {/* Section 6: Relatable Social Proof & Reader Stories */}
        <Testimonials />

        {/* Section 7: Qualification ('Who This Is For / Not For') */}
        <QualificationSection />

        {/* Section 8: High-Converting Value Stack & Offer Box */}
        <OfferBox onCheckoutClick={handleOpenCheckout} />

        {/* Section 9: Interactive FAQ Accordion */}
        <FaqAccordion />
      </main>

      {/* Section 10: Final Closing CTA & Medical Disclaimer Footer */}
      <Footer onCheckoutClick={handleOpenCheckout} onOpenLegal={handleOpenLegal} />

      {/* Mobile Sticky Bottom CTA Bar */}
      <MobileStickyBar onCheckoutClick={handleOpenCheckout} />

      {/* Floating Social Proof Toast Widget */}
      <SocialProofToast />

      {/* Legal Policy Modal (Terms, Privacy, Refund) */}
      <LegalModal
        activeTab={legalTab}
        onSelectTab={handleOpenLegal}
        onClose={handleCloseLegal}
      />
    </div>
  );
}
