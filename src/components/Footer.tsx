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
    <footer className="bg-black text-neutral-300 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white font-display font-extrabold text-lg tracking-widest uppercase"
            >
              <img
                src={STUDIO_INFO.logoPath}
                alt="ZYN WEB STUDIO logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover bg-[#2D7DFF] ring-1 ring-[#2D7DFF]/40"
              />
              <span>{STUDIO_INFO.name}</span>
            </a>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Simple, clean, and mobile-friendly websites for shops, businesses, schools, and
              online stores. Jhelum, Pakistan.
            </p>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-sm">
              ZYN WEB STUDIO - Website Designer in Jhelum. Serving Jhelum, Gujrat, Islamabad,
              Lahore, Rawalpindi &amp; across Pakistan.
            </p>
            {/* Social media buttons are temporarily hidden. */}
          </div>

          {/* Quick Links matching Header */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="#home" className="hover:text-[#2D7DFF] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#2D7DFF] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#2D7DFF] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#2D7DFF] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#2D7DFF] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openFullPolicy}
                  className="hover:text-[#2D7DFF] transition-colors cursor-pointer"
                >
                  Terms &amp; Policies
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-semibold text-sm text-white uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openOrderTerms(
                      buildWhatsAppLink('Assalam-o-Alaikum ZYN WEB STUDIO!'),
                      'WhatsApp Inquiry'
                    )
                  }
                  className="inline-flex items-center gap-2.5 hover:text-[#2D7DFF] transition-colors tabular-nums cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 text-[#2D7DFF] shrink-0" />
                  <span>{settings.phoneDisplay}</span>
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#2D7DFF] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#2D7DFF] shrink-0" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="text-neutral-400">
                Jhelum, Punjab 49600, Pakistan
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {year} ZYN WEB STUDIO - Website Designer in Jhelum. All rights reserved.</p>
          <p>{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
