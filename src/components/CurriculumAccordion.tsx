import React, { useState } from 'react';
import { COURSE_MODULES } from '../data/courseData';
import { ChevronDown, ChevronUp, Search, Layers, Clock, CheckCircle2, Sparkles } from 'lucide-react';

export const CurriculumAccordion: React.FC = () => {
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>('mod-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleModule = (id: string) => {
    setExpandedModuleId(expandedModuleId === id ? null : id);
  };

  const filteredModules = COURSE_MODULES.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section id="curriculum" className="py-20 bg-white text-[#111827] relative border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#1DBF73]" />
            <span>Interactive Syllabus</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Explore the Course Curriculum
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Click any module below to inspect lesson topics, step-by-step design projects, and SEO workflows.
          </p>
        </div>

        {/* Search Bar & Expand Controls */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search lessons (e.g. CSS, Fluid Engine, Local SEO)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#1DBF73]"
            />
          </div>

          <div className="flex gap-2 text-xs font-bold text-slate-600">
            <button
              onClick={() => setExpandedModuleId('mod-1')}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Expand First
            </button>
            <button
              onClick={() => setExpandedModuleId(null)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Modules Accordion List */}
        <div className="space-y-4">
          {filteredModules.length === 0 ? (
            <div className="text-center py-12 text-slate-500 font-medium bg-[#F8FAFC] rounded-2xl border border-slate-200">
              No matching modules found for "{searchQuery}". Try searching another keyword.
            </div>
          ) : (
            filteredModules.map((module) => {
              const isExpanded = expandedModuleId === module.id;
              return (
                <div
                  key={module.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-100/80 transition-colors cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#1DBF73] font-black text-xs sm:text-sm flex items-center justify-center shrink-0">
                        {module.number}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base sm:text-lg font-bold text-[#111827]">
                            {module.title}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-[#1DBF73] rounded-md">
                            {module.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                          {module.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5" />
                          {module.lessonsCount} lessons
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {module.durationHours}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </button>

                  {/* Accordion Content Body */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-200/80 bg-white space-y-4 animate-in fade-in duration-150">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {module.description}
                      </p>

                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                          Lesson Topics Included ({module.topics.length}):
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {module.topics.map((topic, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-xs text-slate-800 bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-200/60"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#1DBF73] shrink-0 mt-0.5" />
                              <span className="font-medium">{topic}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
