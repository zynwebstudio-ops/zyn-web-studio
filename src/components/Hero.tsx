import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroWorkspaceImg from '../assets/images/hero_dark_workspace_opt.webp';
import { STUDIO_INFO } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

export const Hero: React.FC = () => {
  const { settings, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  const whatsappUrl = buildWhatsAppLink(
    'Assalam-o-Alaikum ZYN WEB STUDIO! I want to order a professional website. Please share available packages and details.'
  );

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-black border-b border-white/10 flex items-center"
    >
      {/* Ambient subtly zooming workspace photo fading seamlessly into pure black */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={heroWorkspaceImg}
          alt="ZYN WEB STUDIO dark modern workspace with laptop and monitor"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-right opacity-85 sm:opacity-95 hero-bg-drift"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black via-black/85 lg:via-black/55 to-black/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"
        />
      </div>

      {/* Main Hero Content with staggered entrance */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-18 sm:pb-12 lg:pt-20 lg:pb-12">
        <div className="max-w-2xl space-y-6">
          {/* ZYN Logo + Brand Kicker */}
          <div className="inline-flex items-center gap-3 hero-enter">
            <img
              src={STUDIO_INFO.logoPath}
              alt="ZYN WEB STUDIO logo"
              referrerPolicy="no-referrer"
              decoding="async"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover bg-[#2D7DFF] ring-1 ring-[#2D7DFF]/50"
            />
            <div className="space-y-0.5">
              <span className="block font-display text-xs sm:text-sm font-bold tracking-[0.22em] text-white uppercase">
                ZYN WEB STUDIO
              </span>
              <span className="block w-12 h-[2px] bg-[#2D7DFF]" />
            </div>
          </div>

          {/* Exact Required Heading */}
          <h1
            className="font-display font-extrabold text-white tracking-tight leading-[1.06] text-[clamp(2.35rem,5vw,4.1rem)] text-balance hero-enter"
            style={{ animationDelay: '90ms' }}
          >
            We Build Websites That Grow Your Business
          </h1>

          {/* Exact Required Sub Text */}
          <p
            className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-xl hero-enter"
            style={{ animationDelay: '180ms' }}
          >
            We design fast, modern and professional websites for businesses, brands and creators -
            built to impress your customers and grow your sales.
          </p>

          {/* Exact Required Two Buttons */}
          <div
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 hero-enter"
            style={{ animationDelay: '270ms' }}
          >
            <a
              href="#projects"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2D7DFF]/30 whitespace-nowrap"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={() => openOrderTerms(whatsappUrl, 'New Website Order')}
              aria-label={`Order on WhatsApp (${settings.phoneDisplay})`}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/30 hover:border-[#2D7DFF] bg-black/50 hover:bg-[#2D7DFF]/15 text-white text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
            >
              <WhatsAppSolidIcon className="w-4 h-4 text-[#2D7DFF] shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Subtle bottom metadata strip */}
        <div
          className="mt-10 sm:mt-12 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 hero-enter"
          style={{ animationDelay: '360ms' }}
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Fast Delivery</span>
            <span className="text-[#2D7DFF]" aria-hidden="true">•</span>
            <span>Mobile Responsive</span>
            <span className="text-[#2D7DFF]" aria-hidden="true">•</span>
            <span>Direct WhatsApp Support</span>
          </div>
          <div className="font-medium text-neutral-300 tabular-nums">
            {settings.phoneDisplay}
          </div>
        </div>
      </div>
    </section>
  );
};
