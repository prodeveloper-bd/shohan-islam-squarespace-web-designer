import React from 'react';
import { COURSE_INFO, IMAGES } from '../data/courseData';
import { CheckCircle2, Award, Users, Search, Briefcase, ArrowRight } from 'lucide-react';

interface WhyThisCourseProps {
  onOpenEnroll: () => void;
}

export const WhyThisCourse: React.FC<WhyThisCourseProps> = ({ onOpenEnroll }) => {
  const benefits = [
    {
      title: 'Practical Knowledge',
      desc: 'Learn battle-tested techniques and Custom CSS used in real live client projects daily.',
      icon: Award,
    },
    {
      title: 'Client-Focused Skills',
      desc: 'Understand what clients actually expect, how to manage scope, and deliver top-tier UX.',
      icon: Users,
    },
    {
      title: 'SEO Included',
      desc: 'Learn how website design and search engine optimization work together for long-term results.',
      icon: Search,
    },
    {
      title: 'Freelancing Guidance',
      desc: 'Learn how to package, price, pitch, and sell your skills as a premium service.',
      icon: Briefcase,
    },
  ];

  return (
    <section id="about-instructor" className="py-20 bg-white text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span>Instructor Bio & Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            Why Learn From a Freelance Practitioner?
          </h2>
        </div>

        {/* Two Column Layout: Instructor Bio + 4 Benefit Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Instructor Image & Quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-[#111827] p-3 rounded-3xl shadow-2xl border border-slate-800">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <img
                  src={IMAGES.instructorAbout}
                  alt={`${COURSE_INFO.brandName} - Squarespace Web Designer & SEO Expert`}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xl font-bold">{COURSE_INFO.brandName}</div>
                  <div className="text-xs text-[#1DBF73] font-semibold">{COURSE_INFO.professionalTitle}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 p-6 rounded-2xl space-y-3">
              <p className="text-sm text-slate-700 italic leading-relaxed">
                "I'm Md. Shohan Islam, a freelance Squarespace Web Designer and SEO Expert. My focus is not simply teaching software features. I want to show you how Squarespace websites are actually planned, designed, optimized, delivered, and used as a professional service."
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-[#1DBF73]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Active Practitioner • 400+ Websites Delivered</span>
              </div>
            </div>
          </div>

          {/* RIGHT: 4 Benefit Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={idx}
                    className="bg-[#F8FAFC] border border-slate-200 p-6 rounded-2xl hover:border-[#1DBF73] hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#1DBF73]/10 text-[#1DBF73] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#1DBF73] transition-colors">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA button */}
            <div className="pt-4">
              <button
                onClick={onOpenEnroll}
                className="w-full sm:w-auto bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-8 py-4 rounded-xl shadow-lg glow-green transition-all duration-200 text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Learn With Me</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
