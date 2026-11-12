import React from "react";

const metrics = [
  { value: "11+", label: "Years of Experience" },
  { value: "100+", label: "Projects Completed" },
  { value: "50+", label: "Client base" },
  { value: "8", label: "Sectors Served" },
];

const AboutImpactSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-black py-20 lg:py-28 overflow-hidden">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* ========================================================
            PART 1: TURNING IDEAS INTO IMPACT + METRICS
            ======================================================== */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Floating Polaroid Photo */}
          <div className="hidden lg:flex lg:col-span-3 justify-center items-start pt-12">
            <div className="bg-white p-3 pb-6 border-2 border-black shadow-[6px_6px_0px_#000000] rounded-none transform -rotate-12 hover:rotate-0 transition-transform duration-300 w-64">
              <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                <img
                  src="https://framerusercontent.com/images/RjN0zc6ulURVF9At7RWfwCjsAmk.jpeg"
                  alt="LG Mood Up Red Carpet"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 font-poppins text-xs font-semibold text-center text-neutral-800">
                LG Mood Up Red Carpet
              </p>
            </div>
          </div>

          {/* Center Main Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black leading-[1.02] mb-6">
              TURNING IDEAS INTO IMPACT
            </h2>

            <div className="space-y-4 font-poppins text-neutral-700 text-sm sm:text-base leading-relaxed">
              <p>
                At Now On Media, we turn ideas into powerful visuals that move people and brands forward. From high-end video production to digital marketing, studio content, and live events and experiences — we help you show up at your best, everywhere.
              </p>
              <p>
                Since 2017, we’ve worked with leading local and international brands to create standout content that delivers real results. We’re not just creative — we’re consistent, credible, and committed to quality.
              </p>
              <p>
                Whether it’s a brand ad, a podcast, a campaign rollout or a roadshow, we bring the tools, the team, and the thinking to make it unforgettable.
              </p>
            </div>

            {/* Metrics 2x2 Grid with brutalist borders */}
            <div className="grid grid-cols-2 gap-px bg-black border-2 border-black mt-10 w-full shadow-[5px_5px_0px_#000000]">
              {metrics.map((item, idx) => (
                <div key={idx} className="bg-white p-6 sm:p-8 flex flex-col justify-center">
                  <span className="font-gobold text-4xl sm:text-5xl md:text-6xl font-bold text-black leading-none">
                    {item.value}
                  </span>
                  <span className="font-poppins text-xs sm:text-sm text-neutral-600 mt-2 font-medium">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Space */}
          <div className="hidden lg:block lg:col-span-3" />
        </div>

        {/* ========================================================
            PART 2: CORE VALUES, VISION & MISSION
            ======================================================== */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mt-24 lg:mt-32 pt-16 border-t border-neutral-200">
          {/* Left Space */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Center Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black leading-[1.02] mb-6">
              CORE VALUES
            </h2>

            <div className="space-y-4 font-poppins text-neutral-700 text-sm sm:text-base leading-relaxed">
              <p className="font-semibold text-black">
                NOW ON isn’t just our name — it’s how we show up.
              </p>
              <p>
                <strong className="text-black">NOW :</strong> We act in the moment, with intention and innovation.
              </p>
              <p>
                <strong className="text-black">ON :</strong> We stay switched on — alert, adaptive, and always ahead.
              </p>
              <p>
                With <span className="text-brand-green font-bold">Consistency</span>, <span className="text-brand-purple font-bold">Integrity</span>, <span className="text-brand-orange font-bold">Agility</span> and <span className="text-brand-blue font-bold">Creativity</span> at our core, we bring fresh energy to every story and strategic focus to every campaign.
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div className="mt-10 space-y-6 w-full">
              <div className="p-6 sm:p-8 border-2 border-black bg-neutral-50 shadow-[4px_4px_0px_#66CC33]">
                <h3 className="font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-wide mb-2">
                  OUR VISION
                </h3>
                <p className="font-poppins text-sm sm:text-base text-neutral-700 leading-relaxed">
                  To be the leading creative hub in Africa, where content, culture, and technology come together to shape the stories of tomorrow.
                </p>
              </div>

              <div className="p-6 sm:p-8 border-2 border-black bg-neutral-50 shadow-[4px_4px_0px_#663366]">
                <h3 className="font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-wide mb-2">
                  OUR MISSION
                </h3>
                <p className="font-poppins text-sm sm:text-base text-neutral-700 leading-relaxed">
                  To help forward-thinking brands connect, inspire, and grow through bold visual storytelling, strategic execution, and end-to-end creative solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Right Floating Polaroid Photo */}
          <div className="hidden lg:flex lg:col-span-3 justify-center items-start pt-16">
            <div className="bg-white p-3 pb-6 border-2 border-black shadow-[6px_6px_0px_#000000] rounded-none transform rotate-6 hover:rotate-0 transition-transform duration-300 w-64">
              <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                <img
                  src="https://framerusercontent.com/images/Uv7phhLmEyMQxbtr14rd9EjLcM.png"
                  alt="Now On Team Behind the Scenes"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 font-poppins text-xs font-semibold text-center text-neutral-800">
                Now On Culture
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutImpactSection;
