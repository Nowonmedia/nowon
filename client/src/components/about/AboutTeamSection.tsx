import React from "react";
import SplitCtaButton from "../../ui/SplitCtaButton";
import SectionBadge from "../../ui/SectionBadge";

interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "GIDEON FILANI",
    role: "Digital Communication Manager",
    photo: "https://framerusercontent.com/images/iinYRa9QQDJjdOfbriAm4Hir14.png",
  },
  {
    name: "SAMSON AYO AKINJIDE",
    role: "Cinematographer",
    photo: "https://framerusercontent.com/images/qLF8O37UClWOH8iWs9qvkK8Gw.png",
  },
  {
    name: "OYEDEPO MAYOWA",
    role: "Equipment / Studio Manager",
    photo: "https://framerusercontent.com/images/SzSEwKN8geTO8eMaHsdetIKIBlw.png",
  },
  {
    name: "BUSARI IBRAHIM",
    role: "Senior Editor",
    photo: "https://framerusercontent.com/images/2X8WOHqgYhe7uqlowzK29yK7Y.png",
  },
  {
    name: "Evans Evanson",
    role: "Graphics Designer",
    photo: "https://framerusercontent.com/images/5TbLCfyE440Nq72EK57sKLcC2k.png",
  },
];

const AboutTeamSection: React.FC = () => {
  return (
    <>
      {/* ========================================================
          PART 1: CREATIVE DIRECTOR SPOTLIGHT (DARK BACKGROUND)
          ======================================================== */}
      <section className="relative w-full bg-black text-white py-20 lg:py-28 overflow-hidden">
        <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <SectionBadge label="THE TEAM" shadowColor="#66CC33" />

            <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              MEET THE MINDS BEHIND THE NAME
            </h2>

            <p className="mt-4 font-poppins text-white/70 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              A flexible, cross-functional team of producers, designers, marketers, and strategists, driven by purpose and precision.
            </p>
          </div>

          {/* David Musa Feature */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Overlapping Photos with Green Circle Graphic */}
            <div className="md:col-span-6 flex justify-center relative">
              <div className="relative w-72 sm:w-80 h-80 sm:h-96">
                {/* Secondary tilted photo behind */}
                <div className="absolute top-2 right-2 w-56 sm:w-64 h-64 sm:h-76 border-2 border-white/20 overflow-hidden shadow-2xl transform rotate-6 bg-neutral-900">
                  <img
                    src="https://framerusercontent.com/images/n3c5N7vuvkf0iGoZg5MLYYQsQ0.png"
                    alt="David Musa behind the scenes"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>

                {/* Main front photo with neon green circle */}
                <div className="absolute bottom-0 left-0 w-60 sm:w-72 h-72 sm:h-84 border-2 border-white bg-neutral-950 shadow-2xl p-4 flex items-center justify-center overflow-hidden">
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-brand-green absolute" />
                  <img
                    src="https://framerusercontent.com/images/biT9UA3R6RVZfRRtZOXRfkD1eJs.png"
                    alt="David Musa - Creative Director"
                    className="relative z-10 w-full h-full object-contain grayscale"
                  />
                </div>
              </div>
            </div>

            {/* Right: Bio & Info */}
            <div className="md:col-span-6 flex flex-col items-start">
              <span className="font-poppins text-xs sm:text-sm font-semibold uppercase tracking-widest text-brand-green mb-2">
                Creative Director
              </span>
              <h3 className="font-gobold text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-white tracking-tight leading-none mb-4">
                DAVID MUSA
              </h3>
              <p className="font-poppins text-white/80 text-sm sm:text-base leading-relaxed mb-8">
                David leads the creative vision across projects, ensuring every concept is bold, strategic, and story-driven. He turns ideas into narratives that connect and convert.
              </p>
              <SplitCtaButton
                label="LINKEDIN"
                href="https://linkedin.com"
                variant="light"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          PART 2: THE REST OF THE TEAM (WHITE BACKGROUND)
          ======================================================== */}
      <section className="relative w-full bg-white text-black py-20 lg:py-28 overflow-hidden border-t border-neutral-200">
        <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <SectionBadge label="THE TEAM" shadowColor="#663366" />

            <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black leading-tight">
              THE REST OF THE TEAM
            </h2>
          </div>

          {/* Team Grid: 3 on row 1, 2 on row 2 */}
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 lg:gap-12">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[280px] md:w-[300px] flex flex-col items-center text-center"
              >
                {/* Square Frame with Green Circle Graphic */}
                <div className="w-full aspect-square border-2 border-black bg-white flex items-center justify-center p-4 shadow-[6px_6px_0px_#000000] relative overflow-hidden group">
                  <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-brand-green absolute transition-transform duration-300 group-hover:scale-110" />
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="relative z-10 w-full h-full object-contain grayscale"
                  />
                </div>

                {/* Role & Name */}
                <span className="mt-4 font-poppins text-xs text-neutral-600 font-medium">
                  {member.role}
                </span>
                <h4 className="mt-1 font-gobold text-xl sm:text-2xl font-bold uppercase text-black tracking-wide">
                  {member.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutTeamSection;
