import React from 'react';
import { Check, ShieldCheck, Sparkles } from 'lucide-react';

export const CourseFeatures: React.FC = () => {
  const features = [
    "Step-by-step HD video lessons",
    "Real-world practical client projects",
    "Comprehensive Squarespace design training",
    "Complete On-Page & Technical SEO training",
    "Mobile-first responsive design principles",
    "Custom CSS & code injection snippets",
    "Local SEO & Google Business Profile setup",
    "End-to-end client onboarding & handover workflow",
    "Freelancing, pricing & proposal guidance",
    "Portfolio creation & gig setup guidelines",
    "Lifetime access to all video lessons",
    "Free future course content updates",
    "Dedicated student Q&A community support",
    "Verifiable Course Certificate of Completion",
  ];

  return (
    <section className="py-20 bg-[#F8FAFC] text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#1DBF73]" />
            <span>Complete Package</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Everything Included With Your Course Enrollment
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Get instant, unrestricted lifetime access to all learning materials, templates, checklists, and student support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3.5 shadow-sm hover:border-[#1DBF73] transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#1DBF73] flex items-center justify-center shrink-0 border border-emerald-100 font-bold">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                {item}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
