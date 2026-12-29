import React from 'react';
import {
  Globe,
  LayoutDashboard,
  MapPin,
  Palette,
  Search,
  Share2,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';
import { Reveal } from './Reveal';

interface ExtraServiceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  period: string;
  whatsappText: string;
  icon: React.FC<{ className?: string }>;
}

const EXTRA_SERVICES: ExtraServiceItem[] = [
  {
    id: 'gbp',
    title: 'GOOGLE BUSINESS PROFILE',
    description:
      'Google Map pe apni shop ka naam, photo, number aur timing lagwayen. Taake customer Google pe aapko asani se dhoond sake.',
    price: 'Rs. 2,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe GOOGLE BUSINESS PROFILE (Rs. 2,000 / One Time) service chahiye. Please details share karein.',
    icon: MapPin,
  },
  {
    id: 'advance-seo',
    title: 'ADVANCE SEO',
    description:
      'Website ko Google pe upar lane ke liye Advance SEO. Title, Keywords aur Google Search me aane ki poori setting.',
    price: 'Rs. 5,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe ADVANCE SEO (Rs. 5,000 / One Time) service chahiye. Please details share karein.',
    icon: Search,
  },
  {
    id: 'logo',
    title: 'LOGO DESIGN',
    description:
      'Apne business ke liye professional logo banwayen. 2-3 designs dekh ke pasand karein. Ye kisi plan me free nahi hai.',
    price: 'Rs. 1,500',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe LOGO DESIGN (Rs. 1,500 / One Time) service chahiye. Please details share karein.',
    icon: Palette,
  },
  {
    id: 'maintenance',
    title: 'MONTHLY MAINTENANCE',
    description:
      'Website kharab ho to theek karenge, choti changes karenge, website ko safe rakhenge.',
    price: 'Rs. 2,000',
    period: 'Month',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe MONTHLY MAINTENANCE (Rs. 2,000 / Month) service chahiye. Please details share karein.',
    icon: Wrench,
  },
  {
    id: 'social-setup',
    title: 'SOCIAL MEDIA PAGE SETUP',
    description:
      'Facebook + Instagram page professional tareeqe se bana ke dein ge, logo aur cover ke saath.',
    price: 'Rs. 2,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe SOCIAL MEDIA PAGE SETUP (Rs. 2,000 / One Time) service chahiye. Please details share karein.',
    icon: Share2,
  },
  {
    id: 'domain-setup',
    title: 'DOMAIN SETUP',
    description:
      'Apne naam wali website lagwayen jese www.merishop.pk. Domain ki price alag se hogi, ye sirf setup ke charges hain.',
    price: 'Rs. 2,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe DOMAIN SETUP (Rs. 2,000 / One Time) service chahiye. Please details share karein.',
    icon: Globe,
  },
  {
    id: 'admin-panel',
    title: 'ADMIN PANEL',
    description:
      'Apni website ko khud control karein. Products, price aur photos khud badal sakein.',
    price: 'Rs. 5,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe ADMIN PANEL (Rs. 5,000 / One Time) service chahiye. Please details share karein.',
    icon: LayoutDashboard,
  },
  {
    id: 'login-system',
    title: 'LOGIN SYSTEM',
    description:
      'Website me Login / Sign Up system lagwayen, taake customer apna account bana sake.',
    price: 'Rs. 5,000',
    period: 'One Time',
    whatsappText:
      'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe LOGIN SYSTEM (Rs. 5,000 / One Time) service chahiye. Please details share karein.',
    icon: UserCheck,
  },
];

export const ExtraServices: React.FC = () => {
  const { buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  return (
    <section
      id="extra-services"
      className="py-16 sm:py-24 bg-black text-white border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Clear Separate-Charge Notice */}
        <Reveal className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
            Paid Add-Ons
          </p>
          <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.75rem,3.2vw,2.5rem)] text-balance">
            Extra Services
          </h2>
          <div className="w-16 h-[2px] bg-[#2D7DFF] mx-auto" />
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
            Ye services website ke package me shamil nahi hain, inke alag charges hain.
          </p>
        </Reveal>

        {/* 8 Extra Services Grid (balanced 4x2 on desktop, 2x4 on tablet) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {EXTRA_SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={(index % 4) * 75} className="flex">
              <article
                className="group w-full rounded-2xl p-6 sm:p-7 bg-[#0A0A0A] border border-white/10 hover:border-[#2D7DFF]/70 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#2D7DFF]/12"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[#2D7DFF]/12 text-[#2D7DFF] border border-[#2D7DFF]/30 group-hover:bg-[#2D7DFF] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium text-neutral-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-base sm:text-[17px] tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 space-y-4">
                  <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 tabular-nums">
                    <span className="font-display text-2xl xl:text-[1.75rem] font-extrabold text-white tracking-tight whitespace-nowrap">
                      {service.price}
                    </span>
                    <span className="text-xs font-medium text-neutral-400 whitespace-nowrap">
                      / {service.period}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(
                        buildWhatsAppLink(service.whatsappText),
                        `${service.title} — ${service.price} / ${service.period}`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Order Now</span>
                  </button>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
