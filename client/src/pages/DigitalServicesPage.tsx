import React, { useEffect, useState } from "react";
import { PenTool } from "lucide-react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import SectionHeader from "../ui/SectionHeader";
import SplitCtaButton from "../ui/SplitCtaButton";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

interface DigitalServiceItem {
  number: string;
  title: string;
  description: string;
  iconUrl?: string;
}

const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    number: "01",
    title: "Website & Web App Development",
    description:
      "We design and build functional, user-first platforms that look great and convert. From landing pages to full-scale web apps, every click has a purpose.",
    iconUrl:
      "https://framerusercontent.com/images/hcqUfZD0MS21oi2dSSErTakPK4.png?width=1024&height=1024",
  },
  {
    number: "02",
    title: "Digital Advertising",
    description:
      "Your message in front of the right people. We manage Google, Meta, YouTube and programmatic ad campaigns with precision. Optimized for reach, action and ROI.",
    iconUrl:
      "https://framerusercontent.com/images/pNnHoOnAIANWWz2fXapGbTfqmY.png?width=1024&height=1024",
  },
  {
    number: "03",
    title: "Campaign Strategy & Planning",
    description:
      "We start with insight, then design a roadmap that drives results. Audience-first thinking meets clear creative direction and timing.",
    iconUrl:
      "https://framerusercontent.com/images/T0RZ8zrSk1cQI18i9ZtvfgEIpg.png?width=1024&height=1024",
  },
  {
    number: "04",
    title: "CONTENT CREATION",
    description:
      "We develop scroll-stopping content that communicates clearly and performs across every platform. Videos, graphics, copy and campaign assets, all in one place.",
    iconUrl:
      "https://framerusercontent.com/images/NZGpywu9U4A5kJgYCCvnbNPcVOY.png?width=1024&height=1024",
  },
  {
    number: "05",
    title: "Social Media Management",
    description:
      "We plan, post and engage with consistency and brand voice. Our content calendars are backed by insight and crafted to connect.",
    iconUrl:
      "https://framerusercontent.com/images/HEJbvktJaoqK1m0gyFm5YKbGdZ4.png?width=1024&height=1024",
  },
  {
    number: "06",
    title: "Influencer Activation",
    description:
      "We identify and manage the right creators to help your brand scale with authenticity. From micro to macro, we handle strategy, briefing and tracking.",
    iconUrl:
      "https://framerusercontent.com/images/9DexArAnQqNmGbAJ0w2fTFLQxB4.png?width=1025&height=1025",
  },
  {
    number: "07",
    title: "Email Marketing & CRM",
    description:
      "Build relationships that last. Our team sets up automated flows, newsletters and CRM journeys that convert leads into loyal customers.",
    iconUrl:
      "https://framerusercontent.com/images/V6Ywn2QqlIyKhb1ML2eDe4TiGc.png?width=1024&height=1024",
  },
  {
    number: "08",
    title: "Analytics & Optimization",
    description:
      "Real-time dashboards and ongoing reporting help you track what works and what needs work. We refine performance to improve efficiency and impact at every stage.",
    iconUrl:
      "https://framerusercontent.com/images/FOYXAHFcMIUoqqMZMWA3LnYgUM.png?width=1024&height=1024",
  },
  {
    number: "09",
    title: "Brand Designing",
    description:
      "We craft cohesive visual identities, logos, brand guidelines, and design systems that make your brand instantly recognizable and memorable across every digital touchpoint.",
  },
];

interface WorkStep {
  initials: string;
  number: string;
  title: string;
  description: string;
  hoverCardClass: string;
  initialsHoverClass: string;
  numberHoverClass: string;
  titleHoverClass: string;
  descHoverClass: string;
}

const HOW_WE_WORK_STEPS: WorkStep[] = [
  {
    initials: "D&D",
    number: "01",
    title: "Discover & Define",
    description:
      "We begin by understanding your business, audience and goals, uncovering what matters most.",
    hoverCardClass: "hover:bg-brand-green",
    initialsHoverClass: "group-hover:text-black",
    numberHoverClass: "group-hover:text-black/60",
    titleHoverClass: "group-hover:text-black",
    descHoverClass: "group-hover:text-black/85",
  },
  {
    initials: "S&P",
    number: "02",
    title: "Strategize & Plan",
    description:
      "With insights in hand, we build a roadmap that aligns creativity with performance.",
    hoverCardClass: "hover:bg-brand-purple",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "E&L",
    number: "03",
    title: "Execute & Launch",
    description:
      "Our team brings the strategy to life through smart content, ads, platforms and experiences.",
    hoverCardClass: "hover:bg-brand-black",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "M&E",
    number: "04",
    title: "Measure & Evolve",
    description:
      "Every campaign is tracked, reviewed and optimized. We don’t just deliver, we improve.",
    hoverCardClass: "",
    initialsHoverClass: "",
    numberHoverClass: "",
    titleHoverClass: "",
    descHoverClass: "",
  },
];

interface DigitalProject {
  id: string;
  title: string;
  description: string;
  image: string;
  logo: string;
  link: string;
}

const DIGITAL_PROJECTS: DigitalProject[] = [
  {
    id: "aco-global",
    title: "ACO Global – Corporate Digital Marketing Campaign",
    description:
      "A corporate digital campaign focused on strengthening ACO Group’s multi-regional brand presence.",
    image:
      "https://framerusercontent.com/images/FqIcHtagCgbZ9YANtFckzISp2k.jpg?width=5472&height=3648",
    logo: "https://framerusercontent.com/images/TuUkfr2sZlrCQGjzxS02tEmXLY.jpg?width=3508&height=2481",
    link: "/our-projects/aco-global-corporate-digital-marketing-campaign",
  },
  {
    id: "magarita-fest",
    title: "Magarita Fest – Event Coverage",
    description:
      "A vibrant lifestyle festival captured through immersive event production and storytelling.",
    image:
      "https://framerusercontent.com/images/7BuHS0OoMDjeizcvRZyiNkwI.jpg?width=6720&height=4480",
    logo: "https://framerusercontent.com/images/E0mIh3SRQdnc5UCW5zWYP4faMc.jpg?width=225&height=225",
    link: "/our-projects/magarita-fest-event-coverage",
  },
  {
    id: "coca-cola",
    title: "Coca-Cola – Grab an Ice-Cold Moment",
    description:
      "A bold digital graphic campaign built to amplify Coca-Cola’s mealtime refreshment message.",
    image:
      "https://framerusercontent.com/images/mAZuzAWNiCSUUYMn59ruc2TTtHM.png?width=3840&height=1205",
    logo: "https://framerusercontent.com/images/8pyEY6pztlpMomo0UErGlAbo.jpg?width=320&height=100",
    link: "/our-projects/coca-cola-grab-an-ice-cold-moment",
  },
  {
    id: "fanta",
    title: "FANTA - Digital Ads Graphics",
    description:
      "High-impact motion-led creatives designed to boost engagement and brand recall across paid and organic channels.",
    image:
      "https://framerusercontent.com/images/3lPqZQapggiCKRKvnnSxdNJnnw.png?width=600&height=600",
    logo: "https://framerusercontent.com/images/94oTbAqfHf5rwGsJArsPgsym2Ts.png?width=120&height=120",
    link: "/our-projects/fanta-digital-ads-graphics",
  },
];

const FilmSprocketRow: React.FC = () => {
  const holes = Array.from({ length: 48 });
  return (
    <div className="w-full h-5 sm:h-6 bg-black flex items-center justify-between px-1.5 overflow-hidden select-none">
      {holes.map((_, idx) => (
        <span
          key={idx}
          className="w-3 sm:w-4 h-2.5 sm:h-3 bg-white rounded-[2px] shrink-0 mx-1.5 sm:mx-2"
        />
      ))}
    </div>
  );
};

const DigitalProjectCard: React.FC<{ project: DigitalProject; index: number }> = ({
  project,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="sticky top-20 sm:top-24 w-full h-[75vh] sm:h-[85vh] lg:h-[90vh] min-h-120 max-h-200 rounded-none overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 group cursor-pointer"
      style={{ zIndex: index + 1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/25 transition-opacity duration-500 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-60 sm:opacity-0"
        }`}
      />

      {/* Content Overlay */}
      <div
        className={`absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-between z-10 transition-all duration-500 ${
          isHovered
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-100 sm:opacity-0 sm:translate-y-4 sm:pointer-events-none"
        }`}
      >
        <div className="flex items-start justify-start">
          <div className="bg-black/60 backdrop-blur-xs p-2 sm:p-3 border border-white/20 rounded-none inline-block">
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              className="h-10 sm:h-14 w-auto object-contain max-w-40"
            />
          </div>
        </div>

        <div className="max-w-2xl flex flex-col items-start text-left">
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-gobold font-bold uppercase text-white tracking-tight leading-tight drop-shadow-md">
            {project.title}
          </h3>
          <p className="mt-2 text-white/90 font-poppins text-sm sm:text-base leading-relaxed max-w-xl">
            {project.description}
          </p>
          <div className="mt-6">
            <SplitCtaButton
              label="VIEW PROJECT"
              href={project.link}
              variant="light"
              size="md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const DigitalServicesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Now On 360° Digitals | Digital Strategy, Brand Design & Performance Marketing"
        description="Full-funnel digital marketing agency in Lagos offering website & web app development, paid digital ads, campaign strategy, content creation, social media, influencer activation, CRM, analytics, and brand designing."
        keywords="digital marketing agency Lagos, web development Nigeria, social media management Lagos, brand design agency Nigeria, influencer marketing Lagos, performance marketing"
        canonicalPath="/360-digitals"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Now On 360° Digitals",
          provider: { "@type": "Organization", name: "Now On Media" },
          areaServed: "Nigeria",
          serviceType: "Digital Marketing, Web Development, Brand Designing, Social Media Management",
        }}
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            1. HERO SECTION (GREEN TEXTURED BACKGROUND + FILMSTRIP VIDEO)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-44 pb-8 sm:pb-12 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://framerusercontent.com/images/Kp643Cj78x7Vvc3cwnkfGzwjVEQ.png?width=1440&height=1280"
              alt=""
              className="w-full h-full object-cover object-top opacity-95"
            />
          </div>

          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 mb-12 sm:mb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-14">
              {/* Left Column */}
              <div className="flex flex-col items-start text-left max-w-2xl">
                <SectionBadge label="NOW ON 360° DIGITALS" shadowColor="#663366" />

                <h1 className="heading-h1 text-black text-left">
                  Digital Strategy,
                  <br />
                  Creative Execution,
                  <br />
                  Real Results
                </h1>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <SplitCtaButton
                    label="START YOUR PROJECT"
                    href="/contact-us"
                    variant="dark"
                    size="md"
                  />
                  <SplitCtaButton
                    label="SEE OUR WORK"
                    href="#digital-projects"
                    variant="light"
                    size="md"
                  />
                </div>
              </div>

              {/* Right Column Copy */}
              <p className="text-black/85 body-lead max-w-md text-left lg:pb-2">
                We don’t just run campaigns. We build full digital ecosystems
                that grow your brand, drive performance, and scale
                intelligently. From websites and ads to content and community,
                we handle digital with purpose.
              </p>
            </div>
          </div>

          {/* Filmstrip Video Frame */}
          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-4 sm:px-14 lg:px-20 xl:px-28">
            <div className="w-full bg-black border-4 border-black overflow-hidden">
              <FilmSprocketRow />
              <div className="w-full aspect-16/9 sm:aspect-21/9 bg-black overflow-hidden">
                <video
                  src="https://framerusercontent.com/assets/fQoQw1LJ3XiiPk13B6YjaiHsU.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <FilmSprocketRow />
            </div>
          </div>
        </section>

        {/* ========================================================
            2. INTRO SECTION ("YOUR BRAND'S DIGITAL PRESENCE, REDEFINED")
            ======================================================== */}
        <section className="w-full bg-white text-black py-16 sm:py-24 lg:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">
            {/* Left Tilted Polaroid */}
            <div className="shrink-0">
              <div className="w-56 sm:w-64 md:w-72 bg-white p-3 pb-7 shadow-xl border border-neutral-200 -rotate-6 transition-transform duration-300 hover:-rotate-2">
                <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                  <img
                    src="https://framerusercontent.com/images/fKeHxfbFvoLzmAcPdLeZvM0C21I.png?width=963&height=880"
                    alt="Now On 360 Digitals memories"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-hand text-neutral-700 text-lg tracking-wide">
                  memories
                </p>
              </div>
            </div>

            {/* Right Copy */}
            <div className="max-w-2xl text-left">
              <h2 className="heading-h2 text-black">
                Your Brand&apos;s Digital Presence, Redefined
              </h2>
              <p className="mt-5 text-neutral-700 body-lead">
                NOW ON 360° Digitals is the nexus of the NOW ON ecosystem. We
                connect creativity with performance, delivering solutions that
                are as smart as they are bold.
              </p>
              <p className="mt-4 text-neutral-700 body-lead">
                Whether you&apos;re launching a new product, rebuilding your
                online presence or growing a loyal audience, our team blends
                data, design and storytelling to make it happen.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. OUR DIGITAL SERVICES (DARK SECTION, 9 SERVICES)
            ======================================================== */}
        <section className="w-full bg-brand-black text-white py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            {/* Header */}
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-3xl">
              <SectionBadge label="OUR DIGITAL SERVICES" shadowColor="#663366" />
              <h2 className="heading-h2 text-white">
                Built for Growth. Designed for People. Backed by Strategy.
              </h2>
            </div>

            {/* 9 Services List */}
            <div className="border-t border-white/15">
              {DIGITAL_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="border-b border-white/15 py-8 sm:py-10 flex items-center justify-between gap-6 sm:gap-10 text-left group"
                >
                  <div className="flex items-start gap-6 sm:gap-10 max-w-2xl">
                    <span className="font-gobold text-3xl sm:text-4xl md:text-5xl text-white/45 group-hover:text-brand-green transition-colors leading-none shrink-0 pt-1">
                      {service.number}
                    </span>

                    <div>
                      <h3 className="heading-h3 text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-neutral-300 body-text">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Icon */}
                  <div className="shrink-0 w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 flex items-center justify-center">
                    {service.iconUrl ? (
                      <img
                        src={service.iconUrl}
                        alt={service.title}
                        className="w-full h-full object-contain opacity-90 group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <PenTool className="w-full h-full p-2 text-white/90 opacity-90 stroke-[1.25] group-hover:text-brand-green group-hover:scale-110 transition-all duration-300" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. HOW WE WORK (WHITE SECTION, 2x2 GRID WITH HOVER EFFECT)
            ======================================================== */}
        <section className="w-full bg-white text-black py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="HOW WE WORK" shadowColor="#663366" />
              <h2 className="heading-h2 text-black">
                Not Just Another Campaign. A Digital Plan That Works.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-200">
              {HOW_WE_WORK_STEPS.map((step) => (
                <div
                  key={step.number}
                  className={`group border-r border-b border-neutral-200 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-64 sm:min-h-72 text-left transition-colors duration-300 cursor-default ${step.hoverCardClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-gobold font-bold text-5xl sm:text-6xl text-neutral-200 tracking-tight leading-none select-none transition-colors duration-300 ${step.initialsHoverClass}`}
                    >
                      {step.initials}
                    </span>
                    <span
                      className={`font-gobold font-bold text-2xl sm:text-3xl text-neutral-400 tracking-wider leading-none select-none transition-colors duration-300 ${step.numberHoverClass}`}
                    >
                      — {step.number}
                    </span>
                  </div>

                  <div className="mt-12">
                    <h3
                      className={`heading-h3 text-black transition-colors duration-300 ${step.titleHoverClass}`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-neutral-600 body-text transition-colors duration-300 ${step.descHoverClass}`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            5. PROJECTS TICKER
            ======================================================== */}
        <SectionHeader title="PROJECTS" theme="dark" />

        {/* ========================================================
            6. 360° DIGITALS PROJECTS (DARK SECTION, STACKED CARDS)
            ======================================================== */}
        <section
          id="digital-projects"
          className="w-full bg-brand-black text-white py-20 sm:py-28 relative"
        >
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="360° DIGITALS PROJECTS" shadowColor="#663366" />
              <h2 className="heading-h2 text-white">
                Campaigns That Convert, Content That Performs
              </h2>
              <p className="mt-4 text-neutral-300 body-lead">
                From Lagos to Abuja, our productions have aired on TV, gone
                viral online, and made lasting impressions on audiences.
              </p>
              <div className="mt-6">
                <SplitCtaButton
                  label="VIEW ALL OUR PROJECTS"
                  href="/#portfolio-section"
                  variant="light"
                  size="md"
                />
              </div>
            </div>

            <div className="flex flex-col gap-12 sm:gap-16">
              {DIGITAL_PROJECTS.map((project, idx) => (
                <DigitalProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            7. SHARED BOTTOM SECTIONS
            ======================================================== */}
        <PreFooterCta
          title="Let’s Grow Your Brand, Digitally"
          subtitle="Need smarter content, better leads or a stronger online presence? We’re here to help you scale what matters."
        />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default DigitalServicesPage;
