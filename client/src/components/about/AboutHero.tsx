import React from "react";
import SectionBadge from "../../ui/SectionBadge";

const AboutHero: React.FC = () => {
  return (
    <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-40 pb-6 overflow-hidden">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center">
        
        <div className="max-w-2xl">
          {/* Top Brutalist Badge */}
          <SectionBadge label="ABOUT US" shadowColor="#000000" />

          {/* Big Display Headline */}
          <h1 className="heading-h1 text-black max-w-5xl mx-auto select-none">
            WE TELL STORIES <br />THAT STICK
          </h1>
        </div>
        
        {/* Video Player Card */}
        <div className="mt-5 sm:mt-9 w-full max-w-5xl mx-auto rounded-none overflow-hidden bg-black aspect-video relative group">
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
