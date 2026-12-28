import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FilePlus2,
  Printer,
  Save,
  Search,
  Share2,
  Trash2,
} from 'lucide-react';
import {
  DEFAULT_INVOICE_PAYMENT,
  INVOICE_NOTES_PRESETS,
  InvoiceStatus,
  SavedInvoice,
  getDisplayInvoiceStatus,
} from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import {
  buildInvoiceWhatsAppMessage,
  calculateRemaining,
  downloadInvoicePng,
  formatRs,
  shareInvoiceImage,
} from '../utils/invoiceCanvas';
import { InvoicePreview } from './InvoicePreview';
import { WhatsAppSolidIcon } from './Icons';

interface InvoiceManagerProps {
  draftSeed: Partial<SavedInvoice> | null;
  onDraftSeedConsumed: () => void;
  onNotify: (msg: string) => void;
}

function getTodayFormatted(): string {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  return `${d} / ${m} / ${y}`;
}

function createBlankInvoice(existingCount: number, whatsappDisplay: string): SavedInvoice {
  const nextNumber = 1001 + existingCount;
  return {
    id: `inv-${Date.now()}`,
    invoiceNumber: `ZYN-${nextNumber}`,
    date: getTodayFormatted(),
    studioSubtitle: DEFAULT_INVOICE_PAYMENT.studioSubtitle,
    clientName: '',
    businessName: '',
    phone: '',
    address: '',
    websitePackage: 'Business Website',
    extraServices: '',
    domain: '',
    deliveryDate: '',
    totalAmount: 15000,
    discount: 0,
    advancePaid: 0,
    notes: INVOICE_NOTES_PRESETS.advance,
    jazzCash: DEFAULT_INVOICE_PAYMENT.jazzCash,
    easypaisa: DEFAULT_INVOICE_PAYMENT.easypaisa,
    whatsappContact: whatsappDisplay || DEFAULT_INVOICE_PAYMENT.whatsappContact,
    status: 'PARTIALLY PAID',
    updatedAt: '',
  };
}

export const InvoiceManager: React.FC<InvoiceManagerProps> = ({
  draftSeed,
  onDraftSeedConsumed,
  onNotify,
}) => {
  const {
    invoices,
    packages,
    settings,
    saveInvoice,
    updateInvoiceStatus,
    deleteInvoice,
    buildWhatsAppLink,
  } = useStudioStore();

  const [current, setCurrent] = useState<SavedInvoice>(() =>
    createBlankInvoice(invoices.length, settings.phoneDisplay)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [busyAction, setBusyAction] = useState<'download' | 'share' | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (draftSeed) {
      setCurrent({
        ...createBlankInvoice(invoices.length, settings.phoneDisplay),
        ...draftSeed,
      });
      onDraftSeedConsumed();
    }
  }, [draftSeed, invoices.length, settings.phoneDisplay, onDraftSeedConsumed]);

  const remaining = calculateRemaining(current);

  const handleField = <K extends keyof SavedInvoice>(key: K, value: SavedInvoice[K]) => {
    setCurrent((prev) => ({ ...prev, [key]: value }));
  };

  const handleQuickPackage = (pkgId: string) => {
    const found = packages.find((p) => p.id === pkgId);
    if (!found) return;
    setCurrent((prev) => ({
      ...prev,
      websitePackage: found.name,
      totalAmount: found.numericPrice,
    }));
  };

  const handleNewInvoice = () => {
    setCurrent(createBlankInvoice(invoices.length, settings.phoneDisplay));
    onNotify('Ready to create a new invoice.');
  };

  const handleSave = () => {
    if (!current.clientName.trim()) {
      onNotify('Please enter Client Name before saving.');
      return;
    }
    const normalizedStatus: InvoiceStatus = getDisplayInvoiceStatus(current.status);
    const toSave: SavedInvoice = { ...current, status: normalizedStatus };
    saveInvoice(toSave);
    setCurrent(toSave);
    onNotify(`Invoice ${toSave.invoiceNumber} saved.`);
  };

  const handleDownloadPng = async () => {
    setBusyAction('download');
    try {
      await downloadInvoicePng(current);
      onNotify('Invoice PNG downloaded.');
    } catch {
      onNotify('Could not generate invoice image.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleShareImage = async () => {
    setBusyAction('share');
    try {
      const result = await shareInvoiceImage(current);
      onNotify(
        result === 'shared'
          ? 'Invoice image ready to share!'
          : 'Image downloaded — attach it in WhatsApp.'
      );
    } catch {
      onNotify('Could not share image.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildInvoiceWhatsAppMessage(current));
      setCopied(true);
      onNotify('Invoice text copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Could not copy text.');
    }
  };

  const whatsappShareUrl = buildWhatsAppLink(
    buildInvoiceWhatsAppMessage(current),
    current.phone.trim() || settings.whatsappNumber
  );

  const filteredInvoices = invoices.filter((inv) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      inv.invoiceNumber.toLowerCase().includes(q) ||
      inv.clientName.toLowerCase().includes(q) ||
      inv.businessName.toLowerCase().includes(q) ||
      inv.websitePackage.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Invoice Builder
          </h1>
          <p className="text-sm text-slate-600">
            Edit all invoice details live, download as a high-resolution image or PDF, and send
            straight to your client on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleNewInvoice}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>New Invoice</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0080F6] hover:bg-[#006AD1] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Invoice</span>
          </button>
        </div>
      </div>

      {/* Main Split Editor + Live Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column: Complete Editable Invoice Form */}
        <div className="xl:col-span-6 space-y-5">
          {/* Header Meta */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display font-bold text-sm text-[#0077E6] uppercase tracking-wide">
              Invoice Header
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Invoice Number</label>
                <input
                  type="text"
                  value={current.invoiceNumber}
                  onChange={(e) => handleField('invoiceNumber', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Date</label>
                <input
                  type="text"
                  value={current.date}
                  onChange={(e) => handleField('date', e.target.value)}
                  placeholder="27 / 12 / 2026"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">Studio Subtitle</label>
              <input
                type="text"
                value={current.studioSubtitle}
                onChange={(e) => handleField('studioSubtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700">Payment Status Badge</label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setCurrent((prev) => ({
                      ...prev,
                      status: 'PARTIALLY PAID',
                    }))
                  }
                  className={`px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                    getDisplayInvoiceStatus(current.status) === 'PARTIALLY PAID'
                      ? 'bg-[#D97706] border-[#D97706] text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Status: PARTIALLY PAID
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrent((prev) => ({
                      ...prev,
                      status: 'FULLY PAID',
                    }))
                  }
                  className={`px-3 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                    getDisplayInvoiceStatus(current.status) === 'FULLY PAID'
                      ? 'bg-[#16A34A] border-[#16A34A] text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Status: FULLY PAID
                </button>
              </div>
            </div>
          </div>

          {/* Client Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display font-bold text-sm text-[#0077E6] uppercase tracking-wide">
              Client Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Client Name</label>
                <input
                  type="text"
                  value={current.clientName}
                  onChange={(e) => handleField('clientName', e.target.value)}
                  placeholder="Enter client name"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Business Name</label>
                <input
                  type="text"
                  value={current.businessName}
                  onChange={(e) => handleField('businessName', e.target.value)}
                  placeholder="e.g. City Bakery"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={current.phone}
                  onChange={(e) => handleField('phone', e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Address / City</label>
                <input
                  type="text"
                  value={current.address}
                  onChange={(e) => handleField('address', e.target.value)}
                  placeholder="e.g. Jhelum, Punjab"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-sm text-[#0077E6] uppercase tracking-wide">
                Order Details
              </h2>
              <select
                aria-label="Quick fill package"
                defaultValue=""
                onChange={(e) => {
                  handleQuickPackage(e.target.value);
                  e.target.value = '';
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700"
              >
                <option value="" disabled>
                  Quick fill package…
                </option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} ({pkg.price})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Website Package</label>
                <input
                  type="text"
                  value={current.websitePackage}
                  onChange={(e) => handleField('websitePackage', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Extra Services</label>
                <input
                  type="text"
                  value={current.extraServices}
                  onChange={(e) => handleField('extraServices', e.target.value)}
                  placeholder="e.g. Logo / SEO / Hosting"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Domain</label>
                <input
                  type="text"
                  value={current.domain}
                  onChange={(e) => handleField('domain', e.target.value)}
                  placeholder="e.g. clientdomain.com"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Delivery Date</label>
                <input
                  type="text"
                  value={current.deliveryDate}
                  onChange={(e) => handleField('deliveryDate', e.target.value)}
                  placeholder="e.g. 05 / 01 / 2027"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display font-bold text-sm text-[#0077E6] uppercase tracking-wide">
              Payment Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Total Amount (Rs.)</label>
                <input
                  type="number"
                  min={0}
                  value={current.totalAmount}
                  onChange={(e) => handleField('totalAmount', Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Discount (Rs.)</label>
                <input
                  type="number"
                  min={0}
                  value={current.discount}
                  onChange={(e) => handleField('discount', Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Advance Paid (Rs.)</label>
                <input
                  type="number"
                  min={0}
                  value={current.advancePaid}
                  onChange={(e) => handleField('advancePaid', Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="rounded-lg bg-[#EAF2FB] px-4 py-3 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-800">Remaining Balance (Auto)</span>
              <span className="font-display font-extrabold text-lg text-[#0056B3] tabular-nums">
                Rs. {formatRs(remaining)}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-medium text-slate-700">Notes (Editable)</label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrent((prev) => ({
                        ...prev,
                        notes: INVOICE_NOTES_PRESETS.advance,
                        status: 'PARTIALLY PAID',
                      }))
                    }
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      current.notes === INVOICE_NOTES_PRESETS.advance
                        ? 'bg-[#EAF2FB] border-[#0077E6] text-[#0077E6]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Advance Note
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrent((prev) => ({
                        ...prev,
                        notes: INVOICE_NOTES_PRESETS.full,
                        status: 'FULLY PAID',
                      }))
                    }
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      current.notes === INVOICE_NOTES_PRESETS.full
                        ? 'bg-emerald-50 border-[#16A34A] text-[#16A34A]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    Full Payment Note
                  </button>
                </div>
              </div>
              <textarea
                rows={4}
                value={current.notes}
                onChange={(e) => handleField('notes', e.target.value)}
                placeholder="Payment terms or delivery notes..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm resize-y"
              />
            </div>
          </div>

          {/* Payment Method Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display font-bold text-sm text-[#0077E6] uppercase tracking-wide">
              Payment Method Details
            </h2>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">JazzCash</label>
                <input
                  type="text"
                  value={current.jazzCash}
                  onChange={(e) => handleField('jazzCash', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Easypaisa</label>
                <input
                  type="text"
                  value={current.easypaisa}
                  onChange={(e) => handleField('easypaisa', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">WhatsApp Number</label>
                <input
                  type="text"
                  value={current.whatsappContact}
                  onChange={(e) => handleField('whatsappContact', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Action Buttons + Live Invoice Preview */}
        <div className="xl:col-span-6 space-y-4 xl:sticky xl:top-6">
          {/* Action Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              disabled={busyAction === 'download'}
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{busyAction === 'download' ? 'Saving…' : 'Download PNG'}</span>
            </button>

            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-semibold transition-colors"
            >
              <WhatsAppSolidIcon className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp Share</span>
            </a>

            <button
              type="button"
              disabled={busyAction === 'share'}
              onClick={handleShareImage}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span>Share Image</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>Print / PDF</span>
            </button>
          </div>

          <div className="flex items-center justify-between px-1 text-xs text-slate-500">
            <span>
              {current.phone.trim()
                ? `WhatsApp sends directly to ${current.phone.trim()}`
                : 'Tip: Enter client phone to message them directly on WhatsApp'}
            </span>
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1 text-[#0077E6] font-semibold hover:underline cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy text'}</span>
            </button>
          </div>

          <InvoicePreview invoice={current} />
        </div>
      </div>

      {/* Saved Invoices History */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900">
              Saved Invoices ({invoices.length})
            </h2>
            <p className="text-xs text-slate-500">Click any saved invoice to edit, download, or resend.</p>
          </div>

          {invoices.length > 0 && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client or invoice #…"
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs"
              />
            </div>
          )}
        </div>

        {filteredInvoices.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            {invoices.length === 0
              ? 'No saved invoices yet. Fill in the details above and click Save Invoice.'
              : 'No invoices match your search.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3 whitespace-nowrap">Invoice #</th>
                  <th className="px-4 py-3 whitespace-nowrap">Client</th>
                  <th className="px-4 py-3 whitespace-nowrap">Package</th>
                  <th className="px-4 py-3 whitespace-nowrap text-right">Total</th>
                  <th className="px-4 py-3 whitespace-nowrap text-right">Remaining</th>
                  <th className="px-4 py-3 whitespace-nowrap">Status</th>
                  <th className="px-4 py-3 whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInvoices.map((inv) => {
                  const invRem = calculateRemaining(inv);
                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {inv.invoiceNumber}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-medium text-slate-900">{inv.clientName}</div>
                        <div className="text-xs text-slate-500">{inv.businessName || inv.phone}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                        {inv.websitePackage}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-slate-900 tabular-nums whitespace-nowrap">
                        Rs. {formatRs(inv.totalAmount)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-[#0056B3] tabular-nums whitespace-nowrap">
                        Rs. {formatRs(invRem)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <select
                          aria-label={`Status for ${inv.invoiceNumber}`}
                          value={getDisplayInvoiceStatus(inv.status)}
                          onChange={(e) =>
                            updateInvoiceStatus(inv.id, e.target.value as InvoiceStatus)
                          }
                          className="px-2 py-1 rounded border border-slate-300 text-xs font-medium bg-white"
                        >
                          <option value="PARTIALLY PAID">PARTIALLY PAID</option>
                          <option value="FULLY PAID">FULLY PAID</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setCurrent(inv);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-2.5 py-1 rounded border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              deleteInvoice(inv.id);
                              onNotify(`Invoice ${inv.invoiceNumber} deleted.`);
                            }}
                            aria-label={`Delete ${inv.invoiceNumber}`}
                            className="p-1.5 rounded border border-red-200 hover:bg-red-50 text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
