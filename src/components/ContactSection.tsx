import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';
import { Reveal } from './Reveal';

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
    : 'STANDARD PLAN - Rs. 15,000';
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
    <section id="contact" className="py-16 sm:py-24 bg-black text-white scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Studio Contact Details */}
          <Reveal direction="left" className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
                Contact
              </p>
              <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
                Start Your Website Project Today
              </h2>
              <div className="w-16 h-[2px] bg-[#2D7DFF]" />
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
                Send your requirements using the form or message our team directly on WhatsApp. We
                reply quickly with timelines and sample layouts.
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-white/10">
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
                <span className="w-11 h-11 rounded-xl bg-[#2D7DFF]/15 border border-[#2D7DFF]/30 text-[#2D7DFF] flex items-center justify-center shrink-0 group-hover:bg-[#2D7DFF] group-hover:text-white transition-colors">
                  <WhatsAppSolidIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-neutral-400">
                    WhatsApp (Fastest Reply)
                  </div>
                  <div className="font-display font-bold text-base text-white group-hover:text-[#2D7DFF] transition-colors tabular-nums">
                    {settings.phoneDisplay}
                  </div>
                </div>
              </button>

              <a href={`mailto:${settings.email}`} className="flex items-start gap-4 group">
                <span className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-[#2D7DFF] flex items-center justify-center shrink-0 group-hover:bg-[#2D7DFF] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-neutral-400">Email</div>
                  <div className="font-display font-bold text-base text-white group-hover:text-[#2D7DFF] transition-colors break-all">
                    {settings.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-[#2D7DFF] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-neutral-400">Delivery Turnaround</div>
                  <div className="font-display font-bold text-base text-white">
                    3–15 Days (By Plan)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-[#2D7DFF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-neutral-400">Location &amp; Service Areas</div>
                  <div className="font-display font-bold text-base text-white">
                    Jhelum, Punjab, Pakistan
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Also serving Gujrat, Rawalpindi, Islamabad &amp; Lahore
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Dark Validated Lead Capture Form */}
          <Reveal direction="right" delay={120} className="lg:col-span-7 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="w-12 h-12 rounded-full bg-[#2D7DFF]/15 border border-[#2D7DFF]/30 text-[#2D7DFF] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-2xl text-white">
                    Inquiry Ready to Send
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                    Thank you, <span className="font-semibold text-white">{form.name}</span>. Your
                    details for <span className="font-semibold text-white">{form.packageName}</span>{' '}
                    are prepared. Send them directly on WhatsApp or Email below for the fastest
                    response.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      openOrderTerms(buildWhatsAppLink(buildInquiryText()), form.packageName)
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <a
                    href={mailtoUrl}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/25 hover:border-[#2D7DFF] text-white text-sm font-semibold transition-colors"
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
                  className="text-sm font-medium text-[#2D7DFF] hover:underline cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-200">
                      Full Name <span className="text-[#2D7DFF]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Ali Raza"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-200">
                      WhatsApp Number <span className="text-[#2D7DFF]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 03001234567"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm tabular-nums focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-200">
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="packageName"
                      className="block text-sm font-medium text-neutral-200"
                    >
                      Select Package
                    </label>
                    <select
                      id="packageName"
                      name="packageName"
                      value={form.packageName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    >
                      {packages.map((pkg) => {
                        const label = `${pkg.name} - ${pkg.price}`;
                        return (
                          <option key={pkg.id} value={label} className="bg-black text-white">
                            {label}
                          </option>
                        );
                      })}
                      <option value="Custom Website Package" className="bg-black text-white">
                        Custom Website Package
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-200">
                    Tell Us About Your Business <span className="text-[#2D7DFF]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your business type, pages needed, or any website style you like..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm resize-y focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Submit Project Inquiry</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
