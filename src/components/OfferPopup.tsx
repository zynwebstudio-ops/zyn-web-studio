import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

const PROMO_IMAGE_PATH = '/assets/aistudio/offer_popup_opt.webp';
const SESSION_KEY = 'zyn_offer_popup_dismissed_v1';

export const OfferPopup: React.FC = () => {
  const { buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  const handleWhatsAppClick = () => {
    const waUrl = buildWhatsAppLink(
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe 1st Year Hosting FREE offer ke baray me details chahiye.'
    );
    handleClose();
    openOrderTerms(waUrl, '1st Year Hosting FREE Offer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label="Special Offer — 1st Year Hosting FREE"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[390px] sm:max-w-[420px] bg-[#0A0A0A] border border-white/15 rounded-2xl overflow-hidden shadow-2xl animate-[slideUp_280ms_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close (Cross) Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close offer popup"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/80 hover:bg-black text-white border border-white/25 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Uploaded Offer Poster Image */}
        <div className="bg-white">
          <img
            src={PROMO_IMAGE_PATH}
            alt="ZYN WEB STUDIO — 1st Year Hosting FREE, SSL Security + Maintenance FREE, Sirf Domain Aapke Naam Par Lena Hoga"
            decoding="async"
            className="w-full h-auto block object-contain"
          />
        </div>

        {/* Bottom WhatsApp Action Button */}
        <div className="p-4 bg-[#0A0A0A] border-t border-white/10">
          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <WhatsAppSolidIcon className="w-5 h-5 shrink-0" />
            <span>Claim Offer on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
