import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light'; // 'dark' = for dark backgrounds (navbar/footer), 'light' = for light backgrounds
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark' }) => {
  const isDarkBg = variant === 'dark';
  const islamColor = isDarkBg ? 'text-white' : 'text-[#0F172A]';
  const sqColor = isDarkBg ? 'text-slate-200' : 'text-[#0F172A]';

  return (
    <div className={`flex flex-col items-start select-none ${className}`}>
      {/* Top Name: Shohan Islam */}
      <div className="flex items-center gap-1.5 font-black text-xl sm:text-2xl tracking-tight leading-none">
        <span className="text-[#1DBF73]">Shohan</span>
        <span className={islamColor}>Islam</span>
      </div>

      {/* Subtitle Pill with Horizontal Accents */}
      <div className="flex items-center gap-1 w-full mt-1">
        <div className="h-[1.5px] flex-1 bg-[#1DBF73] min-w-[6px]" />
        <div className="border-[1.5px] border-[#1DBF73] rounded-full px-2 py-0.5 flex items-center gap-1 text-[8px] sm:text-[9.5px] font-black tracking-wider uppercase leading-none whitespace-nowrap bg-transparent">
          <span className={sqColor}>SQUARESPACE &</span>
          <span className="text-[#1DBF73]">SEO EXPERT</span>
        </div>
        <div className="h-[1.5px] flex-1 bg-[#1DBF73] min-w-[6px]" />
      </div>
    </div>
  );
};
