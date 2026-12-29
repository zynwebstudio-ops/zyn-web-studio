import React, { useState } from 'react';
import { Check, Eye, X } from 'lucide-react';
import { PortfolioCategory, PortfolioProject } from '../data/studioData';
import { BrowserMockup } from './BrowserMockup';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';
import { Reveal } from './Reveal';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Basic',
  'Business',
  'Premium',
  'School',
  'Online Store',
];

export const Portfolio: React.FC = () => {
  const { projects, buildWhatsAppLink } = useStudioStore();
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const { openOrderTerms } = useTermsGate();

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-black text-white border-b border-white/10 scroll-mt-16"
    >
      <div id="portfolio" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple, clean section header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
              Portfolio
            </p>
            <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
              Featured Projects
            </h2>
            <div className="w-16 h-[2px] bg-[#2D7DFF]" />
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
              Simple design showcase — kisi bhi design par click karke full preview dekhein.
            </p>
          </div>

          {/* Minimal dark category tabs */}
          <div
            role="tablist"
            aria-label="Filter designs by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0A0A0A] border border-white/10 rounded-full self-start md:self-end"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2D7DFF] text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Clean visual-first design grid — one glance, click to open */}
        {visibleProjects.length === 0 ? (
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-10 text-center text-sm text-neutral-400">
            Is category mein abhi koi design nahi hai.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 85} className="flex">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group w-full text-left bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2D7DFF]/65 hover:shadow-xl hover:shadow-[#2D7DFF]/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D7DFF]"
              >
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <BrowserMockup
                      variant={project.variant}
                      imageUrl={project.imageUrl}
                      title={project.title}
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2D7DFF] text-white text-xs font-semibold px-4 py-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      View Design
                    </span>
                  </div>
                </div>

                {/* Minimal single-line footer: Title + Category only */}
                <div className="px-4 py-3.5 flex items-center justify-between gap-3 border-t border-white/10">
                  <h3 className="font-display font-semibold text-[15px] text-white group-hover:text-[#2D7DFF] transition-colors truncate">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-neutral-400 whitespace-nowrap shrink-0">
                    {project.category}
                  </span>
                </div>
              </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Dark Design Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-[fadeIn_180ms_ease-out]"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#0A0A0A] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/15 max-h-[92vh] overflow-y-auto animate-[slideUp_260ms_cubic-bezier(0.16,1,0.3,1)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <BrowserMockup
                variant={selectedProject.variant}
                imageUrl={selectedProject.imageUrl}
                title={selectedProject.title}
                expanded
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/85 hover:bg-[#2D7DFF] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#2D7DFF] uppercase tracking-wider">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="portfolio-modal-title"
                    className="font-display font-bold text-xl sm:text-2xl text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                {selectedProject.packageRef && (
                  <span className="text-xs font-medium text-neutral-400 sm:text-right shrink-0">
                    {selectedProject.packageRef}
                  </span>
                )}
              </div>

              {selectedProject.summary && (
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  {selectedProject.summary}
                </p>
              )}

              {selectedProject.highlights.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Included Sections
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-200">
                        <Check className="w-4 h-4 text-[#2D7DFF] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const project = selectedProject;
                    setSelectedProject(null);
                    openOrderTerms(
                      buildWhatsAppLink(
                        `Assalam-o-Alaikum ZYN WEB STUDIO! Mujhe "${project.title}" jaisa website design chahiye. Please details share karein.`
                      ),
                      project.title
                    );
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                  <span>Order Similar Design on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 rounded-full border border-white/20 text-neutral-300 hover:bg-white/10 hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
