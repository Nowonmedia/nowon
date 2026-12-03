import React from "react";

const metrics = [
  {
    value: "11+",
    label: "Years of Experience",
    hoverClass: "hover:bg-brand-green",
    valueHoverClass: "",
    labelHoverClass: "group-hover:text-black",
  },
  {
    value: "100+",
    label: "Projects Completed",
    hoverClass: "hover:bg-brand-purple",
    valueHoverClass: "group-hover:text-white",
    labelHoverClass: "group-hover:text-white",
  },
  {
    value: "50+",
    label: "Client base",
    hoverClass: "hover:bg-brand-black",
    valueHoverClass: "group-hover:text-white",
    labelHoverClass: "group-hover:text-white",
  },
  {
    value: "8",
    label: "Sectors Served",
    hoverClass: "",
    valueHoverClass: "",
    labelHoverClass: "",
  },
];

const AboutImpactSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-black py-20 lg:py-28 px-8 md:px-16 overflow-hidden">
      {/* Left Floating Polaroid touching the left edge of the section */}
      <div className="hidden lg:block absolute left-0 -translate-x-6 xl:-translate-x-4 top-16 z-10">
        <div className="bg-white p-3 pb-6 border-2 border-black shadow-md rounded-none transform -rotate-12 hover:rotate-0 transition-transform duration-300 w-56 xl:w-64">
          <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
            <img
              src="https://framerusercontent.com/images/RjN0zc6ulURVF9At7RWfwCjsAmk.jpeg"
              alt="LG Mood Up Red Carpet"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 font-hand text-sm text-center text-neutral-800">
            LG Mood Up Red Carpet
          </p>
        </div>
      </div>

      {/* Right Floating Polaroid touching the right edge of the section */}
      <div className="hidden lg:block absolute right-0 translate-x-6 xl:translate-x-4 bottom-32 z-10">
        <div className="bg-white p-3 pb-6 border-2 border-black shadow-md rounded-none transform rotate-8 hover:rotate-0 transition-transform duration-300 w-56 xl:w-64">
          <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
            <img
              src="https://framerusercontent.com/images/Uv7phhLmEyMQxbtr14rd9EjLcM.png"
              alt="Now On Team Behind the Scenes"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 font-hand text-sm text-center text-neutral-800">
            Now On Culture
          </p>
        </div>
      </div>

      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* ========================================================
            PART 1: TURNING IDEAS INTO IMPACT + METRICS
            ======================================================== */}
        <div className="max-w-2xl xl:max-w-3xl mx-auto flex flex-col items-start">
          <h2 className="heading-h2 text-black mb-6">
            TURNING IDEAS INTO <br /> IMPACT
          </h2>

          <div className="space-y-4 font-poppins text-neutral-700 text-sm sm:text-xl leading-relaxed">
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

          {/* Metrics 2x2 Grid with no shadow & custom hover colors */}
          <div className="grid grid-cols-2 gap-px bg-black border-2 border-black mt-10 w-full">
            {metrics.map((item, idx) => (
              <div
                key={idx}
                className={`group bg-white p-6 sm:p-8 flex flex-col justify-center transition-colors duration-200 cursor-default ${item.hoverClass}`}
              >
                <span
                  className={`font-gobold text-4xl sm:text-5xl text-black leading-none transition-colors duration-200 ${item.valueHoverClass}`}
                >
                  {item.value}
                </span>
                <span
                  className={`font-poppins text-xs sm:text-sm text-neutral-600 mt-2 font-medium transition-colors duration-200 ${item.labelHoverClass}`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================
            PART 2: CORE VALUES, VISION & MISSION
            ======================================================== */}
        <div className="max-w-2xl xl:max-w-3xl mx-auto flex flex-col items-start mt-10 md:mt-15">
          <h2 className="heading-h2 text-black mb-6">
            CORE VALUES
          </h2>

          <div className="space-y-4 font-poppins text-neutral-700 text-sm sm:text-xl leading-relaxed">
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
            <div className="p-6 sm:p-8 border border-black/20 bg-neutral-50 ">
              <h3 className="font-gobold text-2xl sm:text-3xl uppercase text-black tracking-wide mb-2">
                OUR VISION
              </h3>
              <p className="font-poppins text-sm sm:text-xl text-neutral-700 leading-relaxed">
                To be the leading creative hub in Africa, where content, culture, and technology come together to shape the stories of tomorrow.
              </p>
            </div>

            <div className="p-6 sm:p-8 border border-black/20 bg-neutral-50 ">
              <h3 className="font-gobold text-2xl sm:text-3xl uppercase text-black tracking-wide mb-2">
                OUR MISSION
              </h3>
              <p className="font-poppins text-sm sm:text-xl text-neutral-700 leading-relaxed">
                To help forward-thinking brands connect, inspire, and grow through bold visual storytelling, strategic execution, and end-to-end creative solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutImpactSection;
