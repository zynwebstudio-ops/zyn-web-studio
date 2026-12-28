import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import {
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';
import { BrowserMockup } from './BrowserMockup';
import { useStudioStore } from '../context/StudioStoreContext';
import { useTermsGate } from '../context/TermsContext';
import { WhatsAppSolidIcon } from './Icons';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Business',
  'Online Store',
  'School',
  'Premium',
  'Basic',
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
    <section id="portfolio" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <h2
              className="font-display font-bold text-slate-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Selected Website Designs
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Browse website designs built for stores, schools, companies, clinics, and local
              brands. Click any design to view details.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-end"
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
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Portfolio Designs Grid — Zero URLs or external link icons */}
        {visibleProjects.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
            No designs found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <BrowserMockup
                  variant={project.variant}
                  imageUrl={project.imageUrl}
                  title={project.title}
                />

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.deliveryDays}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#0080F6] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-500 tabular-nums">
                    {project.packageRef}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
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
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.packageRef}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Built in {selectedProject.deliveryDays}</span>
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="font-display font-bold text-2xl text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {selectedProject.summary}
              </p>

              {selectedProject.highlights.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-slate-900">Key Features Included</h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0080F6] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.outcome && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
                  <span className="font-semibold text-slate-900">Design Highlight: </span>
                  {selectedProject.outcome}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const project = selectedProject;
                    setSelectedProject(null);
                    openOrderTerms(
                      buildWhatsAppLink(
                        `Assalam-o-Alaikum ZYN WEB STUDIO! I liked the "${project.title}" design (${project.packageRef}). Can you build a similar website for me?`
                      ),
                      `${project.title} (${project.packageRef})`
                    );
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <WhatsAppSolidIcon className="w-4 h-4 shrink-0" />
                  <span>Order Similar Website on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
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
