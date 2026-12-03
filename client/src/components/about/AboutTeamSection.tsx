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
    name: "EVANS EVANSON",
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

            <h2 className="heading-h2 text-white">
              MEET THE MINDS <br /> BEHIND THE NAME
            </h2>

            <p className="mt-4 font-poppins text-white/70 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              A flexible, cross-functional team of producers, designers, marketers, and strategists, driven by purpose and precision.
            </p>
          </div>

          {/* David Musa Feature */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Two Overlapping Polaroids matching screenshot */}
            <div className="lg:col-span-7 flex justify-center items-center py-6">
              <div className="relative w-80 sm:w-96 md:w-105 h-84 sm:h-96 md:h-105 select-none">
                {/* Back Polaroid: David Musa Behind-the-Scenes Photo */}
                <div className="absolute right-0 sm:right-2 top-2 sm:top-4 w-52 sm:w-64 md:w-72 bg-white p-2.5 pb-5 border-2 border-black shadow-2xl transform rotate-14 z-10">
                  <div className="w-full aspect-square overflow-hidden bg-neutral-900 border border-black/15">
                    <img
                      src="https://framerusercontent.com/images/biT9UA3R6RVZfRRtZOXRfkD1eJs.png"
                      alt="David Musa behind the scenes"
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  <p className="mt-2 font-hand text-center text-xs sm:text-sm text-neutral-900 leading-none">
                    Creative Director
                  </p>
                </div>

                {/* Front Polaroid: David Musa with Green Circle Graphic */}
                <div className="absolute left-0 sm:left-2 bottom-0 w-52 sm:w-64 md:w-72 bg-white p-2.5 pb-5 border-2 border-black shadow-2xl transform -rotate-10 z-20">
                  <div className="w-full aspect-square relative flex items-center justify-center overflow-hidden bg-white border border-black/15">
                    <img
                      src="https://framerusercontent.com/images/n3c5N7vuvkf0iGoZg5MLYYQsQ0.png"
                      alt="David Musa - Creative Director"
                      className="relative z-10 w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-2 font-hand text-center text-xs sm:text-sm text-neutral-900 leading-none">
                    Creative Director
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Bio & Info */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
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

            <h2 className="heading-h2 text-black">
              THE REST OF THE TEAM
            </h2>
          </div>

          {/* Team Grid: 3 on row 1, 2 on row 2 */}
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 lg:gap-12">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="w-full sm:w-70 md:w-75 flex flex-col items-center text-center select-none"
              >
                {/* Polaroid Frame without shadows */}
                <div className="w-full bg-white p-2.5 sm:p-3 pb-4 sm:pb-5 border-2 border-black rounded-none shadow-none">
                  <div className="w-full aspect-square relative flex items-center justify-center overflow-hidden bg-white">
                    {/* Member photo already has the pure brand green circle with transparent corners */}
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {/* Position shown on the card itself */}
                  <p className="mt-2.5 font-hand text-xs sm:text-sm text-neutral-900 leading-none">
                    {member.role}
                  </p>
                </div>

                {/* Name underneath */}
                <h4 className="mt-3 font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-wide leading-tight">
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
