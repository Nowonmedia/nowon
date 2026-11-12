import React from "react";

const pillars = [
  {
    title: "CREATIVITY",
    description:
      "We bring bold ideas to life through visuals that connect and inspire.",
    accent: "#66CC33",
  },
  {
    title: "AGILITY",
    description:
      "Our team adapts fast, scaling up, down, and sideways to meet your goals.",
    accent: "#0388A6",
  },
  {
    title: "INTEGRITY",
    description:
      "Clear process, honest work, and quality you can count on, every time.",
    accent: "#663366",
  },
  {
    title: "RESULTS",
    description:
      "We care about impact, not just output. Your objectives drive our execution.",
    accent: "#F15A24",
  },
];

const behindScenesPhotos = [
  {
    url: "https://framerusercontent.com/images/c7ymP9PtRh4KdG0RM8iOnimFbU.jpeg",
    rotate: -6,
  },
  {
    url: "https://framerusercontent.com/images/RjN0zc6ulURVF9At7RWfwCjsAmk.jpeg",
    rotate: 3,
  },
  {
    url: "https://framerusercontent.com/images/EpH49ZURtk2LBmJOBdHrdTzeyU.jpg",
    rotate: -4,
  },
  {
    url: "https://framerusercontent.com/images/kEsJUdJE6IjAYVbLccpmth0NXc.jpg",
    rotate: 5,
  },
  {
    url: "https://framerusercontent.com/images/tyOYq2DA2gbvUinyBxha7fMVk.jpeg",
    rotate: -3,
  },
  {
    url: "https://framerusercontent.com/images/n0M8B8Il7jbNhkS0NNHpv4m4Z40.jpg",
    rotate: 4,
  },
];

const AboutPillarsSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-black py-20 lg:py-28 overflow-hidden border-t border-neutral-200">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black leading-tight">
            WHAT WE STAND ON
          </h2>
          <p className="mt-4 font-poppins text-neutral-600 text-sm sm:text-base leading-relaxed">
            Our values shape how we work, create, and collaborate. They guide every project, every partnership, and every piece of content. Because great results start with a strong foundation.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="border-2 border-black bg-white p-6 sm:p-8 flex flex-col justify-between shadow-[5px_5px_0px_#000000] rounded-none hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <h3 className="font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-wide">
                  {pillar.title}
                </h3>
                {/* Visual Block Placeholder matching screenshot */}
                <div className="w-full h-40 bg-neutral-200 border border-black/20 my-6" />
                <p className="font-poppins text-neutral-700 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Overlapping Polaroid Photos Track ("behind the scenes") */}
        <div className="mt-20 pt-8 flex items-end justify-center -space-x-3 sm:-space-x-5 lg:-space-x-6 overflow-x-auto pb-6 scrollbar-none">
          {behindScenesPhotos.map((photo, idx) => (
            <div
              key={idx}
              style={{
                transform: `rotate(${photo.rotate}deg)`,
                zIndex: idx + 1,
              }}
              className="bg-white p-2.5 sm:p-3 pb-6 border-2 border-black shadow-lg rounded-none w-44 sm:w-52 md:w-60 shrink-0 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 cursor-pointer select-none"
            >
              <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                <img
                  src={photo.url}
                  alt={`Behind the scenes ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2 font-poppins text-[10px] sm:text-xs text-center text-neutral-600 font-medium tracking-tight">
                behind the scenes
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPillarsSection;
