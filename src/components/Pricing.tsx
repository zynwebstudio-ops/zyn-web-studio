import React from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';
import { Reveal } from './Reveal';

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
    <section
      id="services"
      className="py-16 sm:py-24 bg-black text-white border-b border-white/10 scroll-mt-16"
    >
      <div id="pricing" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
            Services &amp; Plans
          </p>
          <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.85rem,3.4vw,2.75rem)] text-balance">
            Simple, Transparent Website Plans
          </h2>
          <div className="w-16 h-[2px] bg-[#2D7DFF] mx-auto" />
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
            Chote se bare tak 5 clear plans — apni zaroorat ke mutabiq plan chunein aur seedha
            WhatsApp par order karein.
          </p>
        </Reveal>

        {/* 4 Core Ordered Plans: Smallest to Largest */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {packages
            .filter((pkg) => pkg.id !== 'custom-system-portal')
            .map((pkg, index) => {
              const isPopular = Boolean(pkg.recommended);
              const isTopTier = index === 3 && !isPopular;

              return (
                <Reveal key={pkg.id} delay={index * 90} className="flex">
                  <article
                    className={`relative w-full rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                      isPopular
                        ? 'bg-[#08101E] text-white border-2 border-[#2D7DFF] shadow-2xl shadow-[#2D7DFF]/15'
                        : isTopTier
                          ? 'bg-[#0A0A0A] text-white border border-[#2D7DFF]/45 border-t-4 border-t-[#2D7DFF] hover:border-[#2D7DFF]/80'
                          : 'bg-[#0A0A0A] text-white border border-white/10 hover:border-[#2D7DFF]/50'
                    }`}
                  >
                    {isPopular && (
                      <div className="bg-[#2D7DFF] px-4 py-2 text-center text-[11px] font-bold tracking-[0.2em] text-white uppercase">
                        Most Popular
                      </div>
                    )}

                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      {/* Plan Name */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-extrabold text-sm tracking-wider text-[#2D7DFF] uppercase">
                            {pkg.name}
                          </h3>
                          <span className="text-xs font-medium text-neutral-500 tabular-nums">
                            0{index + 1}
                          </span>
                        </div>

                        {/* Large Prominent Price */}
                        <div className="pt-1">
                          <div className="font-display text-4xl font-extrabold tracking-tight tabular-nums leading-none text-white">
                            {pkg.price}
                          </div>
                        </div>

                        {/* Clear Delivery Time Row */}
                        <div className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold bg-[#2D7DFF]/12 border border-[#2D7DFF]/30 text-[#9EC4FF]">
                          <Clock className="w-3.5 h-3.5 shrink-0 text-[#2D7DFF]" />
                          <span>Delivery Time: {pkg.delivery}</span>
                        </div>

                        <p className="pt-1 text-sm leading-relaxed text-neutral-400">
                          {pkg.summary}
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="my-5 h-px w-full bg-white/10" />

                      {/* Features Checklist */}
                      <ul className="space-y-3 flex-1">
                        {pkg.features.map((feature) => {
                          const isBoldPerk = isHighlightedPerk(feature);
                          return (
                            <li
                              key={feature}
                              className={`flex items-start gap-2.5 text-sm leading-snug ${
                                isBoldPerk ? 'text-white font-bold' : 'text-neutral-300'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isBoldPerk ? 'text-[#2D7DFF] stroke-[2.75]' : 'text-[#2D7DFF]/80'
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
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            isPopular
                              ? 'bg-[#2D7DFF] hover:bg-[#1B66E0] text-white shadow-lg shadow-[#2D7DFF]/25'
                              : 'bg-[#2D7DFF] hover:bg-[#1B66E0] text-white'
                          }`}
                        >
                          <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                          <span>Order Now</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectPackageForForm(`${pkg.name} - ${pkg.price}`)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Send inquiry via form</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
        </div>

        {/* Full-Width Flagship 5th Plan: Custom System / Portal Plan */}
        {packages
          .filter((pkg) => pkg.id === 'custom-system-portal')
          .map((pkg) => (
            <Reveal key={pkg.id} delay={120} className="mt-6">
              <article className="relative w-full rounded-2xl overflow-hidden bg-[#0A0A0A] text-white border border-[#2D7DFF]/55 border-t-4 border-t-[#2D7DFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#2D7DFF]/85">
                <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left Summary & Price Column */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-extrabold text-sm tracking-wider text-[#2D7DFF] uppercase">
                        {pkg.name}
                      </h3>
                      <span className="text-xs font-medium text-neutral-500 tabular-nums">05</span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        Starting From
                      </div>
                      <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none text-white">
                        Rs. 75,000
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold bg-[#2D7DFF]/12 border border-[#2D7DFF]/30 text-[#9EC4FF]">
                      <Clock className="w-3.5 h-3.5 shrink-0 text-[#2D7DFF]" />
                      <span>Delivery Time: {pkg.delivery}</span>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-neutral-400">
                      {pkg.summary}
                    </p>

                    <div className="pt-2 space-y-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openOrderTerms(
                            buildWhatsAppLink(pkg.whatsappMessage),
                            `${pkg.name} — ${pkg.price}`
                          )
                        }
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                        <span>Get Quote on WhatsApp</span>
                      </button>

                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectPackageForForm(`${pkg.name} - ${pkg.price}`)}
                          className="inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Send inquiry via form</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right 2-Column Features List */}
                  <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-4">
                      Systems &amp; Included Capabilities
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-neutral-200"
                        >
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#2D7DFF] stroke-[2.5]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

        {/* Clean Notes below Plans */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-neutral-400 text-center">
          <p>
            Note: Logo Design alag service hai (<strong className="text-white">Rs. 1,500</strong>).{' '}
            <a href="#extra-services" className="font-semibold text-[#2D7DFF] hover:underline">
              Extra Services dekhein
            </a>
          </p>
          <span className="hidden sm:inline text-white/20">|</span>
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
              className="font-semibold text-[#2D7DFF] hover:underline cursor-pointer"
            >
              WhatsApp par quote lein
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
