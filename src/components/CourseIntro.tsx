import React from 'react';
import { Layout, Search, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

interface CourseIntroProps {
  onOpenEnroll: () => void;
}

export const CourseIntro: React.FC<CourseIntroProps> = ({ onOpenEnroll }) => {
  return (
    <section id="course-intro" className="py-20 bg-white text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span>Comprehensive Curriculum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Everything You Need to Build, Optimize & Sell Squarespace Websites
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            This course is designed to take you beyond basic Squarespace tutorials. You'll learn how to plan, design, optimize, launch, and manage professional websites — while developing the skills needed to offer Squarespace web design and SEO as a freelance service.
          </p>
        </div>

        {/* Three Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* COLUMN 1: DESIGN */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 hover:border-[#1DBF73] hover:shadow-lg transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#1DBF73]/10 text-[#1DBF73] flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <Layout className="w-7 h-7" />
              </div>
              <div className="inline-block px-3 py-1 bg-emerald-100 text-[#1DBF73] rounded-md text-xs font-bold uppercase tracking-wider">
                Pillar 01
              </div>
              <h3 className="text-2xl font-bold text-[#111827]">
                DESIGN
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Build modern, responsive Squarespace websites with high-converting layouts, custom typography, and advanced Custom CSS.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1DBF73] shrink-0" />
                  <span>Fluid Engine Grid & Layouts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1DBF73] shrink-0" />
                  <span>Custom CSS Snippets & Fonts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1DBF73] shrink-0" />
                  <span>Mobile-First Viewport Tuning</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COLUMN 2: SEO */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 hover:border-[#1DBF73] hover:shadow-lg transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <Search className="w-7 h-7" />
              </div>
              <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-bold uppercase tracking-wider">
                Pillar 02
              </div>
              <h3 className="text-2xl font-bold text-[#111827]">
                SEO
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn practical on-page and local SEO strategies to rank client websites on Google and drive organic search traffic.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Keyword Research & On-Page SEO</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Google Business Profile & Local Maps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Core Web Vitals & Speed Optimization</span>
                </li>
              </ul>
            </div>
          </div>

          {/* COLUMN 3: FREELANCING */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 hover:border-[#1DBF73] hover:shadow-lg transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7" />
              </div>
              <div className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-bold uppercase tracking-wider">
                Pillar 03
              </div>
              <h3 className="text-2xl font-bold text-[#111827]">
                FREELANCING
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn how to turn your skills into client services: packaging, pricing, client communication, proposals, and retainers.
              </p>

              <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Pricing & Proposal Templates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Fiverr & Upwork Gig Setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Monthly SEO Retainer Offerings</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Action Callout */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenEnroll}
            className="inline-flex items-center gap-3 bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-8 py-4 rounded-xl shadow-lg glow-green hover:shadow-xl transition-all duration-200 text-base"
          >
            <span>Start Learning These 3 Pillars Today</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
