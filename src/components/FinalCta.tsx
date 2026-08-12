import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface FinalCtaProps {
  onOpenEnroll: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenEnroll }) => {
  return (
    <section className="py-20 bg-[#111827] text-white relative overflow-hidden border-t border-slate-800">
      {/* Background Subtle Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1DBF73]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 bg-[#1DBF73]/20 border border-[#1DBF73]/40 text-[#1DBF73] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-[#1DBF73]" />
          <span>Transform Your Career Today</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Ready to Turn Squarespace Into a Professional Skill?
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Learn how to design professional websites, optimize them for search engines, and build a freelance service around your skills.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenEnroll}
            className="w-full sm:w-auto bg-[#1DBF73] hover:bg-[#19a764] text-white font-extrabold px-9 py-4 rounded-xl shadow-xl glow-green hover:shadow-2xl transition-all text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>Enroll Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href="#curriculum"
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-8 py-4 rounded-xl transition-all text-base flex items-center justify-center gap-2"
          >
            <span>View Curriculum</span>
          </a>
        </div>

        {/* Small Trust Text */}
        <div className="pt-4 flex items-center justify-center gap-3 text-xs sm:text-sm font-medium text-slate-400">
          <div className="flex items-center gap-1.5 text-[#1DBF73]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Learn practical skills.</span>
          </div>
          <span className="text-slate-600">•</span>
          <div className="flex items-center gap-1.5 text-[#1DBF73]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Build real projects.</span>
          </div>
          <span className="text-slate-600">•</span>
          <div className="flex items-center gap-1.5 text-[#1DBF73]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Create opportunities.</span>
          </div>
        </div>

      </div>
    </section>
  );
};
