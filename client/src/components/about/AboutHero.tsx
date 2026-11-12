import React from "react";
import SectionBadge from "../../ui/SectionBadge";

const AboutHero: React.FC = () => {
  return (
    <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 overflow-hidden">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center text-center">
        {/* Top Brutalist Badge */}
        <SectionBadge label="ABOUT US" shadowColor="#000000" />

        {/* Big Display Headline */}
        <h1 className="font-gobold font-bold uppercase tracking-tight text-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] max-w-5xl mx-auto select-none">
          WE TELL STORIES THAT STICK
        </h1>

        {/* Video Player Card */}
        <div className="mt-12 sm:mt-16 w-full max-w-5xl mx-auto border-2 border-black shadow-[8px_8px_0px_#000000] rounded-none overflow-hidden bg-black aspect-16/9 relative group">
          <video
            src="https://framerusercontent.com/assets/ekcThtAFnEjmDZSSCYd34dF0K6A.mp4"
            poster="https://framerusercontent.com/images/rHkm4WdXFCPsURCVBLBbmekwg.png"
            autoPlay
            loop
            muted
            playsInline
            controls
            className="w-full h-full object-cover rounded-none"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
