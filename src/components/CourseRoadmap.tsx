import React from 'react';
import { ROADMAP_STEPS } from '../data/courseData';
import { Compass, ArrowDown, CheckCircle2 } from 'lucide-react';

export const CourseRoadmap: React.FC = () => {
  return (
    <section className="py-20 bg-[#111827] text-white relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#1DBF73]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#1DBF73]/30">
            <Compass className="w-4 h-4 text-[#1DBF73]" />
            <span>Clear Strategic Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Your Journey From Beginner to Freelance Squarespace Designer
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Follow this clear step-by-step roadmap to transform from an absolute beginner into a confident, client-earning web design specialist.
          </p>
        </div>

        {/* Roadmap Connected Timeline Cards */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line on larger screens */}
          <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-1 bg-slate-800 -translate-x-1/2 z-0" />

          <div className="space-y-8 relative z-10">
            {ROADMAP_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.step}
                  className={`flex flex-col md:flex-row items-center gap-6 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Card Body */}
                  <div className="w-full md:w-1/2">
                    <div className="bg-slate-900/90 border border-slate-800 hover:border-[#1DBF73]/60 p-6 rounded-2xl shadow-xl transition-all duration-300 group hover:-translate-y-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-black px-3 py-1 bg-[#1DBF73]/20 text-[#1DBF73] rounded-md border border-[#1DBF73]/30">
                          {step.step}
                        </span>
                        <CheckCircle2 className="w-5 h-5 text-[#1DBF73] opacity-80" />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#1DBF73] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Milestone Node */}
                  <div className="w-12 h-12 rounded-2xl bg-[#1DBF73] text-white font-black text-sm flex items-center justify-center shadow-lg border-4 ring-4 ring-[#111827] ring-offset-0 shrink-0 z-10">
                    0{idx + 1}
                  </div>

                  {/* Spacer for 2-column balance */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
