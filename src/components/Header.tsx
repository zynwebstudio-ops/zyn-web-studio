import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Services', href: '#extra-services' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { settings, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  const whatsappUrl = buildWhatsAppLink(
    'Assalam-o-Alaikum ZYN WEB STUDIO! I would like to discuss a website for my business.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          {!logoError ? (
            <img
              src={STUDIO_INFO.logoPath}
              alt="ZYN WEB STUDIO logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-8 h-8 rounded-full object-cover shrink-0 bg-[#0080F6]"
            />
          ) : (
            <span className="w-8 h-8 rounded-full bg-[#0080F6] text-white flex items-center justify-center text-xs font-extrabold shrink-0">
              Z
            </span>
          )}
          <span>{STUDIO_INFO.name}</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openOrderTerms(whatsappUrl, 'Website Consultation')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5 shadow-sm">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-slate-700 hover:text-slate-900 border-b border-slate-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openOrderTerms(whatsappUrl, 'Website Consultation');
            }}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp ({settings.phoneDisplay})</span>
          </button>
        </div>
      )}
    </header>
  );
};
