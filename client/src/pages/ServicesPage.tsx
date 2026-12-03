import React, { useEffect, useState } from "react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionHeader from "../ui/SectionHeader";
import SectionBadge from "../ui/SectionBadge";
import SplitCtaButton from "../ui/SplitCtaButton";
import PartnersSection from "../components/home/PartnersSection";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

interface ServicePillar {
  id: string;
  ticker: string;
  theme: "light" | "dark";
  bg: string;
  badgeLabel: string;
  badgeShadow: string;
  title: string;
  description: string;
  ctaLabel: string;
  link: string;
  featuredWorkTitle: string;
  featuredWorkDescription: string;
  featuredWorkImage: string;
  featuredWorkLogo: string;
  featuredWorkLink: string;
}

const servicesList: ServicePillar[] = [
  {
    id: "media",
    ticker: "NOW ON MEDIA",
    theme: "light",
    bg: "bg-white text-black",
    badgeLabel: "MEDIA PRODUCTION",
    badgeShadow: "#663366",
    title: "NOW ON MEDIA",
    description:
      "We create cinematic video content, brand films, commercials, reality TV formats and visual storytelling that help brands stand out. From concept development to post-production, we produce media designed to capture attention and inspire action.",
    ctaLabel: "EXPLORE MEDIA SERVICES",
    link: "/media",
    featuredWorkTitle: "Q21 – Final Watch Party",
    featuredWorkDescription:
      "A large-scale experiential production built around live viewing and audience engagement.",
    featuredWorkImage:
      "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png?width=1920&height=1078",
    featuredWorkLogo:
      "https://framerusercontent.com/images/y5qvi2VtBpjYu17TE8M9FxxhSgQ.jpg?width=226&height=223",
    featuredWorkLink: "/our-projects/q21-final-watch-party-production",
  },
  {
    id: "360-digitals",
    ticker: "360° DIGITALS",
    theme: "dark",
    bg: "bg-brand-black text-white",
    badgeLabel: "360° DIGITAL MARKETING",
    badgeShadow: "#69CC33",
    title: "NOW ON 360° DIGITALS",
    description:
      "Our digital team builds integrated campaigns that combine content, social media, and data-driven strategy to help brands reach the right audiences and drive measurable results across digital platforms.",
    ctaLabel: "EXPLORE 360 DIGITAL",
    link: "/360-digitals",
    featuredWorkTitle: "ACO Global – Corporate Digital Marketing Campaign",
    featuredWorkDescription:
      "A corporate digital campaign focused on strengthening ACO Group’s multi-regional brand presence.",
    featuredWorkImage:
      "https://framerusercontent.com/images/FqIcHtagCgbZ9YANtFckzISp2k.jpg?width=5472&height=3648",
    featuredWorkLogo:
      "https://framerusercontent.com/images/TuUkfr2sZlrCQGjzxS02tEmXLY.jpg?width=3508&height=2481",
    featuredWorkLink:
      "/our-projects/aco-global-corporate-digital-marketing-campaign",
  },
  {
    id: "experiential",
    ticker: "NOW ON EXPERIENTIAL",
    theme: "light",
    bg: "bg-white text-black",
    badgeLabel: "EXPERIENTIAL MARKETING",
    badgeShadow: "#F15A24",
    title: "NOW ON EXPERIENTIAL",
    description:
      "We design immersive brand experiences that connect with audiences in the real world. From product launches to large-scale activations, we create moments people remember and talk about.",
    ctaLabel: "EXPLORE EXPERIENTIAL SERVICES",
    link: "/experiential",
    featuredWorkTitle: "Sony FX30 Launch – Experiential Event",
    featuredWorkDescription:
      "A fully immersive product launch experience showcasing the Sony FX30.",
    featuredWorkImage:
      "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png?width=3078&height=2160",
    featuredWorkLogo:
      "https://framerusercontent.com/images/628VK8ILSPJL95C7G6B40qFvdA.jpg?width=300&height=200",
    featuredWorkLink: "/our-projects/sony-fx30-experiential-launch",
  },
  {
    id: "studios",
    ticker: "NOW ON STUDIOS",
    theme: "dark",
    bg: "bg-brand-black text-white",
    badgeLabel: "STUDIOS AND PRODUCTION FACILITIES",
    badgeShadow: "#69CC33",
    title: "NOW ON STUDIOS",
    description:
      "Our fully equipped studio space supports photography, video production, podcast recording, and content creation. Designed for flexibility and quality, the studio provides a professional environment for creators and brands alike.",
    ctaLabel: "EXPLORE STUDIO SERVICES",
    link: "/studio",
    featuredWorkTitle: "Find Your Alpha – Studio Brand Film",
    featuredWorkDescription:
      "A cinematic studio production celebrating confidence and creative self-expression.",
    featuredWorkImage:
      "https://framerusercontent.com/images/IH2sMYEDfsEBJxb9dRYm7lzP8k.jpg?width=8933&height=6254",
    featuredWorkLogo:
      "https://framerusercontent.com/images/PnnSfq34cj3XIQaWi1Cc6kTjE.png?width=654&height=235",
    featuredWorkLink: "/our-projects/find-your-alpha-studio-brand-film",
  },
];

const FeaturedWorkCard: React.FC<{ service: ServicePillar }> = ({ service }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full h-[65vh] sm:h-[75vh] min-h-105 max-h-175 border border-black/15 overflow-hidden shadow-2xl bg-neutral-900 relative group cursor-pointer rounded-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={service.featuredWorkImage}
        alt={service.featuredWorkTitle}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/25 transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-80"
        }`}
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-between z-10">
        {/* Top-Left Logo */}
        <div className="flex items-start justify-start">
          <div className="bg-black/60 backdrop-blur-xs p-2 sm:p-3 border border-white/20 rounded-none inline-block">
            <img
              src={service.featuredWorkLogo}
              alt={`${service.featuredWorkTitle} logo`}
              className="h-10 sm:h-14 w-auto object-contain max-w-40"
            />
          </div>
        </div>

        {/* Bottom-Left Title, Description & CTA */}
        <div className="max-w-2xl flex flex-col items-start text-left">
          <h3 className="heading-h3 text-white drop-shadow-md">
            {service.featuredWorkTitle}
          </h3>
          <p className="mt-2 text-white/90 body-text max-w-xl">
            {service.featuredWorkDescription}
          </p>
          <div className="mt-6">
            <SplitCtaButton
              label="VIEW PROJECT"
              href={service.featuredWorkLink}
              variant="light"
              size="md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const ServicesPage: React.FC = () => {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      <SEO
        title="Creative Services | Media, 360° Digitals, Studios & Experiential"
        description="Explore Now On Media's four core service divisions: cinematic media production, 360° digital marketing, fully equipped production studios, and experiential brand activations in Lagos, Nigeria."
        keywords="creative services Lagos, media production Nigeria, 360 digital marketing agency, studio rental Gbagada, experiential marketing services Nigeria"
        canonicalPath="/services"
      />
      <Navbar />

      <main id="main-content">
        {/* ========================================================
            HERO SECTION (FULL-BLEED BACKGROUND PHOTO + CENTERED TEXT)
            ======================================================== */}
        <section className="relative w-full min-h-[82vh] flex items-center justify-center text-white pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://framerusercontent.com/images/oUcoIdOcdhUqKW6MaiNoSjmFuBE.webp?width=1080&height=869"
              alt="Now On Media Services"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>

          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 text-center flex flex-col items-center">
            <SectionBadge
              label="NOW ON MEDIA SERVICES"
              shadowColor="#663366"
            />

            <h1 className="heading-h1 text-white max-w-4xl mx-auto">
              Creative services built for your brand
            </h1>

            <p className="mt-5 text-white/90 body-lead max-w-2xl mx-auto">
              From cinematic media production to digital campaigns, experiential
              activations, and studio services, Now-On delivers the creative
              tools brands need to connect, engage, and grow.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <SplitCtaButton
                label="START YOUR PROJECT"
                href="/contact-us"
                variant="green"
                size="md"
              />
              <SplitCtaButton
                label="SEE OUR WORK"
                href="/portfolio"
                variant="light"
                size="md"
              />
            </div>
          </div>
        </section>

        {/* ========================================================
            THE 4 SERVICE PILLARS (WITH TICKERS AND FEATURED WORK)
            ======================================================== */}
        {servicesList.map((service) => (
          <div key={service.id} id={service.id} className="scroll-mt-20">
            <SectionHeader title={service.ticker} theme={service.theme} />

            <section
              className={`w-full py-16 sm:py-24 relative overflow-hidden ${service.bg}`}
            >
              <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
                  <div className="max-w-2xl text-left">
                    <SectionBadge
                      label={service.badgeLabel}
                      shadowColor={service.badgeShadow}
                    />
                    <h2 className="heading-h2">{service.title}</h2>
                    <p className="mt-4 body-lead opacity-85 max-w-xl">
                      {service.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <SplitCtaButton
                      label={service.ctaLabel}
                      href={service.link}
                      variant={service.theme === "light" ? "dark" : "light"}
                      size="md"
                    />
                  </div>
                </div>

                {/* Featured Work Card */}
                <div className="w-full relative text-left">
                  <span className="font-gobold text-sm sm:text-base uppercase tracking-widest opacity-60 mb-3 block">
                    FEATURED WORK
                  </span>
                  <FeaturedWorkCard service={service} />
                </div>
              </div>
            </section>
          </div>
        ))}

        {/* ========================================================
            BRANDS WE WORKED WITH (PARTNERS GRID)
            ======================================================== */}
        <PartnersSection />

        {/* Pre-Footer CTA */}
        <PreFooterCta
          title="Let’s Grow Your Brand, Digitally"
          subtitle="Whether you're filming your first company video or launching a regional campaign, we're ready to roll."
        />

        {/* Footer & Bottom Showcase */}
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default ServicesPage;
