import React, { useState } from 'react';
import { STUDIO_INFO, STUDIO_STATS } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

export const Hero: React.FC = () => {
  const [coverError, setCoverError] = useState(false);
  const { settings, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  const whatsappUrl = buildWhatsAppLink(
    'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order a professional website. Please share available packages and details.'
  );

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F9FBFE] via-white to-[#DCEBFC]"
    >
      {/* Seamless Banner Area with exact clickable button overlays */}
      <div className="w-full max-w-[1440px] mx-auto relative">
        <h1 className="sr-only">
          ZYN WEB STUDIO — We Build Websites That Grow Your Business
        </h1>
        {!coverError ? (
          <div className="relative w-full aspect-[1600/903]">
            <img
              src={STUDIO_INFO.coverPath}
              alt="ZYN WEB STUDIO — We Build Websites That Grow Your Business. Fast, Mobile-Friendly & Professional Websites."
              referrerPolicy="no-referrer"
              onError={() => setCoverError(true)}
              className="w-full h-full object-cover object-center block select-none"
            />

            {/* Soft side fade on very wide monitors so banner merges smoothly into background */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F9FBFE] to-transparent"
            />

            {/* Clickable overlay for "View Our Work →" button drawn on banner */}
            <a
              href="#portfolio"
              aria-label="View Our Work — jump to portfolio"
              className="absolute left-[5.5%] top-[78.2%] w-[16.6%] h-[8.8%] rounded-xl transition-colors duration-150 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0080F6] focus-visible:ring-offset-2"
            />

            {/* Clickable overlay for "Order on WhatsApp" button drawn on banner */}
            <button
              type="button"
              onClick={() => openOrderTerms(whatsappUrl, 'New Website Order')}
              aria-label={`Order on WhatsApp (${settings.phoneDisplay})`}
              title={`Order on WhatsApp — ${settings.phoneDisplay}`}
              className="absolute left-[23.8%] top-[78.2%] w-[19.8%] h-[8.8%] rounded-xl transition-colors duration-150 hover:bg-[#22C55E]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] focus-visible:ring-offset-2 cursor-pointer"
            />
          </div>
        ) : (
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
            <img
              src={STUDIO_INFO.logoPath}
              alt="ZYN WEB STUDIO logo"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full mx-auto"
            />
            <h1 className="font-display font-extrabold text-4xl text-slate-900">
              We Build Websites That Grow Your Business
            </h1>
            <p className="text-slate-600 max-w-xl mx-auto">
              Fast, mobile-friendly websites ready in 1–7 days—starting at Rs. 8,000.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a
                href="#portfolio"
                className="px-6 py-3 rounded-lg bg-[#0080F6] text-white font-semibold text-sm"
              >
                View Our Work
              </a>
              <button
                type="button"
                onClick={() => openOrderTerms(whatsappUrl, 'New Website Order')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 font-semibold text-sm cursor-pointer"
              >
                <WhatsAppSolidIcon className="w-4 h-4 text-[#22C55E]" />
                <span>Order on WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Seamless 4-Column Studio Highlights Strip integrated directly beneath the banner */}
      <div className="bg-white/90 backdrop-blur-sm border-t border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
