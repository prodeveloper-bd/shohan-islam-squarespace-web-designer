import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/courseData';
import { ProjectItem } from '../types';
import { ExternalLink, Check, Eye, X, Layers, Globe } from 'lucide-react';

export const PortfolioShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="portfolio" className="py-20 bg-[#F8FAFC] text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Globe className="w-4 h-4 text-[#1DBF73]" />
            <span>Real-World Design Examples</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            See What Professional Squarespace Work Looks Like
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Examine the design aesthetics, page structures, responsive layouts, and SEO features you will learn to build step-by-step in the course.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1DBF73] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Image Thumbnail Container */}
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-xs font-bold text-white bg-[#1DBF73] px-3 py-1 rounded-full flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    Preview Design Case Study
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="inline-block px-2.5 py-1 bg-emerald-50 text-[#1DBF73] border border-emerald-100 rounded-lg text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#1DBF73] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Services Provided */}
                  <div className="pt-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Services Provided:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.services.map((service, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* View Project Button */}
                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full bg-slate-900 hover:bg-[#1DBF73] text-white text-xs font-bold py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal Popup */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#1DBF73] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl font-bold text-[#111827]">{selectedProject.title}</h3>
              <p className="text-sm text-slate-600">{selectedProject.description}</p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-auto max-h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#111827] uppercase tracking-wider">Key Project Highlights:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.highlights.map((h, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80">
                    <Check className="w-4 h-4 text-[#1DBF73]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Industry: {selectedProject.clientType}</span>
              <button
                onClick={() => setSelectedProject(null)}
                className="bg-[#1DBF73] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#19a764] cursor-pointer"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
