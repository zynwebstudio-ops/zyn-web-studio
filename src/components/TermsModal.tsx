import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, ShieldCheck, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { WhatsAppSolidIcon } from './Icons';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappUrl: string;
  orderLabel?: string;
  initialExpanded?: boolean;
}

export const TermsModal: React.FC<TermsModalProps> = ({
  isOpen,
  onClose,
  whatsappUrl,
  orderLabel,
  initialExpanded = false,
}) => {
  const { settings, buildWhatsAppLink } = useStudioStore();
  const [agreed, setAgreed] = useState(false);
  const [expanded, setExpanded] = useState(initialExpanded);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setAgreed(false);
      setExpanded(initialExpanded);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    return undefined;
  }, [isOpen, initialExpanded, onClose]);

  if (!isOpen) return null;

  const targetUrl =
    whatsappUrl ||
    buildWhatsAppLink(
      'Assalam-o-Alaikum ZYN WEB STUDIO! I agree to the Terms & Policies and want to place an order.'
    ) ||
    buildWhatsAppUrl(
      'Assalam-o-Alaikum ZYN WEB STUDIO! I agree to the Terms & Policies and want to place an order.'
    );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-sm animate-[fadeIn_160ms_ease-out]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[800px] max-h-[92vh] bg-[#0A0A0A] text-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-white/15 flex flex-col overflow-hidden animate-[slideUp_220ms_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-white/10 flex items-start justify-between gap-4 shrink-0 bg-black">
          <div className="space-y-0.5 min-w-0">
            <div className="font-display text-lg sm:text-xl font-black text-[#2D7DFF] tracking-tight">
              ZYN WEB STUDIO
            </div>
            <p className="text-xs text-neutral-400">
              Professional Website Services — Jhelum, Pakistan
            </p>
            <h2
              id="terms-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-white pt-1"
            >
              Terms, Privacy &amp; Refund Policy
            </h2>
            {orderLabel && (
              <p className="text-xs font-medium text-neutral-400 pt-0.5 truncate">
                Order: <span className="text-white font-semibold">{orderLabel}</span>
              </p>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close terms and policies"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#2D7DFF] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-4">
          {/* Quick Intro & Toggle Button to Slide Open Full Policy */}
          <div className="rounded-xl bg-[#08101E] border border-[#2D7DFF]/30 p-4 space-y-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2D7DFF] shrink-0 mt-0.5" />
              <div className="text-sm text-neutral-300 leading-relaxed space-y-1">
                <p>
                  Before proceeding to WhatsApp, please review and agree to our{' '}
                  <strong className="text-white">
                    Terms &amp; Conditions, Privacy Policy, and Refund Policy
                  </strong>
                  .
                </p>
                <p className="text-xs text-neutral-400">
                  50% advance payment confirms order · Free demo shown first · 2 free revision
                  rounds.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-black hover:bg-[#2D7DFF]/15 border border-[#2D7DFF]/35 text-[#2D7DFF] text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4 shrink-0" />
                <span>
                  {expanded ? 'Hide Full Terms & Conditions' : 'Read Full Terms & Conditions'}
                </span>
              </span>
              {expanded ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>
          </div>

          {/* Smooth Sliding Terms & Policies Content */}
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
              expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <div className="pt-2 pb-2 space-y-6 text-sm text-neutral-300 leading-relaxed">
                <div className="space-y-1 text-center border-b border-white/10 pb-4">
                  <p className="text-xs text-neutral-500">Last Updated: January 2026</p>
                  <p className="text-sm text-neutral-300">
                    Welcome to ZYN WEB STUDIO. By ordering our services, you agree to the following
                    terms. Please read them carefully.
                  </p>
                </div>

                {/* 1. Terms & Conditions */}
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-[#2D7DFF] border-b border-white/10 pb-1.5">
                    1. Terms &amp; Conditions
                  </h3>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-white">1.1 Order Confirmation</h4>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                      <li>Work will start only after 50% advance payment is received.</li>
                      <li>Order details, package and delivery date will be confirmed on WhatsApp.</li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-white">1.2 Delivery Time</h4>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                      <li>Basic / Business Website: 3 to 5 Working Days</li>
                      <li>Premium / School Website: 5 to 7 Working Days</li>
                      <li>Online Store: 7 to 15 Working Days</li>
                      <li>
                        Delivery time starts after we receive all content (logo, photos, text) from
                        client.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-white">1.3 Revisions</h4>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                      <li>Client will get 2 FREE revision rounds after demo.</li>
                      <li>After 2 revisions, each extra change will cost Rs. 500.</li>
                      <li>Complete design change after approval will be treated as a new order.</li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-white">1.4 Domain &amp; Hosting</h4>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                      <li>
                        Domain + Hosting charges are NOT included in website price unless mentioned
                        in invoice.
                      </li>
                      <li>Domain + Hosting: Rs. 5,000 / Year (Separate).</li>
                      <li>Domain will be registered on client&apos;s name and email.</li>
                      <li>
                        If client does not renew hosting, website will go offline. We are not
                        responsible for that.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-white">1.5 Content Responsibility</h4>
                    <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                      <li>
                        Client is responsible for all text, images and content provided for website.
                      </li>
                      <li>
                        We are not responsible for any copyright issue of client-provided content.
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#08101E] border border-[#2D7DFF]/30 p-4 text-sm text-neutral-300">
                    <strong className="text-[#2D7DFF]">Important:</strong> Once the website is
                    approved and made LIVE, it will be considered as completed work.
                  </div>
                </div>

                {/* 2. Privacy Policy */}
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#2D7DFF] border-b border-white/10 pb-1.5">
                    2. Privacy Policy
                  </h3>
                  <p>At ZYN WEB STUDIO, we respect your privacy.</p>
                  <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                    <li>
                      We collect only Name, Phone Number, Business Name and Email for order purpose.
                    </li>
                    <li>
                      Your information will NEVER be shared, sold or given to any third party.
                    </li>
                    <li>
                      Your information is used only to contact you about your project and to build
                      your website.
                    </li>
                    <li>We do not store your JazzCash / Easypaisa PIN or bank details.</li>
                    <li>
                      You can ask us anytime to delete your data by contacting us on WhatsApp.
                    </li>
                  </ul>
                </div>

                {/* 3. Refund Policy */}
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#2D7DFF] border-b border-white/10 pb-1.5">
                    3. Refund Policy
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                    <li>
                      <strong className="text-white">
                        Advance Payment (50%) is Non-Refundable
                      </strong>{' '}
                      because work starts immediately after advance.
                    </li>
                    <li>
                      If we fail to deliver the website within agreed time and without any reason,
                      full payment will be refunded.
                    </li>
                    <li>No refund will be given after website is approved and made LIVE.</li>
                    <li>
                      If client cancels the project in the middle, advance will not be refunded.
                    </li>
                    <li>
                      Refund, if applicable, will be sent within 3-5 working days via JazzCash /
                      Easypaisa / Bank Transfer.
                    </li>
                  </ul>

                  <div className="rounded-xl bg-[#08101E] border border-[#2D7DFF]/30 p-4 text-sm text-neutral-300">
                    <strong className="text-[#2D7DFF]">Our Promise:</strong> We show a FREE Demo
                    first. If you don&apos;t like the demo, you can cancel before final payment.
                    Your money will not be wasted.
                  </div>
                </div>

                {/* 4. Contact Us */}
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#2D7DFF] border-b border-white/10 pb-1.5">
                    4. Contact Us
                  </h3>
                  <p>If you have any question about these policies, contact us:</p>
                  <div className="rounded-xl bg-black border border-white/10 text-white p-5 text-center space-y-1.5 text-sm">
                    <div>
                      WhatsApp:{' '}
                      <span className="text-[#2D7DFF] font-semibold tabular-nums">
                        {settings.phoneDisplay}
                      </span>
                    </div>
                    <div>
                      Email:{' '}
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-[#2D7DFF] hover:underline font-semibold break-all"
                      >
                        {settings.email}
                      </a>
                    </div>
                    <div className="text-neutral-400">Location: Jhelum, Punjab, Pakistan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer: Agree Checkbox + Proceed Button */}
        <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-black space-y-3 shrink-0">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-white/25 bg-black text-[#2D7DFF] accent-[#2D7DFF] cursor-pointer shrink-0"
            />
            <span className="text-xs sm:text-sm text-neutral-300 leading-snug">
              I agree to the{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setExpanded(true);
                }}
                className="font-semibold text-[#2D7DFF] hover:underline cursor-pointer"
              >
                Terms &amp; Conditions, Privacy Policy &amp; Refund Policy
              </button>
              .
            </span>
          </label>

          {agreed ? (
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm sm:text-base font-bold transition-colors"
            >
              <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
              <span>Agree &amp; Order On WhatsApp →</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 text-neutral-500 text-sm sm:text-base font-bold cursor-not-allowed"
            >
              <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
              <span>Agree &amp; Order On WhatsApp →</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
