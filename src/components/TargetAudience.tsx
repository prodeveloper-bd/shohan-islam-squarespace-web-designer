import React from 'react';
import { Check, X, Target } from 'lucide-react';

export const TargetAudience: React.FC = () => {
  const forYouPoints = [
    "You're a complete beginner eager to start web design",
    "You want to become a professional web designer",
    "You want to learn Squarespace 7.1 and Fluid Engine layout editing",
    "You want to add Squarespace & SEO services to your agency offerings",
    "You want to learn practical, Google-ready SEO optimization",
    "You want to start freelancing on Fiverr, Upwork, or direct client outreach",
    "You want to build high-converting professional client websites",
  ];

  const notForYouPoints = [
    "You are looking for 'get rich quick' shortcuts or magical solutions",
    "You don't want to dedicate time to practical exercises and practice",
    "You expect instant client income without putting in effort to learn the skill",
    "You want a purely academic or theoretical course with no real project files",
  ];

  return (
    <section className="py-20 bg-white text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Target className="w-4 h-4 text-[#1DBF73]" />
            <span>Honest Student Alignment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Is This Course Right For You?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We want every student who joins to succeed. Here is a clear breakdown to help you decide if this course aligns with your career goals.
          </p>
        </div>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* LEFT: THIS COURSE IS FOR YOU IF... */}
          <div className="bg-emerald-50/60 border-2 border-emerald-200 rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1DBF73] text-white flex items-center justify-center font-bold">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#111827]">
                This Course Is For You If...
              </h3>
            </div>

            <ul className="space-y-4">
              {forYouPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-800 font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#1DBF73]/20 text-[#1DBF73] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: THIS COURSE MAY NOT BE FOR YOU IF... */}
          <div className="bg-red-50/60 border-2 border-red-200 rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold">
                <X className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#111827]">
                This Course May Not Be For You If...
              </h3>
            </div>

            <ul className="space-y-4">
              {notForYouPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-800 font-medium">
                  <div className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Ending Quote */}
        <div className="mt-14 max-w-3xl mx-auto text-center bg-[#F8FAFC] border border-slate-200 p-6 rounded-2xl">
          <p className="text-base sm:text-lg font-bold text-[#111827]">
            "Skill comes from practice. This course gives you the roadmap, tools, and practical knowledge to build that skill."
          </p>
        </div>

      </div>
    </section>
  );
};
