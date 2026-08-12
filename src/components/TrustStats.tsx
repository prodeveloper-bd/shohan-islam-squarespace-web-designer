import React from 'react';
import { TRUST_STATS } from '../data/courseData';
import { CheckCircle2, Award, Zap, TrendingUp, Compass } from 'lucide-react';

export const TrustStats: React.FC = () => {
  const icons = [Compass, Award, Zap, TrendingUp];

  return (
    <section className="bg-[#111827] border-t border-b border-slate-800/80 py-10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Short Trust Statement */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-[#1DBF73]" />
            <span>Learn from practical freelance experience — not just theory.</span>
          </div>
        </div>

        {/* 4 Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_STATS.map((stat, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-[#1DBF73]/50 p-6 rounded-2xl transition-all duration-300 group flex flex-col items-center text-center shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1DBF73]/10 text-[#1DBF73] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1 group-hover:text-[#1DBF73] transition-colors">
                  {stat.value}
                </div>
                <div className="text-base font-bold text-slate-200 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {stat.subtext}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
