import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

interface PricingProps {
  onSelectPackageForForm: (packageLabel: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPackageForForm }) => {
  const { packages, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();
  const corePackages = packages.slice(0, 3);
  const specialtyPackages = packages.slice(3);

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2.5 mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#0077E6] uppercase">
            Website Plans
          </p>
          <h2
            className="font-display font-bold text-slate-900 tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            Simple, Transparent Website Packages
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Choose the website that fits your goals. Every package is mobile-friendly, fast, and
            includes direct WhatsApp integration with no hidden charges.
          </p>
        </div>

        {/* Row 1: Basic, Business (Featured), Premium */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {corePackages.map((pkg) => {
            const isFeatured = Boolean(pkg.recommended);
            return (
              <article
                key={pkg.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                  isFeatured
                    ? 'bg-[#080D16] text-white border border-[#0077E6] shadow-xl shadow-[#0077E6]/15'
                    : 'bg-white text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-[#38A3FF]' : 'text-slate-500'
                      }`}
                    >
                      {isFeatured ? `Most Popular · ${pkg.delivery}` : pkg.delivery}
                    </div>
                    <h3
                      className={`font-display font-bold text-xl ${
                        isFeatured ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="pb-5 border-b border-current/10">
                    <div
                      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${
                        isFeatured ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {pkg.price}
                    </div>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isFeatured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {pkg.summary}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm ${
                          isFeatured ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#38A3FF]' : 'text-[#0080F6]'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-7 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(
                        buildWhatsAppLink(pkg.whatsappMessage),
                        `${pkg.name} — ${pkg.price}`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Order on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPackageForForm(`${pkg.name} - ${pkg.price}`)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      isFeatured
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span>Or request via contact form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Row 2: School Website & Online Store (Full Balanced 2-Column Row) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {specialtyPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="rounded-2xl p-6 sm:p-8 bg-[#F8FAFC] text-slate-900 border border-slate-200 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-[#0080F6]">
                      Specialized Solution · {pkg.delivery}
                    </div>
                    <h3 className="font-display font-bold text-2xl text-slate-900">{pkg.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md pt-1">
                      {pkg.summary}
                    </p>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight tabular-nums whitespace-nowrap shrink-0">
                    {pkg.price}
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#0080F6] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openOrderTerms(
                      buildWhatsAppLink(pkg.whatsappMessage),
                      `${pkg.name} — ${pkg.price}`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                  <span>Order {pkg.name} on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPackageForForm(`${pkg.name} - ${pkg.price}`)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Send Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Custom package note */}
        <p className="mt-8 text-sm text-slate-600 text-center">
          Need a custom web application or extra pages?{' '}
          <button
            type="button"
            onClick={() =>
              openOrderTerms(
                buildWhatsAppLink(
                  'Assalam-o-Alaikum ZYN WEB STUDIO! I need a custom website package quotation.'
                ),
                'Custom Website Package'
              )
            }
            className="font-semibold text-[#0080F6] hover:underline cursor-pointer"
          >
            Message us on WhatsApp for a custom quote.
          </button>
        </p>
      </div>
    </section>
  );
};
