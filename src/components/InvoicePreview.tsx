import React from 'react';
import { Smartphone, Wallet } from 'lucide-react';
import { STUDIO_INFO, SavedInvoice, getDisplayInvoiceStatus } from '../data/studioData';
import { calculateRemaining, formatRs } from '../utils/invoiceCanvas';
import { WhatsAppSolidIcon } from './Icons';

interface InvoicePreviewProps {
  invoice: SavedInvoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  const remaining = calculateRemaining(invoice);
  const displayStatus = getDisplayInvoiceStatus(invoice.status);
  const isFullyPaid = displayStatus === 'FULLY PAID';

  return (
    <div
      id="zyn-printable-invoice"
      className="w-full max-w-[600px] mx-auto bg-white rounded-xl overflow-hidden border border-slate-200 shadow-lg text-slate-900 select-none"
    >
      {/* Top Blue Banner matching exact uploaded invoice */}
      <div className="bg-gradient-to-r from-[#0071E3] to-[#0084F8] px-5 sm:px-7 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={STUDIO_INFO.logoPath}
            alt="ZYN WEB STUDIO"
            referrerPolicy="no-referrer"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover bg-white ring-2 ring-white/25 shrink-0"
          />
          <div className="min-w-0">
            <div className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-tight">
              ZYN WEB STUDIO
            </div>
            <div className="text-[11px] sm:text-xs text-white/90 mt-0.5 truncate">
              {invoice.studioSubtitle || 'Professional Website Services - Jhelum'}
            </div>
            <div className="w-10 h-0.5 bg-white/60 mt-1.5" />
          </div>
        </div>

        <div className="text-right shrink-0 ml-auto flex flex-col items-end">
          <div className="font-display font-black text-2xl sm:text-3xl tracking-tight leading-none">
            INVOICE
          </div>
          <div
            className={`mt-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wide text-white ${
              isFullyPaid ? 'bg-[#16A34A]' : 'bg-[#D97706]'
            }`}
          >
            Status: {displayStatus}
          </div>
          <div className="text-[11px] sm:text-xs font-semibold text-white/95 mt-2 tabular-nums">
            INVOICE #{' '}
            <span className="inline-block min-w-[68px] border-b border-white/75 text-center pb-0.5">
              {invoice.invoiceNumber || ''}
            </span>
          </div>
          <div className="text-[11px] sm:text-xs font-semibold text-white/95 mt-1 tabular-nums">
            DATE:{' '}
            <span className="inline-block min-w-[82px] border-b border-white/75 text-center pb-0.5">
              {invoice.date || '__ / __ / ____'}
            </span>
          </div>
        </div>
      </div>

      {/* Body Sections */}
      <div className="p-4 sm:p-6 space-y-5 bg-white">
        {/* 1. CLIENT DETAILS */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-5 bg-[#0077E6] rounded-xs shrink-0" />
            <h3 className="font-display font-bold text-xs sm:text-sm tracking-wide text-[#0077E6] uppercase shrink-0">
              Client Details
            </h3>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-[13px]">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Client Name:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.clientName}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Business Name:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.businessName}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Phone / WhatsApp:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 tabular-nums min-h-[18px]">
                {invoice.phone}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Address:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.address}
              </span>
            </div>
          </div>
        </section>

        {/* 2. ORDER DETAILS */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-5 bg-[#0077E6] rounded-xs shrink-0" />
            <h3 className="font-display font-bold text-xs sm:text-sm tracking-wide text-[#0077E6] uppercase shrink-0">
              Order Details
            </h3>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-[13px]">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Website Package:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.websitePackage}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Extra Services:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.extraServices}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Domain:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 min-h-[18px]">
                {invoice.domain}
              </span>
            </div>

            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-semibold text-slate-900 whitespace-nowrap shrink-0">
                Delivery Date:
              </span>
              <span className="flex-1 border-b border-dotted border-slate-300 text-slate-700 font-medium truncate pb-0.5 tabular-nums min-h-[18px]">
                {invoice.deliveryDate}
              </span>
            </div>
          </div>
        </section>

        {/* 3. PAYMENT SUMMARY */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-5 bg-[#0077E6] rounded-xs shrink-0" />
            <h3 className="font-display font-bold text-xs sm:text-sm tracking-wide text-[#0077E6] uppercase shrink-0">
              Payment Summary
            </h3>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 text-xs sm:text-[13px]">
            <div className="sm:col-span-7 space-y-2.5 sm:pr-4 sm:border-r sm:border-slate-200">
              {[
                { label: 'Total Amount:', value: formatRs(invoice.totalAmount) },
                { label: 'Discount:', value: formatRs(invoice.discount) },
                { label: 'Advance Paid:', value: formatRs(invoice.advancePaid) },
              ].map((row) => (
                <div key={row.label} className="flex items-baseline gap-2">
                  <span className="font-semibold text-slate-900 w-28 shrink-0">{row.label}</span>
                  <span className="font-medium text-slate-700 shrink-0">Rs.</span>
                  <span className="flex-1 border-b border-dotted border-slate-300 text-right font-semibold text-slate-900 tabular-nums pb-0.5">
                    {row.value}
                  </span>
                </div>
              ))}

              <div className="flex items-baseline gap-2 bg-[#EAF2FB] rounded-lg px-2.5 py-2 mt-1">
                <span className="font-bold text-slate-900 w-28 shrink-0">Remaining Balance:</span>
                <span className="font-bold text-slate-900 shrink-0">Rs.</span>
                <span className="flex-1 border-b border-dotted border-slate-400 text-right font-extrabold text-[#0056B3] tabular-nums pb-0.5">
                  {formatRs(remaining)}
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 flex flex-col">
              <div className="flex-1 min-h-[112px] rounded-lg border border-dashed border-slate-300 p-2.5 space-y-1">
                <div className="text-[11px] font-semibold text-slate-500">Notes:</div>
                <p className="text-[11px] sm:text-xs text-slate-700 whitespace-pre-wrap leading-relaxed">
                  {invoice.notes}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PAYMENT METHOD */}
        <section className="rounded-xl bg-[#EAF2FB] p-4 space-y-2.5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-900/10">
            <span className="w-7 h-7 rounded-full bg-[#0077E6] text-white flex items-center justify-center shrink-0">
              <Wallet className="w-3.5 h-3.5" />
            </span>
            <h3 className="font-display font-bold text-xs sm:text-sm tracking-wide text-slate-900 uppercase">
              Payment Method
            </h3>
          </div>

          <div className="space-y-2 text-xs sm:text-[13px]">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-900/5">
              <span className="w-7 h-7 rounded-full bg-[#0077E6] text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0 truncate">
                <strong className="text-slate-900">JazzCash:</strong>{' '}
                <span className="text-slate-700 tabular-nums">{invoice.jazzCash}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-900/5">
              <span className="w-7 h-7 rounded-full bg-[#0077E6] text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0 truncate">
                <strong className="text-slate-900">Easypaisa:</strong>{' '}
                <span className="text-slate-700 tabular-nums">{invoice.easypaisa}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#0077E6] text-white flex items-center justify-center shrink-0">
                <WhatsAppSolidIcon className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0 truncate">
                <strong className="text-slate-900">WhatsApp:</strong>{' '}
                <span className="text-slate-700 tabular-nums">{invoice.whatsappContact}</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Blue Footer Bar */}
      <div className="bg-[#0077E6] px-5 py-3.5 text-center text-white text-xs sm:text-[13px]">
        <span className="font-display">
          Thank you for choosing <strong className="font-extrabold">ZYN WEB STUDIO</strong>. We
          appreciate your business.
        </span>
      </div>
    </div>
  );
};
