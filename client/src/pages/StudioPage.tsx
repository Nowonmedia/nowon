import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import SectionHeader from "../ui/SectionHeader";
import SplitCtaButton from "../ui/SplitCtaButton";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

interface StudioBenefit {
  title: string;
  description: string;
  images: [string, string, string];
}

const STUDIO_BENEFITS: StudioBenefit[] = [
  {
    title: "Studio Rental",
    description:
      "Our versatile studio space is designed for creators, brands, and production teams who need a professional, plug-and-play environment.",
    images: [
      "https://framerusercontent.com/images/6zMR0J4eel97fvAUDAfoibZZxs.jpg?width=6000&height=3368",
      "https://framerusercontent.com/images/kYO9h2dhTkBIDQ6fbwiVyAwq7Pw.png?width=1082&height=868",
      "https://framerusercontent.com/images/H8pSzG91NHPSSRNDlRCvis2EhjU.jpg?width=6000&height=4000",
    ],
  },
  {
    title: "Podcast | Radio V.O Production",
    description:
      "From concept to final cut, we help brands and creators launch high-quality podcasts that sound professional and deliver value. We handle scripting, recording, editing, and episode rollouts.",
    images: [
      "https://framerusercontent.com/images/spHjxHpRJGeRMlCoWWmm3LzMRY.png?width=961&height=1280",
      "https://framerusercontent.com/images/6W3V0iIMkQMHI02rElZP3Byr9Mk.png?width=961&height=1280",
      "https://framerusercontent.com/images/Ttg1aS934RUjj3XMy0Z3LMJVMP0.png?width=961&height=1280",
    ],
  },
  {
    title: "Creative Services",
    description:
      "At Now On Media, we bring ideas to life with bold, strategic, and visually compelling creativity. Our team excels in concept development, studio direction, art direction, and content styling, ensuring each project has a clear narrative and aesthetic purpose.",
    images: [
      "https://framerusercontent.com/images/ffmMjR2uOi32SnCFoB5E3ScFfY.png?width=961&height=1280",
      "https://framerusercontent.com/images/3mmoxyWC4HxTtwQQWUTNboib7Kc.png?width=961&height=1280",
      "https://framerusercontent.com/images/g7UTc5fn546wOaMyZVhXe0rG5c.png?width=961&height=1280",
    ],
  },
  {
    title: "PHOTOGRAPHY",
    description:
      "Our Collaborative Packages are built for efficiency, creativity, and impact—offering bundled solutions that bring together the best of what Now On Media offers.",
    images: [
      "https://framerusercontent.com/images/ffmMjR2uOi32SnCFoB5E3ScFfY.png?width=961&height=1280",
      "https://framerusercontent.com/images/3mmoxyWC4HxTtwQQWUTNboib7Kc.png?width=961&height=1280",
      "https://framerusercontent.com/images/qMn5F3LrWKt8I1ebRkNcnDTg0.png?width=961&height=1280",
    ],
  },
];

interface StudioProject {
  id: string;
  title: string;
  description: string;
  image: string;
  logo: string;
  link: string;
}

const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: "find-your-alpha",
    title: "Find Your Alpha – Studio Brand Film",
    description:
      "A cinematic studio production celebrating confidence and creative self-expression.",
    image:
      "https://framerusercontent.com/images/IH2sMYEDfsEBJxb9dRYm7lzP8k.jpg?width=8933&height=6254",
    logo: "https://framerusercontent.com/images/PnnSfq34cj3XIQaWi1Cc6kTjE.png?width=654&height=235",
    link: "/our-projects/find-your-alpha-studio-brand-film",
  },
  {
    id: "kay-show",
    title: "Kay Show – Branded Talk Series Production",
    description:
      "A refined talk show production built around personality, storytelling, and premium visuals.",
    image:
      "https://framerusercontent.com/images/G0Edzq54tV10GWCU22KfEjc.jpg?width=6000&height=3376",
    logo: "https://framerusercontent.com/images/bFZwyGrW3V8662xnJQMNko1tQg.jpeg?width=500&height=500",
    link: "/our-projects/kay-show-branded-talk-series-production",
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

const STUDIO_PROCESS_STEPS: WorkStep[] = [
  {
    initials: "D&B",
    number: "01",
    title: "Discovery & Booking",
    description:
      "We align on your project needs, goals, preferred setups and schedule. Choose a simple rental or a full creative package, no guesswork, just clarity from day one.",
    hoverCardClass: "hover:bg-brand-green",
    initialsHoverClass: "group-hover:text-black",
    numberHoverClass: "group-hover:text-black/60",
    titleHoverClass: "group-hover:text-black",
    descHoverClass: "group-hover:text-black/85",
  },
  {
    initials: "S&S",
    number: "02",
    title: "Studio Prep & Setup",
    description:
      "Before you arrive, we get everything ready. Lighting, sound, cameras and backdrops are prepped based on your creative direction and shoot plan.",
    hoverCardClass: "hover:bg-brand-purple",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "PD",
    number: "03",
    title: "Production Day",
    description:
      "Walk in and create. Our team supports you with live direction, camera ops, podcast tech and on-set assistance, so you can focus on the content.",
    hoverCardClass: "hover:bg-brand-black",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "P&D",
    number: "04",
    title: "Post-Production & Delivery",
    description:
      "Need editing, motion graphics or mastering? We handle post in-house and deliver clean, ready-to-use content on your preferred platforms.",
    hoverCardClass: "",
    initialsHoverClass: "",
    numberHoverClass: "",
    titleHoverClass: "",
    descHoverClass: "",
  },
];

const StudioProjectCard: React.FC<{ project: StudioProject; index: number }> = ({
  project,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="sticky top-20 sm:top-24 w-full h-[75vh] sm:h-[85vh] lg:h-[90vh] min-h-120 max-h-200 rounded-none overflow-hidden border border-black/10 shadow-2xl bg-neutral-900 group cursor-pointer"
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
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/25 transition-opacity duration-500 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-60 sm:opacity-0"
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

interface FeatureTextTileProps {
  text: string;
  variant: "green" | "white";
  colSpanClass?: string;
}

const FeatureTextTile: React.FC<FeatureTextTileProps> = ({
  text,
  variant,
  colSpanClass = "",
}) => {
  const bgClass =
    variant === "green"
      ? "bg-brand-green text-black"
      : "bg-white text-black";

  return (
    <a
      href="https://calendly.com/digital-nowon/studio-session"
      target="_blank"
      rel="noreferrer"
      className={`group relative ${bgClass} ${colSpanClass} p-6 sm:p-8 flex flex-col justify-between min-h-56 sm:min-h-64 transition-opacity hover:opacity-95`}
    >
      <div className="flex justify-end">
        <span className="w-7 h-7 rounded-full border border-black/25 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
      <p className="font-gobold font-bold uppercase text-xl sm:text-2xl md:text-[26px] leading-[1.02] tracking-tight text-left">
        {text}
      </p>
    </a>
  );
};

const StudioPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Now On Studios | Podcast, Video & Photography Studio Rental in Lagos"
        description="Plug-and-create production studio in Gbagada, Lagos with controlled acoustics, professional lighting, multi-camera podcast rigs, photography backdrops, and live streaming."
        keywords="studio rental Lagos, podcast studio Gbagada Lagos, photography studio Lagos, video production studio Nigeria, multi-camera podcast recording"
        canonicalPath="/studio"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Now On Studios",
          provider: { "@type": "LocalBusiness", name: "Now On Media", address: "33 Oguntona Crescent, Gbagada, Lagos" },
          areaServed: "Lagos, Nigeria",
          serviceType: "Studio Rental, Podcast Production, Photography Studio",
        }}
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            1. HERO SECTION (BRAND PURPLE + 3-PHOTO STUDIO COLLAGE)
            ======================================================== */}
        <section className="relative w-full bg-brand-purple text-white pt-32 sm:pt-36 lg:pt-44 pb-12 sm:pb-16 overflow-hidden">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 mb-12 sm:mb-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-14">
              {/* Left Column */}
              <div className="flex flex-col items-start text-left max-w-2xl">
                <SectionBadge label="NOW ON STUDIOS" shadowColor="#69CC33" />

                <h1 className="heading-h1 text-white text-left">
                  Where Ideas Come to Life in Full Color and Clean Sound
                </h1>

                <div className="mt-8">
                  <SplitCtaButton
                    label="BOOK STUDIO SESSION"
                    href="https://calendly.com/digital-nowon/studio-session"
                    variant="light"
                    size="md"
                  />
                </div>
              </div>

              {/* Right Column Copy */}
              <p className="text-white/90 body-lead max-w-md text-left lg:pb-2">
                Our studio is dedicated creative space designed for creators,
                brands involved in either visual or audio production. Whether
                you&apos;re recording a podcast, launching a product shoot or
                filming your next campaign, we provide the space, tools and team
                to make it happen.
              </p>
            </div>
          </div>

          {/* 3-Photo Studio Collage */}
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Left Large Photo */}
              <div className="md:col-span-7 aspect-4/3 md:aspect-auto md:h-115 lg:h-130 overflow-hidden bg-neutral-900">
                <img
                  src="https://framerusercontent.com/images/018g41VyJ8Qo5H1ZmUg7SMTKGP8.png?width=1291&height=875"
                  alt="Now On Studios production set"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right 2 Stacked Photos */}
              <div className="md:col-span-5 grid grid-cols-1 gap-4 md:h-115 lg:h-130">
                <div className="overflow-hidden bg-neutral-900 h-56 md:h-full">
                  <img
                    src="https://framerusercontent.com/images/6zMR0J4eel97fvAUDAfoibZZxs.jpg?width=6000&height=3368"
                    alt="Studio podcast microphone"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden bg-neutral-900 h-56 md:h-full">
                  <img
                    src="https://framerusercontent.com/images/tFR5QzPbVT8sbKJgp4lc3qBmFBw.jpg?width=6000&height=3376"
                    alt="Studio creator session"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            2. INTRO SECTION ("A PLUG-AND-CREATE STUDIO...")
            ======================================================== */}
        <section className="w-full bg-white text-black py-16 sm:py-24 lg:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">
            {/* Left Tilted Polaroid */}
            <div className="shrink-0">
              <div className="w-56 sm:w-64 md:w-72 bg-white p-3 pb-7 shadow-xl border border-neutral-200 -rotate-6 transition-transform duration-300 hover:-rotate-2">
                <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                  <img
                    src="https://framerusercontent.com/images/0jsLtTuP17BggAlY8UFUKpinQhw.png?width=1266&height=870"
                    alt="Our Studio polaroid"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-hand text-neutral-700 text-lg tracking-wide">
                  Our Studio
                </p>
              </div>
            </div>

            {/* Right Copy */}
            <div className="max-w-2xl text-left">
              <h2 className="heading-h2 text-black">
                A Plug-and-Create Studio for Brands, Creators and Production Teams
              </h2>
              <p className="mt-5 text-neutral-700 body-lead">
                Our studio is designed to support fast, high-quality content
                production. From customizable sets to professional lighting and
                multi-camera podcast rigs, everything you need is ready to go.
              </p>
              <p className="mt-4 text-neutral-700 body-lead">
                Whether you&apos;re working solo, bringing a full crew or need a
                full-service team from concept to final edit — Now-On Studios is
                ready.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. STUDIO BENEFITS (DARK SECTION, 2x2 GRID WITH 3-IMAGE STRIPS)
            ======================================================== */}
        <section className="w-full bg-brand-black text-white py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="STUDIO BENEFITS" shadowColor="#69CC33" />
              <h2 className="heading-h2 text-white">
                Studio Ready for Any Story You Want to Tell
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/15">
              {STUDIO_BENEFITS.map((item) => (
                <div
                  key={item.title}
                  className="border-r border-b border-white/15 p-8 sm:p-10 lg:p-12 flex flex-col justify-between text-left"
                >
                  <div>
                    <h3 className="heading-h3 text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-neutral-300 body-text">
                      {item.description}
                    </p>
                  </div>

                  {/* 3-Image Strip */}
                  <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {item.images.map((imgUrl, idx) => (
                      <div
                        key={idx}
                        className="aspect-3/4 overflow-hidden bg-neutral-900"
                      >
                        <img
                          src={imgUrl}
                          alt={`${item.title} ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. PROJECTS TICKER (LIGHT)
            ======================================================== */}
        <SectionHeader title="PROJECTS" theme="light" />

        {/* ========================================================
            5. STUDIO PROJECTS ("SOME OF THE BRANDS WE'VE ACTIVATED")
            ======================================================== */}
        <section className="w-full bg-white text-black py-20 sm:py-28 relative">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="STUDIO PROJECTS" shadowColor="#663366" />
              <h2 className="heading-h2 text-black">
                Some of the Brands We&apos;ve Activated
              </h2>
              <div className="mt-6">
                <SplitCtaButton
                  label="VIEW ALL OUR PROJECTS"
                  href="/#portfolio-section"
                  variant="dark"
                  size="md"
                />
              </div>
            </div>

            <div className="flex flex-col gap-12 sm:gap-16">
              {STUDIO_PROJECTS.map((project, idx) => (
                <StudioProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            6. HOW WE WORK ("STUDIO SESSIONS THAT FEEL SEAMLESS")
            ======================================================== */}
        <section className="w-full bg-white text-black pb-20 sm:pb-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="HOW WE WORK" shadowColor="#663366" />
              <h2 className="heading-h2 text-black">
                Studio Sessions That Feel Seamless
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-200">
              {STUDIO_PROCESS_STEPS.map((step) => (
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
            7. THE STUDIO TICKER (DARK)
            ======================================================== */}
        <SectionHeader title="THE STUDIO" theme="dark" />

        {/* ========================================================
            8. STUDIO FEATURES ("BUILT FOR EFFICIENCY, ENGINEERED FOR COMFORT")
            ======================================================== */}
        <section className="w-full bg-brand-black text-white py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="STUDIO FEATURES" shadowColor="#69CC33" />
              <h2 className="heading-h2 text-white">
                Built for Efficiency, Engineered for Comfort
              </h2>
            </div>

            {/* 4-Column Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-white/10">
              {/* Row 1 */}
              <FeatureTextTile
                text="Controlled acoustics and professional lighting"
                variant="green"
              />
              <div className="lg:col-span-2 min-h-56 sm:min-h-64 overflow-hidden bg-neutral-900">
                <img
                  src="https://framerusercontent.com/images/xFpZV64qk02HBHzNeMFFtanRo.png?width=1567&height=877"
                  alt="Studio set with red chairs"
                  className="w-full h-full object-cover"
                />
              </div>
              <FeatureTextTile
                text="Backdrops including seamless paper, muslin and custom textures"
                variant="green"
              />

              {/* Row 2 */}
              <FeatureTextTile
                text="Podcasting gear with video and audio options"
                variant="white"
                colSpanClass="lg:col-span-2"
              />
              <div className="lg:col-span-2 min-h-56 sm:min-h-64 overflow-hidden bg-neutral-900">
                <img
                  src="https://framerusercontent.com/images/2PuHDmtblcPoRsnq9bX2JDYleGQ.png?width=1569&height=879"
                  alt="Studio lounge set"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Row 3 */}
              <div className="lg:col-span-2 min-h-56 sm:min-h-64 overflow-hidden bg-neutral-900">
                <img
                  src="https://framerusercontent.com/images/SbA90R8OephbrvmQMByy72DWZE.png?width=1232&height=877"
                  alt="Multi-camera switcher"
                  className="w-full h-full object-cover"
                />
              </div>
              <FeatureTextTile
                text="Multi-camera switching for live or recorded formats"
                variant="green"
              />
              <FeatureTextTile
                text="Podcasting gear with video and audio options"
                variant="white"
              />

              {/* Row 4 */}
              <FeatureTextTile
                text="Internet-ready for livestreams and remote recordings"
                variant="green"
              />
              <FeatureTextTile
                text="Controlled acoustics and professional lighting"
                variant="white"
              />
              <div className="lg:col-span-2 min-h-56 sm:min-h-64 overflow-hidden bg-neutral-900">
                <img
                  src="https://framerusercontent.com/images/5VIyC93TskCVrHKHEdmXjogs.jpg?width=1670&height=1336"
                  alt="Cinema camera and lighting rig"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            9. SHARED BOTTOM SECTIONS
            ======================================================== */}
        <PreFooterCta
          title="NEED A STUDIO THAT FITS INTO YOUR WORKFLOW?"
          subtitle="Whether you’re producing weekly content, launching a new product or just need a polished space to create — we’re here to help you shoot smarter, sound better and deliver faster."
        />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default StudioPage;
