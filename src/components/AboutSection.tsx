import React from 'react';
import { Code2, Layers, Mail, Smartphone, Zap } from 'lucide-react';
import aboutWorkspaceImg from '../assets/images/agency_about_workspace_1798499083083.jpg';
import { STUDIO_STATS } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';

const CAPABILITIES = [
  { icon: Layers, label: 'Custom UI/UX & Brand Layouts' },
  { icon: Code2, label: 'Modern Clean Web Development' },
  { icon: Smartphone, label: '100% Mobile-Friendly Design' },
  { icon: Zap, label: 'Fast Speed & SEO Ready' },
];

export const AboutSection: React.FC = () => {
  const { settings } = useStudioStore();

  return (
    <section id="about" className="relative bg-black border-b border-white/10 overflow-hidden">
      {/* Upper Split Layout inspired by Jason Martin About Panel (Agency Workspace, no personal photo) */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Agency Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
                About Us
              </p>
              <h2 className="font-display font-extrabold text-white tracking-tight uppercase text-[clamp(2rem,3.6vw,3rem)] leading-none">
                ABOUT
              </h2>
              <div className="w-16 h-[2px] bg-[#2D7DFF]" />
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-[#2D7DFF] transition-colors pt-1 break-all"
              >
                <Mail className="w-4 h-4 text-[#2D7DFF] shrink-0" />
                <span>{settings.email}</span>
              </a>
            </div>

            <div className="space-y-4 text-neutral-300 text-base leading-relaxed max-w-xl">
              <p className="text-white font-display font-semibold text-lg sm:text-xl leading-snug">
                We are Zyn Web Studio - A team of designers &amp; developers.
              </p>
              <p>
                We build fast, clean, and reliable websites for shops, businesses, schools,
                creators, and online stores. From simple landing pages to complete e-commerce
                systems, our team focuses on sharp design, mobile responsiveness, and easy
                WhatsApp communication that turns visitors into real customers.
              </p>
            </div>

            {/* Agency Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0A0A0A] border border-white/10"
                  >
                    <Icon className="w-4 h-4 text-[#2D7DFF] shrink-0" />
                    <span className="text-sm text-neutral-200">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Dark Moody Agency Desk Visual (No Person / Face) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0A0A0A]">
              <img
                src={aboutWorkspaceImg}
                alt="Zyn Web Studio team desk setup with dark monitor and keyboard"
                className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                <div>
                  <div className="font-display font-bold text-sm text-white uppercase tracking-wider">
                    Design &amp; Development Team
                  </div>
                  <div className="text-xs text-neutral-400">Jhelum, Pakistan · Worldwide Clients</div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D7DFF] shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Studio Highlights Strip */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-neutral-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
