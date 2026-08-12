import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface MoneyBackGuaranteeProps {
  onOpenEnroll: () => void;
}

export const MoneyBackGuarantee: React.FC<MoneyBackGuaranteeProps> = ({ onOpenEnroll }) => {
  return (
    <section className="py-20 bg-emerald-950/40 text-white relative border-t border-b border-emerald-800/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <div className="w-16 h-16 rounded-3xl bg-[#1DBF73]/20 text-[#1DBF73] border border-[#1DBF73]/40 flex items-center justify-center mx-auto shadow-lg">
          <ShieldCheck className="w-10 h-10" />
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-black uppercase tracking-widest text-[#1DBF73] bg-[#1DBF73]/10 px-3.5 py-1.5 rounded-full border border-[#1DBF73]/30">
            Student Satisfaction Promise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Learn With 100% Confidence
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We are committed to delivering the highest quality Squarespace & SEO training. If you have any questions or need guidance at any point during your learning journey, Md. Shohan Islam is available directly to help you succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left pt-4">
          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <CheckCircle2 className="w-5 h-5 text-[#1DBF73]" />
            <h3 className="text-sm font-bold text-white">Actionable Practical Skills</h3>
            <p className="text-xs text-slate-400">No fluff or filler. Every lesson is designed for real client website builds.</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <CheckCircle2 className="w-5 h-5 text-[#1DBF73]" />
            <h3 className="text-sm font-bold text-white">Direct Instructor Q&A</h3>
            <p className="text-xs text-slate-400">Ask questions inside the student portal or directly via WhatsApp support.</p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <CheckCircle2 className="w-5 h-5 text-[#1DBF73]" />
            <h3 className="text-sm font-bold text-white">Lifetime Course Updates</h3>
            <p className="text-xs text-slate-400">Get automatic access to new Squarespace updates and fresh SEO strategies.</p>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={onOpenEnroll}
            className="inline-flex items-center gap-3 bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-8 py-4 rounded-xl shadow-lg glow-green transition-all text-base cursor-pointer"
          >
            <span>Get Started Risk-Free</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
