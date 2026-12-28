import React, { useEffect, useState } from 'react';
import { Mail, Clock, CheckCircle2, Send } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

interface ContactSectionProps {
  selectedPackage: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  packageName: string;
  message: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedPackage }) => {
  const { packages, settings, addInquiry, buildWhatsAppLink } = useStudioStore();
  const { openOrderTerms } = useTermsGate();
  const defaultPackage = packages[1]
    ? `${packages[1].name} - ${packages[1].price}`
    : 'Business Website - Rs. 15,000';
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    packageName: selectedPackage || defaultPackage,
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, packageName: selectedPackage }));
      setSubmitted(false);
    }
  }, [selectedPackage]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const buildInquiryText = () =>
    `Assalam-o-Alaikum ZYN WEB STUDIO!\n` +
    `Name: ${form.name.trim()}\n` +
    `WhatsApp: ${form.phone.trim()}\n` +
    (form.email.trim() ? `Email: ${form.email.trim()}\n` : '') +
    `Package: ${form.packageName}\n` +
    `Project Details: ${form.message.trim()}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please tell us briefly about the website you need.');
      return;
    }

    setError('');
    addInquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      packageName: form.packageName,
      message: form.message.trim(),
    });
    setSubmitted(true);
  };

  const mailtoUrl = `mailto:${settings.email}?subject=${encodeURIComponent(
    `Website Inquiry: ${form.packageName} - ${form.name || 'New Client'}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Studio Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2
                className="font-display font-bold text-slate-900 tracking-tight"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Start Your Website Project Today
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Send your requirements using the form or message us directly on WhatsApp. We reply
                quickly with timelines and sample layouts.
              </p>
            </div>

            <div className="space-y-5 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() =>
                  openOrderTerms(
                    buildWhatsAppLink(
                      'Assalam-o-Alaikum ZYN WEB STUDIO! I want to discuss a new website project.'
                    ),
                    'New Website Inquiry'
                  )
                }
                className="flex items-start gap-4 group text-left cursor-pointer"
              >
                <span className="w-11 h-11 rounded-xl bg-[#22C55E]/10 text-[#16A34A] flex items-center justify-center shrink-0">
                  <WhatsAppSolidIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-slate-500">WhatsApp (Fastest Reply)</div>
                  <div className="font-display font-bold text-base text-slate-900 group-hover:text-[#16A34A] transition-colors tabular-nums">
                    {settings.phoneDisplay}
                  </div>
                </div>
              </button>

              <a href={`mailto:${settings.email}`} className="flex items-start gap-4 group">
                <span className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-500">Email</div>
                  <div className="font-display font-bold text-base text-slate-900 group-hover:text-[#0080F6] transition-colors break-all">
                    {settings.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-slate-500">Delivery Turnaround</div>
                  <div className="font-display font-bold text-base text-slate-900">
                    1–7 Working Days
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Lead Capture Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="w-12 h-12 rounded-full bg-[#22C55E]/15 text-[#16A34A] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-2xl text-slate-900">
                    Inquiry Ready to Send
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{form.name}</span>.
                    Your details for{' '}
                    <span className="font-semibold text-slate-900">{form.packageName}</span> are
                    prepared. Send them directly on WhatsApp or Email below for the fastest response.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(
                        buildWhatsAppLink(buildInquiryText()),
                        form.packageName
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <a
                    href={mailtoUrl}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      packageName: defaultPackage,
                      message: '',
                    });
                  }}
                  className="text-sm font-medium text-[#0080F6] hover:underline cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-sm font-medium text-slate-800">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Ali Raza"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
                      WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 03001234567"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm tabular-nums focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="packageName"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Select Package
                    </label>
                    <select
                      id="packageName"
                      name="packageName"
                      value={form.packageName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    >
                      {packages.map((pkg) => {
                        const label = `${pkg.name} - ${pkg.price}`;
                        return (
                          <option key={pkg.id} value={label}>
                            {label}
                          </option>
                        );
                      })}
                      <option value="Custom Website Package">Custom Website Package</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800">
                    Tell Us About Your Business <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your business type, pages needed, or any website style you like..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm resize-y focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0080F6] hover:bg-[#006AD1] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Submit Project Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
