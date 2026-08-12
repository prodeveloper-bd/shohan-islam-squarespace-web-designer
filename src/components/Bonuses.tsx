import React from 'react';
import { BONUS_ITEMS } from '../data/courseData';
import { Gift, CheckSquare, Search, Rocket, FileText, BarChart2, CheckCircle, ArrowRight } from 'lucide-react';

interface BonusesProps {
  onOpenEnroll: () => void;
}

export const Bonuses: React.FC<BonusesProps> = ({ onOpenEnroll }) => {
  const iconMap: Record<string, React.FC<{ className?: string }>> = {
    CheckSquare,
    Search,
    Rocket,
    FileText,
    BarChart2,
  };

  return (
    <section className="py-20 bg-[#111827] text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/20 text-[#1DBF73] border border-[#1DBF73]/40 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Gift className="w-4 h-4 text-[#1DBF73]" />
            <span>Exclusive Bonus Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Included Free With Your Enrollment
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Accelerate your freelance web design workflow with $315+ worth of practical checklists, proposal templates, and diagnostic sheets.
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BONUS_ITEMS.map((bonus) => {
            const IconComp = iconMap[bonus.iconName] || Gift;
            return (
              <div
                key={bonus.id}
                className="bg-slate-900 border border-slate-800 hover:border-[#1DBF73]/60 rounded-3xl p-6 shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black px-3 py-1 bg-[#1DBF73]/20 text-[#1DBF73] rounded-lg border border-[#1DBF73]/30">
                      {bonus.number}
                    </span>
                    <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                      {bonus.value}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-slate-800 text-[#1DBF73] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#1DBF73] transition-colors">
                    {bonus.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {bonus.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-[#1DBF73] font-bold">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" />
                    <span>Instant Download Included</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Callout */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenEnroll}
            className="inline-flex items-center gap-3 bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-8 py-4 rounded-xl shadow-lg glow-green transition-all text-base cursor-pointer"
          >
            <span>Enroll Now & Claim All 5 Bonuses</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
