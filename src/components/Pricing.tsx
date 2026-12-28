import React from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

interface PricingProps {
  onSelectPackageForForm: (packageLabel: string) => void;
}

function isHighlightedPerk(feature: string): boolean {
  return /free\s+support|choti\s+change(s)?\s+free/i.test(feature);
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPackageForForm }) => {
  const { packages, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#0077E6] uppercase">
            Website Plans
          </p>
          <h2 className="font-display font-bold text-slate-900 tracking-tight text-[clamp(1.85rem,3.2vw,2.65rem)] text-balance">
            Simple, Transparent Website Plans
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Chote se bare tak 4 clear plans — apni zaroorat ke mutabiq plan chunein aur seedha
            WhatsApp par order karein.
          </p>
        </div>

        {/* 4 Ordered Plans: Smallest to Largest */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg, index) => {
            const isPopular = Boolean(pkg.recommended);
            const isTopTier = index === packages.length - 1 && !isPopular;

            return (
              <article
                key={pkg.id}
                className={`relative rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? 'bg-[#080D16] text-white border-2 border-[#0077E6] shadow-2xl shadow-[#0077E6]/20'
                    : isTopTier
                      ? 'bg-white text-slate-900 border border-[#0077E6]/40 border-t-4 border-t-[#0077E6] shadow-sm hover:shadow-xl hover:border-[#0077E6]/70'
                      : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-lg hover:border-slate-300'
                }`}
              >
                {isPopular && (
                  <div className="bg-[#0077E6] px-4 py-2 text-center text-[11px] font-bold tracking-widest text-white uppercase">
                    Most Popular
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                {/* Plan Name */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display font-extrabold text-sm tracking-wider uppercase ${
                        isPopular ? 'text-[#38A3FF]' : 'text-[#0077E6]'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        isPopular ? 'text-slate-400' : 'text-slate-400'
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  {/* Large Prominent Price */}
                  <div className="pt-1">
                    <div
                      className={`font-display text-4xl font-extrabold tracking-tight tabular-nums leading-none ${
                        isPopular ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pkg.price}
                    </div>
                  </div>

                  {/* Clear Delivery Time Row */}
                  <div
                    className={`mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      isPopular
                        ? 'bg-white/10 text-slate-100'
                        : 'bg-[#EFF6FF] text-[#0056B3]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>Delivery Time: {pkg.delivery}</span>
                  </div>

                  <p
                    className={`pt-1 text-sm leading-relaxed ${
                      isPopular ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.summary}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className={`my-5 h-px w-full ${isPopular ? 'bg-white/15' : 'bg-slate-200'}`}
                />

                {/* Features Checklist */}
                <ul className="space-y-3 flex-1">
                  {pkg.features.map((feature) => {
                    const isBoldPerk = isHighlightedPerk(feature);
                    return (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm leading-snug ${
                          isPopular
                            ? isBoldPerk
                              ? 'text-white font-bold'
                              : 'text-slate-200'
                            : isBoldPerk
                              ? 'text-slate-900 font-bold'
                              : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular
                              ? isBoldPerk
                                ? 'text-[#22C55E]'
                                : 'text-[#38A3FF]'
                              : isBoldPerk
                                ? 'text-[#16A34A]'
                                : 'text-[#0077E6]'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>

                {/* Order Now Button */}
                <div className="pt-7 mt-auto space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(
                        buildWhatsAppLink(pkg.whatsappMessage),
                        `${pkg.name} — ${pkg.price}`
                      )
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isPopular
                        ? 'bg-[#22C55E] hover:bg-[#16A34A] text-white shadow-lg shadow-[#22C55E]/25'
                        : 'bg-[#22C55E] hover:bg-[#16A34A] text-white'
                    }`}
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Order Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPackageForForm(`${pkg.name} - ${pkg.price}`)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isPopular
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span>Send inquiry via form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Notes below Plans */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-slate-600 text-center">
          <p>
            Note: Logo Design alag service hai (<strong className="text-slate-900">Rs. 1,500</strong>
            ).{' '}
            <a href="#extra-services" className="font-semibold text-[#0077E6] hover:underline">
              Extra Services dekhein
            </a>
          </p>
          <span className="hidden sm:inline text-slate-300">|</span>
          <p>
            Custom project chahiye?{' '}
            <button
              type="button"
              onClick={() =>
                openOrderTerms(
                  buildWhatsAppLink(
                    'Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe custom website package ka quote chahiye.'
                  ),
                  'Custom Website Plan'
                )
              }
              className="font-semibold text-[#0077E6] hover:underline cursor-pointer"
            >
              WhatsApp par quote lein
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
