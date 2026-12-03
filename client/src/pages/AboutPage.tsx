import React, { useEffect } from "react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import AboutHero from "../components/about/AboutHero";
import AboutImpactSection from "../components/about/AboutImpactSection";
import AboutPillarsSection from "../components/about/AboutPillarsSection";
import AboutProcessSection from "../components/about/AboutProcessSection";
import AboutTeamSection from "../components/about/AboutTeamSection";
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
      <SEO
        title="About Us | Creative Agency & Production Team in Lagos"
        description="Meet the producers, directors, designers, and strategists behind Now On Media. Learn about our core values, creative process, and 200+ delivered brand projects across Nigeria and beyond."
        keywords="About Now On Media, David Musa Creative Director, creative agency team Lagos, video production team Nigeria, Now On Limited"
        canonicalPath="/about-us"
      />
      {/* Global Navbar */}
      <Navbar />

      <main id="main-content">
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
