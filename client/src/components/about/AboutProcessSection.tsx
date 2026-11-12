import React from "react";

const processSteps = [
  {
    code: "R&D",
    number: "— 01",
    title: "Research & Discovery",
    description:
      "We dig deep to understand your brand, audience, and goals, shaping the foundation of our creative direction.",
  },
  {
    code: "D&S",
    number: "— 02",
    title: "Design & Strategy",
    description:
      "We craft content ideas, storyboards, campaign flows, and set the visual tone, with your input every step of the way.",
  },
  {
    code: "E&P",
    number: "— 03",
    title: "Execute & Produce",
    description:
      "From studio shoots to on-site events, we handle everything, scripting, directing, filming, editing, and more.",
  },
  {
    code: "M&O",
    number: "— 04",
    title: "Monitor & Optimize",
    description:
      "We track performance, feedback, and impact, refining assets or advising on distribution as needed.",
  },
];

const AboutProcessSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-black py-20 lg:py-28 overflow-hidden border-t border-neutral-200">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black leading-tight">
            OUR CREATIVE PROCESS
          </h2>
          <p className="mt-4 font-poppins text-neutral-600 text-sm sm:text-base leading-relaxed">
            We keep it clear, collaborative, and results-driven.
          </p>
        </div>

        {/* 2x2 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 max-w-5xl mx-auto">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="border-b border-black/20 pb-8 flex flex-col justify-between"
            >
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-gobold text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wider text-black">
                  {step.code}
                </span>
                <span className="font-gobold text-2xl sm:text-3xl font-bold text-neutral-400">
                  {step.number}
                </span>
              </div>

              <div>
                <h3 className="font-poppins text-lg sm:text-xl font-bold text-black mb-2">
                  {step.title}
                </h3>
                <p className="font-poppins text-sm sm:text-base text-neutral-600 leading-relaxed">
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
