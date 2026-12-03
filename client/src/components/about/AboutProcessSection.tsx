import React from "react";

const processSteps = [
  {
    code: "R&D",
    number: "— 01",
    title: "Research & Discovery",
    description:
      "We dig deep to understand your brand, audience, and goals, shaping the foundation of our creative direction.",
    hoverCardClass: "hover:bg-brand-green",
    codeHoverClass: "group-hover:text-black",
    numberHoverClass: "group-hover:text-black/60",
    titleHoverClass: "group-hover:text-black",
    descHoverClass: "group-hover:text-black/85",
  },
  {
    code: "D&S",
    number: "— 02",
    title: "Design & Strategy",
    description:
      "We craft content ideas, storyboards, campaign flows, and set the visual tone, with your input every step of the way.",
    hoverCardClass: "hover:bg-brand-purple",
    codeHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    code: "E&P",
    number: "— 03",
    title: "Execute & Produce",
    description:
      "From studio shoots to on-site events, we handle everything, scripting, directing, filming, editing, and more.",
    hoverCardClass: "hover:bg-brand-black",
    codeHoverClass: "group-hover:text-white",
    numberHoverClass: "group-hover:text-white/70",
    titleHoverClass: "group-hover:text-white",
    descHoverClass: "group-hover:text-white/90",
  },
  {
    code: "M&O",
    number: "— 04",
    title: "Monitor & Optimize",
    description:
      "We track performance, feedback, and impact, refining assets or advising on distribution as needed.",
    hoverCardClass: "",
    codeHoverClass: "",
    numberHoverClass: "",
    titleHoverClass: "",
    descHoverClass: "",
  },
];

const AboutProcessSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-black py-20 lg:py-28 overflow-hidden border-neutral-200">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="heading-h2 text-black">
            OUR CREATIVE PROCESS
          </h2>
          <p className="mt-4 font-poppins text-neutral-600 text-md md:text-lg leading-relaxed">
            We keep it clear, collaborative, and results-driven.
          </p>
        </div>

        {/* 2x2 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className={`group border border-black/20 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 cursor-default ${step.hoverCardClass}`}
            >
              <div className="flex items-baseline justify-between mb-4">
                <span
                  className={`font-gobold text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wider text-black transition-colors duration-300 ${step.codeHoverClass}`}
                >
                  {step.code}
                </span>
                <span
                  className={`font-gobold text-2xl sm:text-3xl font-bold text-neutral-400 transition-colors duration-300 ${step.numberHoverClass}`}
                >
                  {step.number}
                </span>
              </div>

              <div>
                <h3
                  className={`font-poppins text-lg sm:text-xl font-bold text-black mb-2 transition-colors duration-300 ${step.titleHoverClass}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`font-poppins text-sm sm:text-base text-neutral-600 leading-relaxed transition-colors duration-300 ${step.descHoverClass}`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutProcessSection;
