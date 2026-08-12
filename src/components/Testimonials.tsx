import React from 'react';
import { STUDENT_TESTIMONIALS } from '../data/courseData';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white text-[#111827] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#1DBF73]/10 text-[#1DBF73] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider">
            <MessageSquareQuote className="w-4 h-4 text-[#1DBF73]" />
            <span>Student Success</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
            What Students Are Saying
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Real feedback from aspiring web designers, freelancers, and agency owners who completed the training.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STUDENT_TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:border-[#1DBF73] hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed font-medium italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Student Info Footer */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-300"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#111827]">{test.name}</h4>
                    <p className="text-xs text-slate-500">{test.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-[#1DBF73] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{test.badge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
