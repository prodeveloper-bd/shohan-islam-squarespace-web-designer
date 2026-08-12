import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Star, Award, Layers } from 'lucide-react';
import { COURSE_INFO, IMAGES } from '../data/courseData';

interface HeroProps {
  onOpenEnroll: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnroll }) => {
  return (
    <section id="hero" className="relative bg-[#111827] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Background Subtle Mesh Gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1DBF73]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#1E3A8A]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Small badge */}
            <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 border border-[#1DBF73]/30 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-4 h-4 text-[#1DBF73]" />
              <span>Squarespace Web Design + SEO Course</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
              Master Squarespace Web Design & SEO —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DBF73] via-[#34D399] to-[#6EE7B7]">
                Build Skills That Clients Pay For
              </span>
            </h1>

            {/* Subparagraph */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Learn how to design professional Squarespace websites, optimize them for search engines, work with real clients, and turn your skills into a profitable freelance service.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenEnroll}
                className="w-full sm:w-auto bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-8 py-4 rounded-xl shadow-xl glow-green hover:shadow-2xl transition-all duration-200 text-base sm:text-lg flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#curriculum"
                className="w-full sm:w-auto bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold px-7 py-4 rounded-xl transition-all duration-200 text-base flex items-center justify-center gap-2 hover:border-slate-500"
              >
                <span>View Course Curriculum</span>
              </a>
            </div>

            {/* Trust Microcopy */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-slate-400 border-t border-slate-800/80 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-1 text-[#1DBF73]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Practical lessons</span>
              </div>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-1 text-[#1DBF73]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Real-world workflows</span>
              </div>
              <span className="text-slate-600">•</span>
              <div className="flex items-center gap-1 text-[#1DBF73]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Beginner-friendly</span>
              </div>
            </div>

            {/* Instructor Social Proof Badge */}
            <div className="inline-flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl">
              <div className="flex -space-x-2.5 overflow-hidden items-center">
                <span className="inline-block w-8 h-8 rounded-full ring-2 ring-slate-900 overflow-hidden bg-slate-800 shrink-0">
                  <img
                    src={IMAGES.studentAvatar1}
                    alt="Student avatar 1"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span className="inline-block w-8 h-8 rounded-full ring-2 ring-slate-900 overflow-hidden bg-slate-800 shrink-0">
                  <img
                    src={IMAGES.studentAvatar2}
                    alt="Student avatar 2"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span className="inline-block w-8 h-8 rounded-full ring-2 ring-slate-900 overflow-hidden bg-slate-800 shrink-0">
                  <img
                    src={IMAGES.studentAvatar3}
                    alt="Student avatar 3"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </span>
              </div>
              <div className="text-left text-xs">
                <div className="flex items-center gap-1 font-bold text-amber-400 text-[11px]">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>4.9 / 5.0 Rating</span>
                  <span className="text-slate-400 font-normal ml-1">(500+ Students)</span>
                </div>
                <p className="text-slate-300 font-medium text-[11px] mt-0.5">Taught by {COURSE_INFO.brandName} • 400+ Sites Built</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Instructor / Course Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card Frame */}
              <div className="relative bg-gradient-to-b from-slate-800/90 to-slate-900/95 p-3 rounded-3xl border border-slate-700/70 shadow-2xl overflow-hidden">
                
                {/* Instructor Headshot Container */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-square">
                  <img
                    src={IMAGES.instructorHero}
                    alt={`${COURSE_INFO.brandName} - Freelance Squarespace Web Designer & SEO Expert`}
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Bottom Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-80" />

                  {/* Instructor Badge overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-white text-base leading-tight">{COURSE_INFO.brandName}</h3>
                      <p className="text-xs text-[#1DBF73] font-medium">{COURSE_INFO.professionalTitle}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#1DBF73]/20 flex items-center justify-center text-[#1DBF73]">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Floating Skill Badges */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-slate-200">
                  <div className="bg-slate-800/80 border border-slate-700/60 py-2.5 px-2 rounded-xl flex items-center justify-center gap-1.5 text-emerald-400">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Squarespace</span>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700/60 py-2.5 px-2 rounded-xl flex items-center justify-center gap-1.5 text-blue-400">
                    <Star className="w-3.5 h-3.5" />
                    <span>SEO Mastery</span>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700/60 py-2.5 px-2 rounded-xl flex items-center justify-center gap-1.5 text-amber-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Freelancing</span>
                  </div>
                </div>
              </div>

              {/* Floating UI Card Top Right */}
              <div className="absolute -top-6 -right-4 sm:-right-6 bg-slate-900/95 backdrop-blur-md border border-slate-700 p-3 rounded-2xl shadow-xl hidden sm:flex items-center gap-3 animate-bounce-subtle">
                <div className="w-10 h-10 rounded-xl bg-[#1DBF73]/20 text-[#1DBF73] flex items-center justify-center font-bold">
                  7.1
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Fluid Engine 7.1</div>
                  <div className="text-[10px] text-slate-400">Modern Drag & Drop</div>
                </div>
              </div>

              {/* Floating UI Card Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-slate-900/95 backdrop-blur-md border border-slate-700 p-3 rounded-2xl shadow-xl hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  SEO
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Google Rank Ready</div>
                  <div className="text-[10px] text-slate-400">On-Page & Local SEO</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
