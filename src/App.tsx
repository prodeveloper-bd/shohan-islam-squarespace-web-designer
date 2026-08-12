import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { ProblemSection } from './components/ProblemSection';
import { CourseIntro } from './components/CourseIntro';
import { WhatYouWillLearn } from './components/WhatYouWillLearn';
import { CourseRoadmap } from './components/CourseRoadmap';
import { WhyThisCourse } from './components/WhyThisCourse';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { IncomeCalculator } from './components/IncomeCalculator';
import { TargetAudience } from './components/TargetAudience';
import { CourseFeatures } from './components/CourseFeatures';
import { Bonuses } from './components/Bonuses';
import { CurriculumAccordion } from './components/CurriculumAccordion';
import { PricingSection } from './components/PricingSection';
import { MoneyBackGuarantee } from './components/MoneyBackGuarantee';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnrollModal } from './components/EnrollModal';

export default function App() {
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

  const handleOpenEnroll = () => {
    setIsEnrollModalOpen(true);
  };

  const handleCloseEnroll = () => {
    setIsEnrollModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 font-sans antialiased selection:bg-[#1DBF73] selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar onOpenEnroll={handleOpenEnroll} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenEnroll={handleOpenEnroll} />

        {/* 2. Key Metrics & Authority Banner */}
        <TrustStats />

        {/* 3. The Problem Agitation */}
        <ProblemSection />

        {/* 4. Complete Course Introduction */}
        <CourseIntro />

        {/* 5. What You Will Learn */}
        <WhatYouWillLearn />

        {/* 6. Learning Roadmap */}
        <CourseRoadmap />

        {/* 7. Why Learn From Me (Instructor Bio) */}
        <WhyThisCourse onOpenEnroll={handleOpenEnroll} />

        {/* 8. Portfolio Showcase (Real Client Projects) */}
        <PortfolioShowcase />

        {/* 9. Interactive Earnings Calculator */}
        <IncomeCalculator onOpenEnroll={handleOpenEnroll} />

        {/* 10. Is This Course Right For You? */}
        <TargetAudience />

        {/* 11. Course Features & Included Items */}
        <CourseFeatures />

        {/* 12. Free Bonus Toolkits ($315 Value) */}
        <Bonuses onOpenEnroll={handleOpenEnroll} />

        {/* 13. Interactive Course Syllabus */}
        <CurriculumAccordion />

        {/* 14. Transparent Pricing & Investment */}
        <PricingSection onOpenEnroll={handleOpenEnroll} />

        {/* 15. Student Satisfaction & Quality Guarantee */}
        <MoneyBackGuarantee onOpenEnroll={handleOpenEnroll} />

        {/* 16. Student Success Testimonials */}
        <Testimonials />

        {/* 17. Frequently Asked Questions */}
        <FaqSection />

        {/* 18. High-Converting Final Call To Action */}
        <FinalCta onOpenEnroll={handleOpenEnroll} />

        {/* 19. Contact & Inquiries Section */}
        <ContactSection />
      </main>

      {/* 20. Footer */}
      <Footer />

      {/* Interactive Enrollment Modal */}
      <EnrollModal isOpen={isEnrollModalOpen} onClose={handleCloseEnroll} />
    </div>
  );
}
