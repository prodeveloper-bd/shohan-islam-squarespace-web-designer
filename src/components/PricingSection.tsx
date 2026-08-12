import React from 'react';
import { COURSE_INFO } from '../data/courseData';
import { Check, ShieldCheck, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

interface PricingSectionProps {
  onOpenEnroll: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenEnroll }) => {
  return (
    <section id="pricing" className="py-20 bg-[#111827] text-white relative overflow-hidden border-t border-slate-800">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#1DBF73]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/20 text-[#1DBF73] border border-[#1DBF73]/40 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#1DBF73]" />
            <span>Transparent Enrollment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Start Building Your Squarespace Career
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Gain immediate lifetime access to the complete 10-module course, downloadable checklists, proposal templates, and direct Q&A support.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-xl mx-auto bg-slate-900 border-2 border-[#1DBF73] rounded-3xl p-8 sm:p-10 shadow-2xl relative">
          
          {/* Top Badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1DBF73] text-white font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{COURSE_INFO.discountBadge}</span>
          </div>

          <div className="text-center space-y-6 pt-2">
            <div>
              <h3 className="text-2xl font-bold text-white">{COURSE_INFO.courseName}</h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Full 10-Module Access + All 5 Bonus Toolkits</p>
            </div>

            {/* Price Display */}
            <div className="flex items-baseline justify-center gap-3">
              <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                {COURSE_INFO.price}
              </span>
              <div className="text-left">
                <span className="text-lg text-slate-500 line-through font-bold block">
                  {COURSE_INFO.originalPrice}
                </span>
                <span className="text-xs text-[#1DBF73] font-bold">
                  One-time payment
                </span>
              </div>
            </div>

            {/* Core Benefits Checklist */}
            <div className="space-y-3 text-left pt-4 border-t border-slate-800">
              {[
                'Full 10-module video course access',
                'Practical design & Fluid Engine tutorials',
                'Squarespace SEO & Local SEO training',
                'Freelancing, proposal & pricing guides',
                'All 5 Bonus checklists & proposal templates ($315 value)',
                'Lifetime access & future course updates',
                'Direct instructor Q&A community support',
                'Verifiable Certificate of Completion',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-200 font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#1DBF73]/20 text-[#1DBF73] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Primary Action CTA */}
            <div className="pt-4 space-y-3">
              <button
                onClick={onOpenEnroll}
                className="w-full bg-[#1DBF73] hover:bg-[#19a764] text-white font-extrabold py-4 rounded-xl shadow-xl glow-green hover:shadow-2xl transition-all duration-200 text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Enroll Now — Get Instant Access</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1DBF73]" />
                <span>Secure Checkout • Instant Portal Access • No Monthly Subscription Fees</span>
              </div>
            </div>
          </div>
        </div>

        {/* Have Questions / Talk to Me Section */}
        <div className="mt-12 text-center max-w-lg mx-auto bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-3">
          <h4 className="text-base font-bold text-white">Have Questions Before You Enroll?</h4>
          <p className="text-xs text-slate-400">
            Want to make sure this course matches your exact experience level? Feel free to reach out directly to Md. Shohan Islam.
          </p>
          <a
            href={COURSE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-emerald-950/80 hover:bg-emerald-900 text-[#1DBF73] border border-emerald-800 px-4 py-2.5 rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat With Me on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
