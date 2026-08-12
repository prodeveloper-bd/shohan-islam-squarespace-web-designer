import React, { useState } from 'react';
import { DollarSign, Calculator, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';

interface IncomeCalculatorProps {
  onOpenEnroll: () => void;
}

export const IncomeCalculator: React.FC<IncomeCalculatorProps> = ({ onOpenEnroll }) => {
  const [projectsPerMonth, setProjectsPerMonth] = useState<number>(3);
  const [pricePerProject, setPricePerProject] = useState<number>(800);
  const [seoRetainers, setSeoRetainers] = useState<number>(2);
  const [retainerPrice, setRetainerPrice] = useState<number>(300);

  const monthlyProjectRevenue = projectsPerMonth * pricePerProject;
  const monthlyRetainerRevenue = seoRetainers * retainerPrice;
  const totalMonthlyIncome = monthlyProjectRevenue + monthlyRetainerRevenue;
  const totalAnnualIncome = totalMonthlyIncome * 12;

  return (
    <section className="py-20 bg-[#111827] text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border border-[#1DBF73]/30">
            <Calculator className="w-4 h-4 text-[#1DBF73]" />
            <span>Interactive ROI Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Calculate Your Freelance Income Potential
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            See how landing just 2 or 3 Squarespace web design clients per month can generate a predictable income stream.
          </p>
        </div>

        {/* Calculator Box Grid */}
        <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* SLIDERS COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Slider 1: Projects Per Month */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-300">Client Websites Built / Month:</span>
                <span className="text-[#1DBF73] font-black">{projectsPerMonth} projects</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={projectsPerMonth}
                onChange={(e) => setProjectsPerMonth(parseInt(e.target.value))}
                className="w-full accent-[#1DBF73] h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                <span>1 project (part-time)</span>
                <span>10 projects (agency rate)</span>
              </div>
            </div>

            {/* Slider 2: Price Per Project */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-300">Average Price Per Website:</span>
                <span className="text-[#1DBF73] font-black">${pricePerProject}</span>
              </div>
              <input
                type="range"
                min="300"
                max="2500"
                step="100"
                value={pricePerProject}
                onChange={(e) => setPricePerProject(parseInt(e.target.value))}
                className="w-full accent-[#1DBF73] h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                <span>$300 (Starter)</span>
                <span>$2,500 (Full-service client)</span>
              </div>
            </div>

            {/* Slider 3: Monthly SEO Retainers */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-slate-300">Active Monthly SEO Retainers:</span>
                <span className="text-blue-400 font-black">{seoRetainers} clients</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={seoRetainers}
                onChange={(e) => setSeoRetainers(parseInt(e.target.value))}
                className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                <span>0 retainers</span>
                <span>10 retainers ($300/mo each)</span>
              </div>
            </div>

          </div>

          {/* RESULTS SUMMARY COLUMN */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-700/80 p-6 sm:p-8 rounded-2xl text-center space-y-6 shadow-xl relative">
            <div className="inline-flex items-center gap-1.5 bg-[#1DBF73]/20 text-[#1DBF73] px-3 py-1 rounded-full text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Projected Earnings</span>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">Estimated Monthly Revenue</span>
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                ${totalMonthlyIncome.toLocaleString()}
                <span className="text-base text-slate-400 font-normal">/mo</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="flex justify-between">
                <span>Website Projects:</span>
                <span className="font-bold text-white">${monthlyProjectRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>SEO Retainers:</span>
                <span className="font-bold text-blue-400">${monthlyRetainerRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-[#1DBF73]">
                <span>Annual Potential:</span>
                <span>${totalAnnualIncome.toLocaleString()}/yr</span>
              </div>
            </div>

            <div className="bg-emerald-950/60 border border-emerald-800/80 p-3 rounded-xl text-xs text-emerald-300">
              ⚡ <strong>Instant Course ROI:</strong> Land just 1 single client project at ${pricePerProject} to pay back your course fee multiple times over!
            </div>

            <button
              onClick={onOpenEnroll}
              className="w-full bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold py-3.5 rounded-xl shadow-lg glow-green transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              <span>Unlock These Skills Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
