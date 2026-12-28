import React from 'react';
import {
  Check,
  MapPin,
  MessageCircle,
  Palette,
  Search,
  Share2,
  Wrench,
} from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

interface ExtraServiceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  period: string;
  whatsappText: string;
  featured?: boolean;
  icon: React.FC<{ className?: string }>;
}

const EXTRA_SERVICES: ExtraServiceItem[] = [
  {
    id: 'gbp',
    title: 'Google Business Profile',
    description: 'Google Map pe apni shop ka naam, photo, number aur timing lagwayen.',
    price: 'Rs. 2,000',
    period: 'One Time',
    whatsappText: 'Salam, mujhe Google Business Profile chahiye',
    icon: MapPin,
  },
  {
    id: 'seo',
    title: 'Basic SEO',
    description: 'Apni website ko Google pe layen. Title, Description aur Keywords setup.',
    price: 'Rs. 3,000',
    period: 'One Time',
    whatsappText: 'Salam, mujhe Basic SEO chahiye',
    icon: Search,
  },
  {
    id: 'logo',
    title: 'Logo Design',
    description: 'Apne business ke liye professional logo banwayen. 2–3 designs milenge.',
    price: 'Rs. 1,500',
    period: 'One Time',
    whatsappText: 'Salam, mujhe Logo Design chahiye',
    icon: Palette,
  },
  {
    id: 'whatsapp-btn',
    title: 'WhatsApp Button',
    description: 'Website pe WhatsApp button lagwayen, customer seedha aap se baat kare.',
    price: 'Rs. 1,000',
    period: 'One Time',
    whatsappText: 'Salam, mujhe WhatsApp Button chahiye',
    icon: MessageCircle,
  },
  {
    id: 'maintenance',
    title: 'Monthly Maintenance',
    description: 'Website kharab ho to theek karenge, choti changes free me karenge.',
    price: 'Rs. 2,000',
    period: 'Month',
    whatsappText: 'Salam, mujhe Monthly Maintenance chahiye',
    featured: true,
    icon: Wrench,
  },
  {
    id: 'social-setup',
    title: 'Social Media Setup',
    description: 'Facebook + Instagram page professional tareeqe se bana ke dein ge.',
    price: 'Rs. 2,000',
    period: 'One Time',
    whatsappText: 'Salam, mujhe Social Media Setup chahiye',
    icon: Share2,
  },
];

interface ComboBundle {
  id: string;
  name: string;
  price: string;
  buttonLabel: string;
  popular?: boolean;
  whatsappText: string;
  features: string[];
}

const COMBO_BUNDLES: ComboBundle[] = [
  {
    id: 'combo-basic',
    name: 'Basic Package',
    price: 'Rs. 10,000',
    buttonLabel: 'Choose Basic',
    whatsappText: 'Salam, mujhe Basic Package chahiye',
    features: ['Professional Website', 'Free Demo', '7 Days Free Support'],
  },
  {
    id: 'combo-standard',
    name: 'Standard Package',
    price: 'Rs. 13,000',
    buttonLabel: 'Choose Standard',
    popular: true,
    whatsappText: 'Salam, mujhe Standard Package chahiye',
    features: [
      'Professional Website',
      'Google Business Profile',
      'Basic SEO',
      '7 Days Free Support',
    ],
  },
  {
    id: 'combo-premium',
    name: 'Premium Package',
    price: 'Rs. 15,000',
    buttonLabel: 'Choose Premium',
    whatsappText: 'Salam, mujhe Premium Package chahiye',
    features: [
      'Professional Website',
      'Google Map + SEO',
      'Logo Design',
      '1 Month Maintenance Free',
    ],
  },
];

export const ExtraServices: React.FC = () => {
  const { buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  return (
    <section
      id="extra-services"
      className="py-16 sm:py-24 bg-[#070B12] text-white border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Extra Services Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#38A3FF] uppercase">
            Add-On Growth Services
          </p>
          <h2 className="font-display font-bold text-white tracking-tight text-[clamp(1.75rem,3.2vw,2.5rem)] text-balance">
            Extra Services
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Website ke saath ye services bhi lein aur apne business ko Google, WhatsApp aur social
            media par aur mazboot banayen.
          </p>
        </div>

        {/* 6 Extra Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {EXTRA_SERVICES.map((service) => {
            const Icon = service.icon;
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-colors ${
                  isFeatured
                    ? 'bg-[#0E1726] border border-[#0080F6] shadow-lg shadow-[#0080F6]/10'
                    : 'bg-[#0D131F] border border-white/10 hover:border-white/25'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isFeatured
                          ? 'bg-[#0080F6] text-white'
                          : 'bg-white/5 text-[#38A3FF] border border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    {isFeatured && (
                      <span className="text-xs font-medium text-[#38A3FF]">Recommended</span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-lg text-white">{service.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 space-y-4">
                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="font-display text-2xl font-extrabold text-white">
                      {service.price}
                    </span>
                    <span className="text-xs text-slate-400">/ {service.period}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(
                        buildWhatsAppLink(service.whatsappText),
                        `${service.title} — ${service.price} / ${service.period}`
                      )
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isFeatured
                        ? 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                        : 'bg-white/10 hover:bg-[#22C55E] text-white'
                    }`}
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Order Now</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Combo Packages Divider & Heading */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#38A3FF] uppercase">
              All-in-One Bundles
            </p>
            <h2 className="font-display font-bold text-white tracking-tight text-[clamp(1.65rem,3vw,2.25rem)] text-balance">
              Value Packages Bhi Dekhein
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Website, Google Business Profile, SEO, aur logo ek saath — behtareen price me.
            </p>
          </div>

          {/* 3 Combo Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {COMBO_BUNDLES.map((bundle) => {
              const isPopular = Boolean(bundle.popular);
              return (
                <article
                  key={bundle.id}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                    isPopular
                      ? 'bg-[#0077E6] text-white border border-[#38A3FF] shadow-xl shadow-[#0077E6]/25'
                      : 'bg-[#0D131F] text-white border border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <div
                        className={`text-xs font-medium ${
                          isPopular ? 'text-white/90' : 'text-slate-400'
                        }`}
                      >
                        {isPopular ? 'Most Popular Bundle' : 'Combo Bundle'}
                      </div>
                      <h3 className="font-display font-bold text-xl text-white">{bundle.name}</h3>
                    </div>

                    <div
                      className={`pb-5 border-b ${
                        isPopular ? 'border-white/20' : 'border-white/10'
                      }`}
                    >
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums">
                        {bundle.price}
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {bundle.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-sm ${
                            isPopular ? 'text-white' : 'text-slate-300'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPopular ? 'text-white' : 'text-[#38A3FF]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7">
                    <button
                      type="button"
                      onClick={() =>
                        openOrderTerms(
                          buildWhatsAppLink(bundle.whatsappText),
                          `${bundle.name} — ${bundle.price}`
                        )
                      }
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isPopular
                          ? 'bg-white hover:bg-slate-100 text-[#0056B3]'
                          : 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                      }`}
                    >
                      <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                      <span>{bundle.buttonLabel}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
