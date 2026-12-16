import React, { useState, useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';

interface PurchaseNotification {
  name: string;
  city: string;
  problem: string;
  action: string;
  time: string;
}

const PURCHASE_NOTIFICATIONS: PurchaseNotification[] = [
  {
    name: "Sunita Sharma, 47",
    city: "Lucknow",
    problem: "Knee & Lower Back Stiffness",
    action: "ne abhi Menopause Decoded download kiya",
    time: "2 mins ago"
  },
  {
    name: "Meenakshi Iyer, 51",
    city: "Bengaluru",
    problem: "3 AM Sleep Break & Night Sweats",
    action: "ne abhi Complete Bundle liya",
    time: "4 mins ago"
  },
  {
    name: "Kavita Deshmukh, 44",
    city: "Pune",
    problem: "Sudden Irritability & Mood Swings",
    action: "ne abhi Menopause Decoded download kiya",
    time: "6 mins ago"
  },
  {
    name: "Ananya Verma, 39",
    city: "Delhi",
    problem: "Early Perimenopause & Irregular Periods",
    action: "ne apni Mummy & khud ke liye bundle liya",
    time: "8 mins ago"
  },
  {
    name: "Priya Nair, 49",
    city: "Kochi",
    problem: "Stubborn Belly Weight & Slow Metabolism",
    action: "ne abhi Complete Bundle liya",
    time: "11 mins ago"
  },
  {
    name: "Rekha Agarwal, 53",
    city: "Jaipur",
    problem: "Constant Fatigue & Low Vitamin D/B12",
    action: "ne abhi Menopause Decoded download kiya",
    time: "14 mins ago"
  },
  {
    name: "Nandini Chatterjee, 46",
    city: "Kolkata",
    problem: "Brain Fog & Forgetfulness",
    action: "ne abhi Menopause Decoded download kiya",
    time: "17 mins ago"
  },
  {
    name: "Bhavna Patel, 48",
    city: "Ahmedabad",
    problem: "Hot Flushes & Acidity/Bloating",
    action: "ne abhi Complete Bundle liya",
    time: "20 mins ago"
  },
  {
    name: "Harpreet Kaur, 42",
    city: "Chandigarh",
    problem: "Post-Hysterectomy Joint & Bone Care",
    action: "ne abhi Menopause Decoded download kiya",
    time: "23 mins ago"
  },
  {
    name: "Swati Kulkarni, 50",
    city: "Hyderabad",
    problem: "Hair Fall & Dry Skin Changes",
    action: "ne abhi Complete Bundle liya",
    time: "27 mins ago"
  }
];

export default function SocialProofToast() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  // Start 5 seconds after page load
  useEffect(() => {
    if (isDismissed || hasStarted) return;

    const startTimer = setTimeout(() => {
      setHasStarted(true);
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(startTimer);
  }, [isDismissed, hasStarted]);

  // Show for 5 seconds, hide for 9 seconds, then cycle smoothly to next item
  useEffect(() => {
    if (isDismissed || !hasStarted) return;

    if (isVisible) {
      const hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, 5000);
      return () => clearTimeout(hideTimer);
    }

    const nextTimer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % PURCHASE_NOTIFICATIONS.length);
      setIsVisible(true);
    }, 9000);

    return () => clearTimeout(nextTimer);
  }, [isVisible, hasStarted, isDismissed]);

  if (isDismissed || !hasStarted) return null;

  const item = PURCHASE_NOTIFICATIONS[currentIndex];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 sm:bottom-6 left-4 z-40 max-w-xs w-[calc(100vw-2rem)] transition-all duration-300 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border border-stone-200 shadow-lg rounded-xl p-3 flex items-start gap-3">
        {/* Left Icon Badge */}
        <div className="w-9 h-9 rounded-full bg-[#E6EFEA] text-[#0F4C5C] flex items-center justify-center shrink-0 mt-0.5">
          <BookOpen className="w-4 h-4 text-[#0F4C5C]" />
        </div>

        {/* Content Layout */}
        <div className="flex-1 min-w-0">
          {/* Line 1: Name & City */}
          <p className="text-xs font-bold text-stone-900 leading-snug truncate pr-5">
            {item.name} ({item.city})
          </p>

          {/* Line 2: Action Text */}
          <p className="text-xs text-stone-600 leading-snug mt-0.5">
            {item.action}
          </p>

          {/* Line 3: Problem Tag Pill */}
          <div className="mt-1.5">
            <span className="inline-block bg-[#E6EFEA] text-[#0F4C5C] text-[11px] font-semibold px-2 py-0.5 rounded-full leading-tight">
              Concern: {item.problem}
            </span>
          </div>

          {/* Line 4: Footer + Dismiss */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-[11px] text-teal-700 font-medium leading-none">
              ✅ Verified Razorpay UPI • {item.time}
            </span>
            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              className="w-5 h-5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
