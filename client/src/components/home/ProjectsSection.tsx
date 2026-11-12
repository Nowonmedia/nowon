import React, { useState, useRef } from "react";
import SplitCtaButton from "../../ui/SplitCtaButton";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  video: string;
  logo: string;
  link: string;
}

const projects: ProjectItem[] = [
  {
    id: "q21",
    title: "Q21 – Final Watch Party",
    description:
      "A large-scale experiential production built around live viewing and audience engagement.",
    image: "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png",
    video: "https://framerusercontent.com/assets/S4GhMe09usCoAfcg84gNyt8Cw4.mp4",
    logo: "https://framerusercontent.com/images/y5qvi2VtBpjYu17TE8M9FxxhSgQ.jpg",
    link: "/our-projects/q21-final-watch-party-production",
  },
  {
    id: "nivea",
    title: "Nivea x Lagos Fashion Week",
    description:
      "One of the project we look fondly is Nivea's Lagos Fashion Week content creation.",
    image: "https://framerusercontent.com/images/x8vvGXGgyMMEBZ7v3y8XeiZa4I.jpg",
    video: "https://framerusercontent.com/assets/arjDEkt89xB7ThcrJQcyOOKJCP4.mp4",
    logo: "https://framerusercontent.com/images/X1p65zKUsodsOQNioL4gz3ak48.png",
    link: "/our-projects/nivea-x-lagos-fashion-week",
  },
  {
    id: "alpha",
    title: "Find Your Alpha – Studio Brand Film",
    description:
      "A cinematic studio production celebrating confidence and creative self-expression.",
    image: "https://framerusercontent.com/images/IH2sMYEDfsEBJxb9dRYm7lzP8k.jpg",
    video: "https://framerusercontent.com/assets/arjDEkt89xB7ThcrJQcyOOKJCP4.mp4",
    logo: "https://framerusercontent.com/images/PnnSfq34cj3XIQaWi1Cc6kTjE.png",
    link: "/our-projects/find-your-alpha-studio-brand-film",
  },
  {
    id: "sony",
    title: "Sony FX30 Launch – Experiential Event",
    description:
      "A fully immersive product launch experience showcasing the Sony FX30.",
    image: "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png",
    video: "https://framerusercontent.com/assets/S4GhMe09usCoAfcg84gNyt8Cw4.mp4",
    logo: "https://framerusercontent.com/images/628VK8ILSPJL95C7G6B40qFvdA.jpg",
    link: "/our-projects/sony-fx30-experiential-launch",
  },
];

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({
  project,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setHasPlayed(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // As instructed: "While you remain on the page, the video keeps playing"
  };

  return (
    <div
      className="sticky top-20 sm:top-24 w-full h-[80vh] sm:h-[88vh] lg:h-[92vh] min-h-140 max-h-212.5 rounded-none overflow-hidden border border-black/10 shadow-2xl bg-neutral-900 group cursor-pointer"
      style={{ zIndex: index + 1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Video Thumbnail (Poster) */}
      <img
        src={project.image}
        alt={project.title}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          hasPlayed ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* 2. Video Player: starts playing on hover and keeps playing */}
      <video
        ref={videoRef}
        src={project.video}
        loop
        muted
        playsInline
        preload="metadata"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          hasPlayed ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* 3. Dark Gradient Overlay: fades in on hover */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-black/30 transition-opacity duration-500 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 4. Content Overlay: all aligned to left, fades/slides in on hover */}
      <div
        className={`absolute inset-0 p-6 sm:p-10 lg:p-14 flex flex-col justify-between z-10 transition-all duration-500 ${
          isHovered
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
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

        {/* Bottom-Left: Event Name, Description & Split CTA Button */}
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

const ProjectsSection: React.FC = () => {
  return (
    <section id="portfolio-section" className="w-full bg-white text-black py-20 lg:py-28 relative">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          
          <div className="max-w-2xl flex flex-col gap-4">
            {/* Brutalist Badge */}
            <div className="">
              <span className="inline-block bg-white text-black font-mono text-lg uppercase px-3 py-2 border border-black shadow-[5px_5px_0px_#663366]">
                OUR PORTFOLIO
              </span>
            </div>

            {/* Title with exact typography */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-gobold font-medium uppercase text-black leading-1.05">
              Projects We’ve <br /> Switched On
            </h2>

            {/* Split CTA button */}
            <div className="shrink-0">
              <SplitCtaButton
                label="VIEW ALL OUR PROJECTS"
                href="/our-projects"
                variant="dark"
              />
            </div>            
          </div>

          {/* Subtitle */}
          <p className="mt-4 text-neutral-700 font-poppins text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
            From Lagos to London, our productions have aired on TV, gone viral online, and made lasting impressions across audiences.
          </p>

        </div>

        {/* Stacked Sticky Projects Cards */}
        <div className="flex flex-col gap-12 sm:gap-16">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
