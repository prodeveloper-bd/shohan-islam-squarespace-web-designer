import React, { useState } from 'react';
import { COURSE_INFO } from '../data/courseData';
import { X, Check, ShieldCheck, Lock, Sparkles, CreditCard, ArrowRight, MessageCircle } from 'lucide-react';

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({ isOpen, onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState<'single' | 'vip'>('single');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    paymentMethod: 'card',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border-2 border-[#1DBF73] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-white relative shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#1DBF73]/20 text-[#1DBF73] flex items-center justify-center mx-auto border border-[#1DBF73]/40">
              <Check className="w-10 h-10 stroke-[3]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Enrollment Request Received!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Welcome aboard, <span className="text-[#1DBF73] font-bold">{formData.fullName}</span>! We have sent enrollment confirmation and student portal access details to <span className="text-white font-medium">{formData.email}</span>.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl text-xs text-slate-300 space-y-2 max-w-md mx-auto text-left">
              <p className="font-bold text-[#1DBF73] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Next Steps:
              </p>
              <p>1. Check your inbox for your login credentials.</p>
              <p>2. Download your 5 Bonus Toolkits & proposal templates.</p>
              <p>3. Need instant activation? Ping Md. Shohan Islam on WhatsApp.</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={COURSE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-900/80 hover:bg-emerald-800 text-[#1DBF73] border border-emerald-700 font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm via WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto bg-[#1DBF73] hover:bg-[#19a764] text-white font-bold px-6 py-3 rounded-xl text-xs cursor-pointer"
              >
                Close & Return to Page
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Modal Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#1DBF73]/20 text-[#1DBF73] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Course Access</span>
              </div>
              <h3 className="text-2xl font-black text-white">{COURSE_INFO.courseName}</h3>
              <p className="text-xs text-slate-400 mt-1">Instructor: Md. Shohan Islam | Lifetime Access</p>
            </div>

            {/* Plan Selector Toggle */}
            <div className="grid grid-cols-2 gap-3 bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
              <button
                type="button"
                onClick={() => setSelectedPlan('single')}
                className={`py-3 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer ${
                  selectedPlan === 'single'
                    ? 'bg-[#1DBF73] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <div>Standard Course</div>
                <div className="text-[11px] opacity-90">{COURSE_INFO.price}</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedPlan('vip')}
                className={`py-3 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer relative ${
                  selectedPlan === 'vip'
                    ? 'bg-[#1DBF73] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="absolute -top-2 right-2 bg-amber-400 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                  Popular
                </span>
                <div>Course + 1-on-1 Call</div>
                <div className="text-[11px] opacity-90">$149</div>
              </button>
            </div>

            {/* Price Banner */}
            <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block font-medium">Total Investment</span>
                <span className="text-2xl font-extrabold text-white">
                  {selectedPlan === 'single' ? COURSE_INFO.price : '$149'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 line-through block">{COURSE_INFO.originalPrice}</span>
                <span className="text-xs font-bold text-[#1DBF73]">All 5 Bonuses Included</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DBF73]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DBF73]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  WhatsApp Number (For Direct Student Support)
                </label>
                <input
                  type="tel"
                  placeholder="+1 234 567 890"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#1DBF73]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Preferred Payment Option
                </label>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'card' ? 'border-[#1DBF73] bg-slate-800' : 'border-slate-700 bg-slate-800/40'
                  }`}>
                    <input
                      type="radio"
                      name="pay"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                      className="accent-[#1DBF73]"
                    />
                    <CreditCard className="w-4 h-4 text-[#1DBF73]" />
                    <span className="font-medium">Credit Card / Stripe</span>
                  </label>

                  <label className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'paypal' ? 'border-[#1DBF73] bg-slate-800' : 'border-slate-700 bg-slate-800/40'
                  }`}>
                    <input
                      type="radio"
                      name="pay"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'paypal' })}
                      className="accent-[#1DBF73]"
                    />
                    <span className="font-bold text-sky-400">PayPal / Bkash</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1DBF73] hover:bg-[#19a764] text-white font-extrabold py-4 rounded-xl shadow-xl glow-green transition-all flex items-center justify-center gap-2 text-base cursor-pointer mt-2"
              >
                <span>Complete Enrollment</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <Lock className="w-3.5 h-3.5 text-[#1DBF73]" />
                <span>SSL 256-Bit Encrypted Checkout • Guaranteed Instant Access</span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
