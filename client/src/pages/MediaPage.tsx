import React, { useEffect, useState } from "react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import SectionHeader from "../ui/SectionHeader";
import SplitCtaButton from "../ui/SplitCtaButton";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const FILMSTRIP_IMAGES = [
  "https://framerusercontent.com/images/NlgTY9JfkaKm26HGvuxWPAoE.jpg?width=1200&height=801",
  "https://framerusercontent.com/images/DqugrJkDpmvdBW56okJv2l3RH8.jpg?width=2101&height=1577",
  "https://framerusercontent.com/images/Raq73mqjt8kUaMpZcCPyBOdndEw.jpg?width=1573&height=1258",
  "https://framerusercontent.com/images/L7TwzJwQBjJaLAlBCjOiFyxPgg.jpg?width=6000&height=3368",
  "https://framerusercontent.com/images/f7RhuVTHIvUSN41vtJAzhPLf0xE.jpg?width=1242&height=651",
  "https://framerusercontent.com/images/vchISP9q7myGLFCK5lHLugHeHM.jpg?width=2736&height=1824",
  "https://framerusercontent.com/images/I5fSpErlVxJUzP3cKyG5MRV5RRk.png?width=1908&height=1072",
  "https://framerusercontent.com/images/LNMUt3wLfKez3Wn8JDKnkrTJSY.jpg?width=4240&height=2827",
];

interface CapabilityItem {
  title: string;
  description: string;
  image: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    title: "DOCUMENTARY",
    description:
      "We are able to research stories and blend together with cinematic story telling, showcasing real world facts into a compelling narrative.",
    image:
      "https://framerusercontent.com/images/i2f3Vf4torl4OmSXR9PIBBJfqn4.jpg?width=3840&height=2160",
  },
  {
    title: "REALITY TV",
    description:
      "Reality TV is our specialty, we have created and filmed numerous formats that have gone on to captivate audiences both locally and internationally and birthed stars in music, TV and much more.",
    image:
      "https://framerusercontent.com/images/nK5fJfnwKmss5wR7DGDDefvts.jpeg?width=1070&height=1080",
  },
  {
    title: "MOTION GRAPHICS & ANIMATION",
    description:
      "From explainers and title sequences to logo reveals and 3D animations, we simplify complex ideas with movement, color, and clarity.",
    image:
      "https://framerusercontent.com/images/erKglD4JWiLAmbB4mMJRf9oRVY.png?width=1403&height=786",
  },
  {
    title: "CORPORATE VIDEOS",
    description:
      "With deep research we are able to shift focus from dry corporate jargons towards human-angle story telling. Showing impact and emotion to your target audience.",
    image:
      "https://framerusercontent.com/images/jWksMuseUpLg08XGSN9qTILogA.png?width=1921&height=1076",
  },
  {
    title: "LIVE EVENT COVERAGE",
    description:
      "We film your events like they matter, from conferences to award ceremonies, with dynamic edits, multi-camera coverage and technical direction. We cover on-site and stream for hybrid events.",
    image:
      "https://framerusercontent.com/images/cWaYK3U9dGJGAfsZBVIbWXGrj0.jpg?width=8192&height=5464",
  },
  {
    title: "COMMERCIALS",
    description:
      "From conceptualisation to producing and delivering world standard commercials, we capture every frame to perfection, delivering cinematic, platform-ready final cuts.",
    image:
      "https://framerusercontent.com/images/y0aPIOBBt453MGyZeGZlejvk88.png?width=1677&height=879",
  },
];

interface ProcessStep {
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

const PROCESS_STEPS: ProcessStep[] = [
  {
    initials: "CB",
    number: "01",
    title: "Creative Briefing",
    description:
      "We start with clarity, aligning on your project goals, messaging, audience, and tone. This step ensures every frame has direction and purpose.",
    hoverCardClass: "hover:bg-brand-green",
    initialsHoverClass: "group-hover:text-black",
    numberHoverClass: "group-hover:text-black/60",
    titleHoverClass: "group-hover:text-black",
    descHoverClass: "group-hover:text-black/85",
  },
  {
    initials: "PP",
    number: "02",
    title: "Pre-Production",
    description:
      "We build the foundation, scripting, storyboarding, location scouting, casting, and scheduling. You get a clear roadmap, no surprises, just strategy.",
    hoverCardClass: "hover:bg-brand-purple",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "PR",
    number: "03",
    title: "Production",
    description:
      "Lights, camera, action, our team handles shooting with precision, creativity, and control. Every frame is captured with your brand’s vision in mind.",
    hoverCardClass: "hover:bg-brand-black",
    initialsHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    initials: "PP",
    number: "04",
    title: "Post-Production",
    description:
      "This is where it all comes together, expert editing, sound design, motion graphics, and color grading. Delivery includes optimized versions for every platform.",
    hoverCardClass: "",
    initialsHoverClass: "",
    numberHoverClass: "",
    titleHoverClass: "",
    descHoverClass: "",
  },
];

interface MediaProject {
  id: string;
  title: string;
  description: string;
  image: string;
  logo: string;
  link: string;
}

const MEDIA_PROJECTS: MediaProject[] = [
  {
    id: "q21",
    title: "Q21 – Final Watch Party",
    description:
      "A large-scale experiential production built around live viewing and audience engagement.",
    image:
      "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png?width=1920&height=1078",
    logo: "https://framerusercontent.com/images/y5qvi2VtBpjYu17TE8M9FxxhSgQ.jpg?width=226&height=223",
    link: "/our-projects/q21-final-watch-party-production",
  },
  {
    id: "nivea-lfw",
    title: "Nivea x Lagos Fashion Week",
    description:
      "One of the project we look fondly is Nivea's Lagos Fashion Week content creation.",
    image:
      "https://framerusercontent.com/images/x8vvGXGgyMMEBZ7v3y8XeiZa4I.jpg?width=6000&height=3885",
    logo: "https://framerusercontent.com/images/X1p65zKUsodsOQNioL4gz3ak48.png?width=3840&height=2160",
    link: "/our-projects/nivea-x-lagos-fashion-week",
  },
  {
    id: "schweppes",
    title: "Schweppes – Smoky Black Commercial",
    description:
      "A bold lifestyle commercial crafted to position Schweppes as a premium choice.",
    image:
      "https://framerusercontent.com/images/QwC3gcCXvupjtK82KNBS1B8k1rI.jpg?width=1200&height=801",
    logo: "https://framerusercontent.com/images/PecfWyIKOsBiPqxCG6JXsGv0BU.png?width=1080&height=1080",
    link: "/our-projects/schweppes-smoky-black-commercial",
  },
  {
    id: "maltina",
    title: "Maltina Nourishment Tour Kano Edition",
    description:
      "A Multi city school experiential production built around live science experiments to secondary school students.",
    image:
      "https://framerusercontent.com/images/kQ7e6a0riMvvBr65VLxzGVZUODA.png?width=1575&height=727",
    logo: "https://framerusercontent.com/images/WvNaeM24q6djNJVy5nRSgIzU8I.png?width=2705&height=2056",
    link: "/our-projects/maltina-nourishment-tour-kano-edition",
  },
  {
    id: "highlife-fest",
    title: "Highlife Fest",
    description:
      "We captured NIVEA’s post-lockdown community outreach across Lagos creating vibrant social content that amplified the campaign online and helped the activation win the 2021 EXMAN Grand Prix.",
    image:
      "https://framerusercontent.com/images/o8gu2l4CntiRXmVTTH6YQy60e8.webp?width=1070&height=1080",
    logo: "https://framerusercontent.com/images/tXUiEVt76JWgYzUjRXVtpC9WYyY.webp?width=400&height=274",
    link: "/our-projects/highlife-fest",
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

const MediaProjectCard: React.FC<{ project: MediaProject; index: number }> = ({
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
        {/* Top-Left: Client Logo */}
        <div className="flex items-start justify-start">
          <div className="bg-black/60 backdrop-blur-xs p-2 sm:p-3 border border-white/20 rounded-none inline-block">
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              className="h-10 sm:h-14 w-auto object-contain max-w-40"
            />
          </div>
        </div>

        {/* Bottom-Left: Title, Description & CTA */}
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

const MediaPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Now On Media | TV Commercials, Documentaries & Video Production"
        description="Flagship production house in Lagos, Nigeria specializing in TV commercials, documentaries, reality TV, corporate videos, motion graphics, and live event coverage."
        keywords="video production Lagos, TV commercial production Nigeria, documentary filmmakers Lagos, reality TV production Nigeria, corporate video agency, motion graphics Lagos"
        canonicalPath="/media"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Now On Media Production",
          provider: { "@type": "Organization", name: "Now On Media" },
          areaServed: "Nigeria",
          serviceType: "Video Production, TV Commercials, Documentaries, Live Event Coverage",
        }}
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            1. HERO SECTION (GREEN BACKGROUND + FILMSTRIP MARQUEE)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-44 pb-8 sm:pb-12 overflow-hidden">
          {/* Framer Background Texture */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://framerusercontent.com/images/Kp643Cj78x7Vvc3cwnkfGzwjVEQ.png?width=1440&height=1280"
              alt=""
              className="w-full h-full object-cover object-top opacity-95"
            />
          </div>

          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-start text-left mb-14 sm:mb-16">
            <SectionBadge label="NOW ON MEDIA" shadowColor="#663366" />

            <h1 className="heading-h1 text-black max-w-4xl text-left">
              PROFESSIONAL VISUALS.
              <br />
              COMPELLING NARRATIVES.
              <br />
              CONTENT THAT PERFORMS.
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <SplitCtaButton
                label="SEE OUR WORK"
                href="#media-projects"
                variant="dark"
                size="md"
              />
              <SplitCtaButton
                label="BOOK DISCOVERY CALL"
                href="https://calendly.com/digital-nowon/studio-session"
                variant="light"
                size="md"
              />
            </div>
          </div>

          {/* Filmstrip Reel Marquee */}
          <div className="relative z-10 w-full bg-black border-y-4 border-black">
            <FilmSprocketRow />
            <div className="w-full overflow-hidden py-2 bg-black">
              <div
                className="flex w-max items-center animate-marquee"
                style={{ animationDuration: "38s" }}
              >
                {[...FILMSTRIP_IMAGES, ...FILMSTRIP_IMAGES].map((src, idx) => (
                  <div
                    key={idx}
                    className="h-44 sm:h-56 md:h-64 aspect-16/10 shrink-0 mx-1.5 overflow-hidden bg-neutral-900"
                  >
                    <img
                      src={src}
                      alt={`Now On Media production frame ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            <FilmSprocketRow />
          </div>
        </section>

        {/* ========================================================
            2. INTRO SECTION ("THE FLAGSHIP PRODUCTION HOUSE AT NOW ON")
            ======================================================== */}
        <section className="w-full bg-white text-black py-16 sm:py-24 lg:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-16">
            {/* Left Copy */}
            <div className="max-w-2xl text-left">
              <h2 className="heading-h2 text-black">
                The Flagship Production House at Now On
              </h2>
              <p className="mt-5 text-neutral-700 body-lead max-w-xl">
                Whether you&apos;re capturing a product launch or telling your
                company’s origin story, we make it cinematic, strategic, and
                scroll-stopping.
              </p>
            </div>

            {/* Right Tilted Polaroid */}
            <div className="shrink-0">
              <div className="w-56 sm:w-64 md:w-72 bg-white p-3 pb-7 shadow-xl border border-neutral-200 rotate-6 transition-transform duration-300 hover:rotate-2">
                <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                  <img
                    src="https://framerusercontent.com/images/fSgyM4P8Hfc8gURtYr9WKOaKK4.png?width=1327&height=878"
                    alt="Now On Media production memories"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-poppins italic text-neutral-700 text-sm tracking-wide">
                  memories
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            3. WHAT WE STAND ON (DARK SECTION, 2x3 CAPABILITIES GRID)
            ======================================================== */}
        <section className="w-full bg-brand-black text-white py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            {/* Header */}
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16">
              <SectionBadge label="WHAT WE DO" shadowColor="#663366" />
              <h2 className="heading-h2 text-white">
                WHAT WE STAND ON
              </h2>
              <p className="mt-4 text-neutral-300 body-lead max-w-xl">
                From pre- to post, we handle the process, and the pressure.
              </p>
            </div>

            {/* 2x3 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/15">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="border-r border-b border-white/15 p-8 sm:p-10 lg:p-12 flex flex-col justify-between text-left"
                >
                  <div>
                    <h3 className="heading-h3 text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-neutral-300 body-text">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-8 w-full aspect-16/10 overflow-hidden bg-neutral-900 rounded-none">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            4. PRODUCTION WITH PRECISION (WHITE SECTION, 2x2 PROCESS GRID)
            ======================================================== */}
        <section className="w-full bg-white text-black py-20 sm:py-28">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            {/* Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
              <div className="flex flex-col items-start text-left">
                <SectionBadge label="BENEFITS" shadowColor="#663366" />
                <h2 className="heading-h2 text-black">
                  Production with <br className="hidden sm:inline" />
                  Precision
                </h2>
              </div>

              <p className="text-neutral-700 body-lead max-w-md text-left lg:text-right">
                We combine creativity with clarity, working hand-in-hand with
                your team to ensure smooth delivery at every stage.
              </p>
            </div>

            {/* 2x2 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-200">
              {PROCESS_STEPS.map((step) => (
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
            6. PROJECTS WE'VE SWITCHED ON (DARK SECTION, STACKED CARDS)
            ======================================================== */}
        <section
          id="media-projects"
          className="w-full bg-brand-black text-white py-20 sm:py-28 relative"
        >
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            <div className="flex flex-col items-start text-left mb-14 sm:mb-16 max-w-2xl">
              <SectionBadge label="OUR PORTFOLIO" shadowColor="#663366" />
              <h2 className="heading-h2 text-white">
                Projects We’ve <br />
                Switched On
              </h2>
              <p className="mt-4 text-neutral-300 body-lead">
                From Lagos to London, our productions have aired on TV, gone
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
              {MEDIA_PROJECTS.map((project, idx) => (
                <MediaProjectCard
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
        <PreFooterCta />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default MediaPage;
