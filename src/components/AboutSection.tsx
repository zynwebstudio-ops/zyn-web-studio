import React from 'react';
import { Code2, Layers, Mail, Smartphone, Zap } from 'lucide-react';
import aboutWorkspaceImg from '../assets/images/agency_about_workspace_1798499083083.jpg';
import { STUDIO_STATS } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { Reveal } from './Reveal';

const CAPABILITIES = [
  { icon: Layers, label: 'Clean Page Layouts' },
  { icon: Code2, label: 'Modern Web Builds' },
  { icon: Smartphone, label: 'Mobile-Friendly Design' },
  { icon: Zap, label: 'Fast Loading Speed' },
];

export const AboutSection: React.FC = () => {
  const { settings } = useStudioStore();

  return (
    <section id="about" className="relative bg-black border-b border-white/10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Simple, Honest Studio Intro */}
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
                About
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
                Zyn Web Studio
              </p>
              <p>
                We make simple, clean, and mobile-friendly websites for shops, businesses, schools,
                and online stores. Clear pricing, straightforward work, and direct WhatsApp
                communication from start to finish. Based in Jhelum, we work with clients in
                Gujrat, Rawalpindi, Islamabad, Lahore, and across Pakistan.
              </p>
            </div>

            {/* Capabilities */}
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
          </Reveal>

          {/* Right: Clean Dark Workspace Photo with Separate Caption Bar */}
          <Reveal direction="right" delay={120} className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0A0A0A]">
              <div className="relative">
                <img
                  src={aboutWorkspaceImg}
                  alt="Zyn Web Studio desk setup with dark monitor and keyboard"
                  className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover object-center block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15"
                />
              </div>
              <div className="px-5 py-4 bg-[#0A0A0A] border-t border-white/10 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="font-display font-bold text-sm text-white uppercase tracking-wider">
                    Zyn Web Studio
                  </div>
                  <div className="text-xs text-neutral-400">Jhelum, Pakistan</div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2D7DFF] shrink-0" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Clean 4-Column Highlights Strip */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 80} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-neutral-400">{stat.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
