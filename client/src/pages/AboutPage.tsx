import React, { useEffect } from "react";
import Navbar from "../layout/Navbar";
import AboutHero from "../components/about/AboutHero";
import AboutImpactSection from "../components/about/AboutImpactSection";
import AboutPillarsSection from "../components/about/AboutPillarsSection";
import AboutProcessSection from "../components/about/AboutProcessSection";
import AboutTeamSection from "../components/about/AboutTeamSection";
import SectionHeader from "../ui/SectionHeader";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const AboutPage: React.FC = () => {
  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      {/* Global Navbar */}
      <Navbar />

      <main>
        {/* Section 1: Hero with Video Player (Green Background) */}
        <AboutHero />

        {/* Section 2: Turning Ideas Into Impact + Metrics + Core Values */}
        <AboutImpactSection />

        {/* Section 3: What We Stand On (4 Pillars + Polaroid Row) */}
        <AboutPillarsSection />

        {/* Section 4: Our Creative Process (R&D, D&S, E&P, M&O) */}
        <AboutProcessSection />

        {/* Section 5: Leadership Spotlight & The Rest of the Team */}
        <AboutTeamSection />

        {/* Section 6: Pre-Footer CTA */}
        <SectionHeader title="WORK WITH US!" theme="light" />
        <PreFooterCta />

        {/* Global Footer */}
        <Footer />

        {/* Interactive "NOW ON" Hover Showcase */}
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default AboutPage;
