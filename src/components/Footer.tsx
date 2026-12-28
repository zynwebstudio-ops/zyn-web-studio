import React from 'react';
import { Mail } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { settings, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms, openFullPolicy } = useTermsGate();

  return (
    <footer className="bg-[#05070A] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight"
            >
              <img
                src={STUDIO_INFO.logoPath}
                alt="ZYN WEB STUDIO logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover bg-[#0080F6]"
              />
              <span>{STUDIO_INFO.name}</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Fast, mobile-friendly, and trusted websites designed for businesses, schools, and
              online stores—delivered in 1–7 days.
            </p>
            {/* Social media buttons are temporarily hidden. */}
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Service Pricing
                </a>
              </li>
              <li>
                <a href="#extra-services" className="hover:text-white transition-colors">
                  Extra Services
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Client Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Form
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openFullPolicy}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms &amp; Policies
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openOrderTerms(
                      buildWhatsAppLink('Assalam-o-Alaikum ZYN WEB STUDIO!'),
                      'WhatsApp Inquiry'
                    )
                  }
                  className="inline-flex items-center gap-2.5 hover:text-[#22C55E] transition-colors tabular-nums cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>{settings.phoneDisplay}</span>
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{settings.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} {STUDIO_INFO.name}. All rights reserved.</p>
          <p>{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
