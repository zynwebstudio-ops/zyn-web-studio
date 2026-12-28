import React, { useState } from 'react';
import { Check, Eye, X } from 'lucide-react';
import { PortfolioCategory, PortfolioProject } from '../data/studioData';
import { BrowserMockup } from './BrowserMockup';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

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
    <section id="portfolio" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Simple, clean section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0077E6] uppercase">
              Portfolio
            </p>
            <h2 className="font-display font-bold text-slate-900 tracking-tight text-[clamp(1.75rem,3vw,2.4rem)] text-balance">
              Website Designs
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Simple design showcase — kisi bhi design par click karke full preview dekhein.
            </p>
          </div>

          {/* Minimal category tabs */}
          <div
            role="tablist"
            aria-label="Filter designs by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-end"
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
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean visual-first design grid — one glance, click to open */}
        {visibleProjects.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
            Is category mein abhi koi design nahi hai.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077E6]"
              >
                <div className="relative">
                  <BrowserMockup
                    variant={project.variant}
                    imageUrl={project.imageUrl}
                    title={project.title}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 text-white text-xs font-semibold px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Eye className="w-3.5 h-3.5" />
                      View Design
                    </span>
                  </div>
                </div>

                {/* Minimal single-line footer: Title + Category only */}
                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <h3 className="font-display font-semibold text-[15px] text-slate-900 group-hover:text-[#0077E6] transition-colors truncate">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                    {project.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Clean Design Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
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
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/85 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#0077E6]">{selectedProject.category}</p>
                  <h3
                    id="portfolio-modal-title"
                    className="font-display font-bold text-xl sm:text-2xl text-slate-900"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                {selectedProject.packageRef && (
                  <span className="text-xs font-medium text-slate-500 sm:text-right shrink-0">
                    {selectedProject.packageRef}
                  </span>
                )}
              </div>

              {selectedProject.summary && (
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {selectedProject.summary}
                </p>
              )}

              {selectedProject.highlights.length > 0 && (
                <div className="space-y-2.5 pt-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Included Sections
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0077E6] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 border-t border-slate-100">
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
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                  <span>Order Similar Design on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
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
