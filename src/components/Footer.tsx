import React from 'react';
import { COURSE_INFO } from '../data/courseData';
import { Sparkles, Linkedin, Facebook, Instagram, Youtube, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Course', href: '#course-intro' },
    { name: 'Curriculum', href: '#curriculum' },
    { name: 'About Instructor', href: '#about-instructor' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://linkedin.com/in/placeholder', icon: Linkedin },
    { name: 'Facebook', href: 'https://facebook.com/placeholder', icon: Facebook },
    { name: 'Instagram', href: 'https://instagram.com/placeholder', icon: Instagram },
    { name: 'YouTube', href: 'https://youtube.com/@placeholder', icon: Youtube },
    { name: 'Fiverr', href: 'https://fiverr.com/placeholder', icon: ExternalLink },
  ];

  return (
    <footer className="bg-[#111827] text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="inline-block hover:scale-[1.02] transition-transform">
              <Logo variant="dark" />
            </a>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Teaching aspiring web designers how to build professional Squarespace websites, master Google SEO, deliver client projects, and grow a profitable freelance business.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#1DBF73] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-[#1DBF73] uppercase tracking-wider">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-300 hover:text-[#1DBF73] font-medium transition-colors py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Legal / Contact Info */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[#1DBF73] uppercase tracking-wider">
              Course Information
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p>🎯 Lead Instructor: Md. Shohan Islam</p>
              <p>🎓 Course: Squarespace Web Design & SEO</p>
              <p>💬 Direct Chat: Available via WhatsApp</p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1DBF73] bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-800">
                  <Sparkles className="w-3 h-3" />
                  <span>2026 Lifetime Access Edition</span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {currentYear} {COURSE_INFO.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#hero" className="hover:text-slate-300 transition-colors">Terms & Conditions</a>
            <a href="#hero" className="hover:text-slate-300 transition-colors">Refund Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
