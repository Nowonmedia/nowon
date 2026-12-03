import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import SectionHeader from "../ui/SectionHeader";
import SplitCtaButton from "../ui/SplitCtaButton";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const HERO_POLAROIDS = [
  {
    src: "https://framerusercontent.com/images/tVtUiScJCa3AuAR3uzaAZd6gLg.jpg?width=6720&height=4480",
    alt: "Brand activation stage experience",
    sizeClass: "w-40 sm:w-48 md:w-56 lg:w-64",
    arcClass: "-rotate-12 md:-translate-y-32 lg:-translate-y-44",
  },
  {
    src: "https://framerusercontent.com/images/IG04jRzAQ9pqKf7J2ytCDEY5Ejg.jpg?width=6720&height=4480",
    alt: "Live crowd engagement",
    sizeClass: "w-36 sm:w-44 md:w-48 lg:w-52",
    arcClass: "-rotate-6 md:-translate-y-12 lg:-translate-y-16",
  },
  {
    src: "https://framerusercontent.com/images/2YS1w7GdXSbqJ74jx5hGdG7o.jpg?width=6000&height=4000",
    alt: "Experiential showcase moment",
    sizeClass: "w-44 sm:w-52 md:w-64 lg:w-72",
    arcClass: "rotate-0 translate-y-2 z-10",
  },
  {
    src: "https://framerusercontent.com/images/MeUSwdaVEQsCR6lYdQUUfzPKhIw.jpg?width=6000&height=4000",
    alt: "Outdoor roadshow activation",
    sizeClass: "w-36 sm:w-44 md:w-48 lg:w-52",
    arcClass: "rotate-6 md:-translate-y-12 lg:-translate-y-16",
  },
  {
    src: "https://framerusercontent.com/images/DNWhrntl1V2NZh0TxioQEJehJ0.jpg?width=1883&height=1507",
    alt: "Immersive brand installation",
    sizeClass: "w-40 sm:w-48 md:w-56 lg:w-64",
    arcClass: "rotate-12 md:-translate-y-32 lg:-translate-y-44",
  },
];

interface FormatSubItem {
  title: string;
  description: string;
  image?: string;
}

interface FormatPillar {
  id: string;
  title: string;
  summary: string;
  subItems: FormatSubItem[];
}

const FORMAT_PILLARS: FormatPillar[] = [
  {
    id: "brand-activations",
    title: "BRAND ACTIVATIONS",
    summary:
      "Create branded content, interviews or product videos with professional lighting, camera rigs and sound treatment.",
    subItems: [
      {
        title: "BTL | ATL | TTL",
        description:
          "Whether it’s Below the Line, Above the Line, or Through the Line marketing, we design integrated activations that cut through the noise. We align messaging across touchpoints: digital, print, OOH, and on ground for total brand synergy. No silos, just seamless brand storytelling.",
        image:
          "https://framerusercontent.com/images/mYHqrWHkz2VsoQWJWrWVUr9G3MQ.png?scale-down-to=512&width=1314&height=766",
      },
      {
        title: "In-store Demos",
        description:
          "We bring products to life at the point of sale with engaging, well trained demo teams and branded setups. Customers get hands on, real time interaction that builds confidence and boosts conversions. Retail meets real impact.",
        image:
          "https://framerusercontent.com/images/yGF3m8WjyB05vdhIytsb8yT07Fw.png?width=1099&height=874",
      },
      {
        title: "Sampling & Roadshows",
        description:
          "We take your brand directly to the people: on the streets, in markets, at key consumer hotspots. Through strategic sampling, giveaways, and mobile experiences, we generate buzz and trial at scale. Massive reach, measurable impact.",
        image:
          "https://framerusercontent.com/images/prChru2leDEf8vVDCL4W7B8KbZQ.jpg?width=6000&height=3966",
      },
    ],
  },
  {
    id: "event-production",
    title: "EVENT PRODUCTION",
    summary:
      "From stage design to AV setup, we produce branded events that are polished, immersive, and professionally managed. We handle logistics, creative, and production so you can focus on your guests and goals. Every detail, dialed in.",
    subItems: [
      {
        title: "Corporate Events & Product Launches",
        description:
          "End-to-end production for high-stakes product reveals, executive town halls, and brand milestone celebrations.",
      },
      {
        title: "Conferences & Summits",
        description:
          "Seamless staging, audio-visual engineering, lighting design, and live show-calling for multi-track conferences.",
      },
      {
        title: "Consumer Engagement Installation",
        description:
          "Interactive booths, photo moments, and physical brand touchpoints engineered to spark organic sharing.",
      },
    ],
  },
  {
    id: "experience-design",
    title: "EXPERIENCE DESIGN",
    summary:
      "We craft full sensory experiences that merge space, story, and interaction into a cohesive brand world. Whether digital, physical, or hybrid—we think beyond event planning to emotional design. Feel it. Live it. Remember it.",
    subItems: [
      {
        title: "Pop-up Concepts",
        description:
          "Turnkey temporary retail and experiential spaces designed to capture foot traffic and cultural buzz.",
      },
      {
        title: "Immersive Storytelling",
        description:
          "Spatial environments that guide guests through your brand narrative using sound, light, and tactile design.",
      },
      {
        title: "Branded Installations",
        description:
          "Custom-fabricated physical structures and interactive displays built for festivals, malls, and public venues.",
      },
    ],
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

const EXPERIENTIAL_PROCESS_STEPS: WorkStep[] = [
  {
    initials: "B&B",
    number: "01",
    title: "Brief & Brainstorm",
    description:
      "We work with you to understand the brand, the audience and the message. Then we translate that into a creative experience strategy that aligns with your goals.",
    hoverCardClass: "hover:bg-brand-green",
    initialsHoverClass: "group-hover:text-black",
    numberHoverClass: "group-hover:text-black/60",
    titleHoverClass: "group-hover:text-black",
    descHoverClass: "group-hover:text-black/85",
  },
  {
    initials: "D&P",
    number: "02",
    title: "Design & Planning",
    description:
      "From spatial layouts to user journeys and technical specs, we plan every detail with precision. Our team covers permits, staffing, logistics and vendor management.",
    hoverCardClass: "hover:bg-brand-purple",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "E&A",
    number: "03",
    title: "Execute & Activate",
    description:
      "We handle on-ground execution with a focus on timing, quality and brand consistency. You show up. We deliver the experience.",
    hoverCardClass: "hover:bg-brand-black",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "A&M",
    number: "04",
    title: "Amplify & Measure",
    description:
      "We create post-event content, track engagement and deliver metrics that show your ROI. And yes, we help you get more from the moment.",
    hoverCardClass: "",
    initialsHoverClass: "",
    numberHoverClass: "",
    titleHoverClass: "",
    descHoverClass: "",
  },
];

interface ExperientialProject {
  id: string;
  title: string;
  description: string;
  image: string;
  logo: string;
  link: string;
}

const EXPERIENTIAL_PROJECTS: ExperientialProject[] = [
  {
    id: "sony-fx30",
    title: "Sony FX30 Launch – Experiential Event",
    description:
      "A fully immersive product launch experience showcasing the Sony FX30.",
    image:
      "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png?width=3078&height=2160",
    logo: "https://framerusercontent.com/images/628VK8ILSPJL95C7G6B40qFvdA.jpg?width=300&height=200",
    link: "/our-projects/sony-fx30-experiential-launch",
  },
  {
    id: "aco-nigeria",
    title: "ACO Nigeria – Brand Identity & Visual Assets",
    description:
      "Strategic brand asset creation aligned with corporate positioning and industry credibility.",
    image:
      "https://framerusercontent.com/images/llxlifBvDt3zqYQMPg0nLrIzVA.jpg?width=5472&height=3648",
    logo: "https://framerusercontent.com/images/eeksRieuHZJUEbhcHxNx3OjgQb8.jpg?width=842&height=596",
    link: "/our-projects/aco-nigeria-brand-identity-visual-assets",
  },
];

const ExperientialProjectCard: React.FC<{
  project: ExperientialProject;
  index: number;
}> = ({ project, index }) => {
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

      <div
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-black/30 transition-opacity duration-500 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-75"
        }`}
      />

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

const ExperientialPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>("brand-activations");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const togglePillar = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Now On Experiential | Brand Activations, Events & Roadshows in Nigeria"
        description="Experiential marketing agency in Lagos turning brand stories into immersive live experiences—BTL/ATL/TTL activations, in-store demos, sampling roadshows, corporate events, and pop-ups."
        keywords="experiential marketing Nigeria, brand activations Lagos, event production Nigeria, roadshow agency Lagos, BTL marketing Nigeria, product launch events"
        canonicalPath="/experiential"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Now On Experiential Marketing",
          provider: { "@type": "Organization", name: "Now On Media" },
          areaServed: "Nigeria",
          serviceType: "Brand Activations, Event Production, Experience Design",
        }}
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            1. HERO SECTION (GREEN TEXTURED BACKGROUND + 5-POLAROID FAN)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://framerusercontent.com/images/Kp643Cj78x7Vvc3cwnkfGzwjVEQ.png?width=1440&height=1280"
              alt=""
              className="w-full h-full object-cover object-top opacity-95"
            />
          </div>

          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center text-center">
            <SectionBadge
              label="NOW ON EXPERIENTIAL MARKETING"
              shadowColor="#663366"
            />

            <h1 className="heading-h1 text-black max-w-6xl text-center">
              Memories over messages.
              <br />
              Moments over media.
            </h1>

            <p className="mt-6 text-black/85 body-lead max-w-2xl text-center">
              Now On Experiential Marketing turns brand stories into immersive
              experiences, from activations to exhibitions and roadshows.
              Designed to connect, engage, and drive recall.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 relative z-20">
              <SplitCtaButton
                label="PLAN YOUR NEXT EXPERIENCE"
                href="/contact-us"
                variant="dark"
                size="md"
              />
              <SplitCtaButton
                label="BOOK A CALL"
                href="https://calendly.com/digital-nowon/studio-session"
                variant="light"
                size="md"
              />
            </div>

            {/* 5-Polaroid Arc Wrapping Around the Center Content */}
            <div className="mt-12 md:mt-20 w-full flex flex-wrap md:flex-nowrap items-end justify-center gap-3 sm:gap-4 md:gap-3 lg:gap-5 pb-4">
              {HERO_POLAROIDS.map((item, idx) => (
                <div
                  key={idx}
                  className={`${item.sizeClass} ${item.arcClass} bg-white p-2 sm:p-2.5 pb-5 sm:pb-6 shadow-xl border border-black/10 shrink-0 transition-transform duration-300 hover:scale-105 hover:z-30`}
                >
                  <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-center font-hand text-neutral-700 text-base sm:text-lg tracking-wide">
                    memories
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            2. WHERE STORYTELLING & REALITY CONNECT (WHITE)
            ======================================================== */}
        <section className="w-full bg-white text-black py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="max-w-xl mx-auto text-left mb-16 sm:mb-20">
              <h2 className="heading-h2 text-black">
                Where Storytelling &amp; <br />
                Reality Connect
              </h2>
              <p className="mt-5 text-neutral-700 body-lead">
                Now On EX brings your brand to life in the places that matter.
                We design and execute experiential campaigns that spark emotion,
                encourage interaction and drive results. Whether you are
                launching a product, running a roadshow or turning heads at a
                trade show, we create moments your audience won&apos;t forget.
              </p>
            </div>

            {/* 4-Card Staggered Podium Layout (Flush Bottom Baseline) */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-end gap-4 lg:gap-0">
              {/* Card 1: BRAND ACTIVATIONS (Medium) */}
              <div className="border border-black/30 bg-white p-6 sm:p-7 flex flex-col justify-start text-left lg:min-h-68 lg:-mr-px">
                <h3 className="font-gobold font-bold uppercase text-black text-2xl sm:text-[28px] leading-[0.95] tracking-tight mb-5">
                  BRAND <br />
                  ACTIVATIONS
                </h3>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm text-neutral-700 leading-snug">
                  <li>BTL | ATL | TTL</li>
                  <li>In-store Demos</li>
                  <li>Sampling &amp; Roadshows</li>
                </ul>
              </div>

              {/* Card 2: EVENT PRODUCTION (Tallest + Tilted Badge on Top) */}
              <div className="relative border border-black/40 bg-white p-6 sm:p-7 pt-9 sm:pt-10 flex flex-col justify-start text-left lg:min-h-88 z-10 lg:-mr-px">
                {/* Tilted "WHAT WE ARE BEST AT" Badge */}
                <a
                  href="#what-we-are-best-at"
                  className="hidden sm:inline-block absolute -top-5 right-3 rotate-6 bg-white text-black font-poppins text-xs uppercase px-3 py-1.5 border border-black shadow-[4px_4px_0px_#663366] font-semibold tracking-wider hover:scale-105 transition-transform"
                >
                  WHAT WE ARE BEST AT
                </a>

                <h3 className="font-gobold font-bold uppercase text-black text-2xl sm:text-[28px] leading-[0.95] tracking-tight mb-5">
                  EVENT <br />
                  PRODUCTION
                </h3>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm text-neutral-700 leading-snug">
                  <li>Corporate Events &amp; Product Launches</li>
                  <li>Conferences &amp; Summits</li>
                  <li>Consumer Engagement Installation</li>
                </ul>
              </div>

              {/* Card 3: EXPERIENCE DESIGN (Medium) */}
              <div className="border border-black/30 bg-white p-6 sm:p-7 flex flex-col justify-start text-left lg:min-h-68 lg:-mr-px">
                <h3 className="font-gobold font-bold uppercase text-black text-2xl sm:text-[28px] leading-[0.95] tracking-tight mb-5">
                  EXPERIENCE <br />
                  DESIGN
                </h3>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm text-neutral-700 leading-snug">
                  <li>Pop-up Concepts</li>
                  <li>Immersive Storytelling</li>
                  <li>Branded Installations</li>
                </ul>
              </div>

              {/* Card 4: AMPLIFICATIONS (Shortest) */}
              <div className="border border-black/30 bg-white p-6 sm:p-7 flex flex-col justify-start text-left lg:min-h-60">
                <h3 className="font-gobold font-bold uppercase text-black text-2xl sm:text-[28px] leading-[0.95] tracking-tight mb-5">
                  AMPLIFICATIONS
                </h3>
                <ul className="space-y-3 font-poppins text-xs sm:text-sm text-neutral-700 leading-snug">
                  <li>Video &amp; Photo Recap Content</li>
                  <li>Influencer Integration</li>
                  <li>Digital-Physical Sync</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. WHAT WE ARE BEST AT (DARK ACCORDION SECTION)
            ======================================================== */}
        <section
          id="what-we-are-best-at"
          className="w-full bg-brand-black text-white py-20 sm:py-28"
        >
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-center text-center mb-14 sm:mb-16 max-w-4xl mx-auto">
              <a
                href="#what-we-are-best-at"
                className="inline-block transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
              >
                <SectionBadge label="WHAT WE ARE BEST AT" shadowColor="#663366" />
              </a>
              <h2 className="heading-h2 text-white">
                We deliver compelling stories across every format
              </h2>
            </div>

            <div className="border-t border-white/15">
              {FORMAT_PILLARS.map((pillar) => {
                const isOpen = expandedId === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    className="border-b border-white/15 py-8 sm:py-10"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
                      <div className="max-w-3xl">
                        <h3 className="font-gobold font-bold uppercase text-white text-3xl sm:text-4xl md:text-[44px] tracking-tight leading-none">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 font-poppins text-neutral-300 text-sm sm:text-base md:text-[18px] leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePillar(pillar.id)}
                        className="inline-flex items-center gap-2 font-poppins text-sm sm:text-base font-medium text-white/80 hover:text-brand-green transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                      >
                        <span>{isOpen ? "Show less" : "Show more"}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Expanded 3-Column Content */}
                    {isOpen && (
                      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/15">
                        {pillar.subItems.map((sub) => (
                          <div
                            key={sub.title}
                            className="border-r border-b border-white/15 p-6 sm:p-8 flex flex-col justify-start text-left"
                          >
                            {sub.image && (
                              <div className="w-full aspect-16/10 overflow-hidden bg-neutral-900 mb-6">
                                <img
                                  src={sub.image}
                                  alt={sub.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <h4 className="font-gobold font-bold uppercase text-white text-2xl sm:text-3xl tracking-tight">
                              {sub.title}
                            </h4>
                            <p className="mt-3 font-poppins text-neutral-300 text-sm sm:text-base leading-relaxed">
                              {sub.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. HOW WE WORK (WHITE SECTION, 2x2 GRID WITH HOVER EFFECT)
            ======================================================== */}
        <section className="w-full bg-white text-black py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-3xl">
              <SectionBadge label="HOW WE WORK" shadowColor="#663366" />
              <h2 className="heading-h2 text-black">
                Your Vision, Brought to Life. From First Idea to Final Applause
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-200">
              {EXPERIENTIAL_PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className={`group border-r border-b border-neutral-200 p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-68 sm:min-h-76 text-left transition-colors duration-300 cursor-default ${step.hoverCardClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-gobold font-bold text-6xl sm:text-7xl text-neutral-200 tracking-tight leading-none select-none transition-colors duration-300 ${step.initialsHoverClass}`}
                    >
                      {step.initials}
                    </span>
                    <span
                      className={`font-gobold font-bold text-3xl sm:text-4xl text-neutral-400 tracking-wider leading-none select-none transition-colors duration-300 ${step.numberHoverClass}`}
                    >
                      — {step.number}
                    </span>
                  </div>

                  <div className="mt-12">
                    <h3
                      className={`font-gobold font-bold uppercase text-black text-2xl sm:text-3xl tracking-tight transition-colors duration-300 ${step.titleHoverClass}`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 font-poppins text-neutral-600 text-sm sm:text-base md:text-[18px] leading-relaxed transition-colors duration-300 ${step.descHoverClass}`}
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
            5. PROJECTS TICKER (DARK)
            ======================================================== */}
        <SectionHeader title="PROJECTS" theme="dark" />

        {/* ========================================================
            6. EXPERIENTIAL PROJECTS ("SOME OF THE BRANDS WE'VE ACTIVATED")
            ======================================================== */}
        <section className="w-full bg-brand-black text-white py-20 sm:py-28 relative">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-3xl">
              <SectionBadge
                label="EXPERIENTIAL PROJECTS"
                shadowColor="#663366"
              />
              <h2 className="heading-h2 text-white">
                Some of the Brands We&apos;ve Activated
              </h2>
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
              {EXPERIENTIAL_PROJECTS.map((project, idx) => (
                <ExperientialProjectCard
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
          title="Let’s Build Something They’ll Never Forget"
          subtitle="Ready to move your audience from passive viewers to active participants? Let’s design an experience that brings your brand to life in the real world and online."
        />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default ExperientialPage;
