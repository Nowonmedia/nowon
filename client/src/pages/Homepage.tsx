import React from "react";
import Navbar from "../layout/Navbar";
import HomeExperience from "../components/home/HomeExperience";
import SectionHeader from "../ui/SectionHeader";
import AboutSection from "../components/home/AboutSection";
import PartnersSection from "../components/home/PartnersSection";
import ServicesSection from "../components/home/ServicesSection";
import ProjectsSection from "../components/home/ProjectsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import BlogSection from "../components/home/BlogSection";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const Homepage: React.FC = () => {
  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      {/* Global Navbar */}
      <Navbar />

      <main>
        {/* Step 1: Intro Curtain & Hero Video Section */}
        <HomeExperience />

        {/* Step 3: About Us Marquee & Content */}
        <SectionHeader title="ABOUT US" theme="light" id="about-section" />
        <AboutSection />

        {/* Step 4: Partners & Clients Grid ("WE WORK WITH THE BEST") */}
        <PartnersSection />

        {/* Step 5: Services Marquee & Content ("WHAT WE BRING TO THE TABLE") */}
        <SectionHeader
          title="NOW ON SERVICES"
          theme="dark"
          id="services-section"
        />
        <ServicesSection />

        {/* Step 6: Portfolio / Featured Works Showcase */}
        <SectionHeader
          title="NOW ON PROJECTS"
          theme="light"
          id="portfolio-section"
        />
        <ProjectsSection />

        {/* Client Testimonials */}
        <SectionHeader
          title="NOW ON TESTIMONIALS"
          theme="dark"
        />
        <TestimonialsSection />

        {/* Blogs & Insights */}
        <SectionHeader
          title="NOW ON BLOGS"
          theme="light"
          id="blogs-section"
        />
        <BlogSection />

        {/* Step 7: Pre-Footer CTA */}
        <SectionHeader
          title="WORK WITH US!"
          theme="light"
        />
        <PreFooterCta />

        {/* Global Footer */}
        <Footer />

        {/* Interactive "NOW ON" Hover Showcase */}
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default Homepage;
