import React from 'react';
import { PROBLEM_CARDS } from '../data/courseData';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8FAFC] text-[#111827] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>The Beginner Dilemma</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Want to Learn Squarespace — But Don't Know Where to Start?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Most aspiring web designers waste months jumping between random video tutorials without ever building client-ready websites or landing paid freelance projects.
          </p>
        </div>

        {/* 4 Problem vs Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROBLEM_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Problem Header */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center justify-center font-bold text-lg shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#1DBF73] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {card.problem}
                    </p>
                  </div>
                </div>

                {/* Solution Pill */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-3.5 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1DBF73] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-[#1DBF73] uppercase tracking-wider block">
                        The Solution inside this course
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                        {card.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ending Callout */}
        <div className="mt-14 max-w-4xl mx-auto bg-[#111827] text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl text-center space-y-3">
          <p className="text-lg sm:text-xl font-bold text-[#1DBF73]">
            "This course gives you a structured path from learning Squarespace to building client-ready websites."
          </p>
          <p className="text-sm text-slate-400">
            No fluff, no outdated tutorials — just practical steps from a full-time Squarespace web design & SEO practitioner.
          </p>
        </div>

      </div>
    </section>
  );
};
