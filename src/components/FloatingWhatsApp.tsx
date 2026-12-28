import React from 'react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

export const FloatingWhatsApp: React.FC = () => {
  const { settings, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();
  const url = buildWhatsAppLink(
    'Assalam-o-Alaikum ZYN WEB STUDIO! I visited your website and want to ask about a new website.'
  );

  return (
    <button
      type="button"
      onClick={() => openOrderTerms(url, 'WhatsApp Order / Inquiry')}
      aria-label={`Chat with ZYN WEB STUDIO on WhatsApp (${settings.phoneDisplay})`}
      title={`WhatsApp: ${settings.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white shadow-lg shadow-black/25 transition-transform duration-200 hover:scale-105 p-3.5 sm:px-4 sm:py-3 cursor-pointer"
    >
      <WhatsAppSolidIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp</span>
    </button>
  );
};
