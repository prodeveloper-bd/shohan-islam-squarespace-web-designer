import React, { useState } from 'react';
import { COURSE_MODULES } from '../data/courseData';
import { BookOpen, Check, Layers, Clock, Sparkles } from 'lucide-react';

export const WhatYouWillLearn: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Fundamentals', 'Design', 'SEO', 'Freelancing'];

  const filteredModules = selectedCategory === 'All'
    ? COURSE_MODULES
    : COURSE_MODULES.filter((m) => m.category === selectedCategory);

  return (
    <section className="py-20 bg-[#F8FAFC] text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-[#1DBF73]" />
            <span>10 Actionable Modules</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            What You'll Learn Inside the Course
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A complete 10-module step-by-step framework covering every angle of website design, search engine optimization, client management, and freelancing.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111827] text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => (
            <div
              key={module.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#1DBF73] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Module Number & Category Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-3 py-1 bg-emerald-50 text-[#1DBF73] rounded-lg border border-emerald-100">
                    Module {module.number}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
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
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#1DBF73] transition-colors leading-snug">
                    {module.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1">
                    {module.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {module.description}
                </p>

                {/* Topics Preview List */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {module.topics.slice(0, 4).map((topic, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-[#1DBF73] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{topic}</span>
                    </div>
                  ))}
                  {module.topics.length > 4 && (
                    <p className="text-[11px] font-bold text-slate-400 pt-1">
                      + {module.topics.length - 4} more topics included
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Footer Accent */}
              <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500 group-hover:text-[#1DBF73]">
                <span>Full Practical Module</span>
                <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
