import React from 'react';
import { MockupVariant } from '../data/studioData';

interface BrowserMockupProps {
  variant: MockupVariant;
  expanded?: boolean;
  imageUrl?: string;
  title?: string;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  variant,
  expanded = false,
  imageUrl,
  title = 'Website design preview',
}) => {
  const heightClass = expanded ? 'h-72 sm:h-96' : 'h-56 sm:h-60';

  return (
    <div className="w-full overflow-hidden rounded-t-xl bg-black border-b border-white/10 select-none">
      {/* Clean minimalist frame header without any URL or link */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#111111] border-b border-white/5">
        <span className="w-2 h-2 rounded-full bg-neutral-600" />
        <span className="w-2 h-2 rounded-full bg-neutral-600" />
        <span className="w-2 h-2 rounded-full bg-neutral-600" />
      </div>

      {/* Rendered miniature website screen or custom uploaded design image */}
      <div
        className={`w-full ${heightClass} ${
          expanded && imageUrl ? 'overflow-y-auto' : 'overflow-hidden'
        } relative`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            referrerPolicy="no-referrer"
            loading={expanded ? 'eager' : 'lazy'}
            decoding="async"
            className={
              expanded
                ? 'w-full h-auto block object-top'
                : 'w-full h-full object-cover object-top'
            }
          />
        ) : (
          <>
        {variant === 'ecommerce' && (
          <div className="h-full w-full bg-[#FAF9F7] text-stone-900 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-200 text-[10px] font-medium">
              <span className="font-bold tracking-tight text-stone-900 text-xs">NOOR THREADS</span>
              <div className="flex items-center gap-3 text-stone-500">
                <span>Men</span>
                <span>Women</span>
                <span>Sale</span>
              </div>
              <span className="text-stone-900 font-semibold tabular-nums">Bag (2)</span>
            </div>
            <div className="grid grid-cols-12 gap-3 p-4 flex-1 items-center">
              <div className="col-span-6 space-y-2">
                <div className="text-[9px] uppercase tracking-wider text-stone-500">Winter Collection</div>
                <div className="text-base sm:text-lg font-bold leading-tight text-stone-900">
                  Crafted Everyday Apparel
                </div>
                <div className="text-[10px] text-stone-600 leading-snug">
                  Cash on delivery nationwide with instant WhatsApp order updates.
                </div>
                <div className="inline-block mt-1 px-2.5 py-1 bg-stone-900 text-white text-[9px] font-semibold rounded">
                  Shop New Arrivals
                </div>
              </div>
              <div className="col-span-6 grid grid-cols-2 gap-2 h-full">
                <div className="rounded-lg bg-gradient-to-br from-stone-300 via-stone-200 to-stone-400 p-2 flex flex-col justify-end">
                  <div className="text-[9px] font-semibold text-stone-900">Linen Kurta</div>
                  <div className="text-[9px] text-stone-700 tabular-nums">Rs. 3,450</div>
                </div>
                <div className="rounded-lg bg-gradient-to-br from-amber-100 via-stone-200 to-stone-300 p-2 flex flex-col justify-end">
                  <div className="text-[9px] font-semibold text-stone-900">Cotton Shawl</div>
                  <div className="text-[9px] text-stone-700 tabular-nums">Rs. 2,800</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'school' && (
          <div className="h-full w-full bg-white text-slate-900 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F2C59] text-white text-[10px]">
              <span className="font-bold tracking-tight text-xs">Al-Falah School</span>
              <div className="flex items-center gap-3 text-blue-100/90">
                <span>Admissions</span>
                <span>Academics</span>
                <span>Notices</span>
              </div>
            </div>
            <div className="p-4 bg-gradient-to-r from-[#0F2C59] to-[#1D4E89] text-white space-y-1.5">
              <div className="text-[9px] text-blue-200">Spring Intake Open 2027</div>
              <div className="text-base sm:text-lg font-bold leading-tight max-w-[230px]">
                Building Confident Future Leaders
              </div>
              <div className="inline-block mt-1 px-2.5 py-1 bg-amber-400 text-slate-950 text-[9px] font-bold rounded">
                Apply for Admission
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 p-3.5 flex-1 bg-slate-50">
              {[
                { label: 'Campuses', value: '3 Branches' },
                { label: 'Grade Levels', value: 'Play – Matric' },
                { label: 'Notice Board', value: 'Updated Live' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-slate-200 rounded-md p-2 flex flex-col justify-center"
                >
                  <span className="text-[8px] text-slate-500">{item.label}</span>
                  <span className="text-[10px] font-bold text-[#0F2C59] mt-0.5 tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {variant === 'business' && (
          <div className="h-full w-full bg-[#0B111B] text-white flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 text-[10px]">
              <span className="font-bold tracking-tight text-xs text-white">CRESCENT BUILDERS</span>
              <div className="flex items-center gap-3 text-slate-400">
                <span>Projects</span>
                <span>Services</span>
                <span className="text-[#38BDF8] font-medium">Quote</span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between bg-gradient-to-br from-[#0B111B] via-[#111C2D] to-[#0B111B]">
              <div className="space-y-1.5 max-w-[260px]">
                <div className="text-[9px] text-sky-400">Commercial & Residential Engineering</div>
                <div className="text-base sm:text-lg font-bold leading-tight">
                  Precision Spaces Built to Last
                </div>
                <div className="text-[10px] text-slate-400 leading-snug">
                  Turnkey grey structure, interior design, and corporate fit-outs.
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/80">
                <div>
                  <div className="text-xs font-bold text-white tabular-nums">42+</div>
                  <div className="text-[8px] text-slate-400">Completed Sites</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-white tabular-nums">12 Yrs</div>
                  <div className="text-[8px] text-slate-400">Field Experience</div>
                </div>
                <div className="flex items-end justify-end">
                  <span className="px-2 py-1 rounded bg-[#0080F6] text-white text-[9px] font-semibold">
                    Get Estimate
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'clinic' && (
          <div className="h-full w-full bg-[#F4F9F9] text-slate-900 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-teal-100 text-[10px]">
              <span className="font-bold text-teal-900 text-xs">Pearl Dental</span>
              <div className="flex items-center gap-3 text-slate-500">
                <span>Treatments</span>
                <span>Doctors</span>
                <span className="text-teal-700 font-semibold">Book Visit</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-3 p-4 flex-1 items-center">
              <div className="col-span-7 space-y-2">
                <div className="text-[9px] text-teal-700 font-medium">Dental & Aesthetic Studio</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  Gentle Care for Confident Smiles
                </div>
                <div className="text-[10px] text-slate-600 leading-snug">
                  Modern digital x-rays, implants, and orthodontic plans.
                </div>
                <div className="inline-block px-2.5 py-1 bg-teal-700 text-white text-[9px] font-semibold rounded">
                  Book Appointment
                </div>
              </div>
              <div className="col-span-5 space-y-2">
                <div className="bg-white border border-teal-100 rounded-lg p-2.5">
                  <div className="text-[9px] font-semibold text-teal-900">Teeth Whitening</div>
                  <div className="text-[8px] text-slate-500 mt-0.5 tabular-nums">45 min session</div>
                </div>
                <div className="bg-white border border-teal-100 rounded-lg p-2.5">
                  <div className="text-[9px] font-semibold text-teal-900">Clear Aligners</div>
                  <div className="text-[8px] text-slate-500 mt-0.5">Free consultation</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'cafe' && (
          <div className="h-full w-full bg-[#1C1612] text-amber-50 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-amber-900/40 text-[10px]">
              <span className="font-bold tracking-tight text-amber-200 text-xs">Oven & Hearth</span>
              <div className="flex items-center gap-3 text-amber-100/70">
                <span>Menu</span>
                <span>Cakes</span>
                <span>Hours</span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between bg-gradient-to-br from-[#231B15] via-[#1C1612] to-[#2E2017]">
              <div className="space-y-1.5">
                <div className="text-[9px] text-amber-300/90">Freshly Baked Daily · Multan</div>
                <div className="text-base sm:text-lg font-bold leading-tight text-white">
                  Artisan Breads & Specialty Coffee
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="rounded-md bg-white/5 border border-amber-200/15 p-2 flex items-center justify-between">
                  <span className="text-[9px] text-amber-100">Chocolate Fudge</span>
                  <span className="text-[9px] font-bold text-amber-300 tabular-nums">Rs. 2,200</span>
                </div>
                <div className="rounded-md bg-white/5 border border-amber-200/15 p-2 flex items-center justify-between">
                  <span className="text-[9px] text-amber-100">Caramel Latte</span>
                  <span className="text-[9px] font-bold text-amber-300 tabular-nums">Rs. 650</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'realestate' && (
          <div className="h-full w-full bg-white text-slate-900 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 text-[10px]">
              <span className="font-bold text-slate-900 text-xs">INDUS PRIME</span>
              <div className="flex items-center gap-3 text-slate-500">
                <span>Buy</span>
                <span>Plots</span>
                <span>Agents</span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between bg-slate-50">
              <div className="space-y-1">
                <div className="text-[9px] text-slate-500">Verified Residential & Commercial Plots</div>
                <div className="text-base sm:text-lg font-bold leading-tight text-slate-900">
                  Find Your Next Address
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <div className="rounded-lg bg-white border border-slate-200 overflow-hidden">
                  <div className="h-12 bg-gradient-to-br from-slate-700 to-slate-900 p-2 flex items-end">
                    <span className="text-[8px] font-medium text-white">10 Marla Villa</span>
                  </div>
                  <div className="p-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold text-slate-900 tabular-nums">Rs. 4.2 Cr</span>
                    <span className="text-[8px] text-[#0080F6] font-medium">View</span>
                  </div>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 overflow-hidden">
                  <div className="h-12 bg-gradient-to-br from-blue-900 to-slate-800 p-2 flex items-end">
                    <span className="text-[8px] font-medium text-white">1 Kanal Plot</span>
                  </div>
                  <div className="p-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold text-slate-900 tabular-nums">Rs. 2.8 Cr</span>
                    <span className="text-[8px] text-[#0080F6] font-medium">View</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
};
