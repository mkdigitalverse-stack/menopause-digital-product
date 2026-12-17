import React, { useEffect } from 'react';

export default function CheckoutModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isOpen) {
      window.location.href = 'https://superprofile.bio/vp/menopause';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return null;
}
