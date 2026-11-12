import React from "react";
import SplitCtaButton from "../ui/SplitCtaButton";

const SLIDER_SERVICES = [
  "CINEMATIC STORYTELLING",
  "MARKETING",
  "PODCAST",
  "PRODUCT SHOOTS",
  "VIDEO STRATEGY",
];

const BookCallCta: React.FC = () => {
  const repeatedServices = [...SLIDER_SERVICES, ...SLIDER_SERVICES];

  return (
    <section className="w-full bg-brand-black text-white pt-14 sm:pt-20 pb-8 sm:pb-10 overflow-hidden">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* ========================================================
            1. TOP SLIDER PILL BAR + RIGHT LOGO CAP
            ======================================================== */}
        <div className="flex items-stretch gap-1.5 sm:gap-2 w-full">
          {/* Scrolling Text Pill (rounded left end, flat right end) */}
          <div className="relative flex-1 min-w-0 bg-white text-black h-12 sm:h-14 md:h-16 rounded-l-full rounded-r-none overflow-hidden flex items-center select-none">
            {/* Soft white edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-linear-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-linear-to-l from-white to-transparent z-10" />

            <div
              className="animate-marquee flex items-center whitespace-nowrap"
              style={{ animationDuration: "32s" }}
            >
              {[0, 1].map((track) => (
                <div
                  key={track}
                  aria-hidden={track === 1}
                  className="flex items-center shrink-0"
                >
                  {repeatedServices.map((service, idx) => (
                    <div
                      key={`${track}-${idx}`}
                      className="flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5"
                    >
                      <span className="font-gobold text-base sm:text-2xl md:text-5xl tracking-wider uppercase text-black">
                        {service}
                      </span>
                      <span className="w-4 h-4 bg-black shrink-0" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right Logo Cap (flat left end, rounded right end) */}
          <div className="bg-white h-12 sm:h-14 md:h-16 px-4 sm:px-6 md:px-8 rounded-r-full rounded-l-none flex items-center justify-center shrink-0">
            <img
              src="/logo-brand-mark.png"
              alt="Now On Media"
              className="h-7 sm:h-8 md:h-15 w-auto object-contain"
            />
          </div>
        </div>

        {/* ========================================================
            2. MIDDLE ROW: BOOK A CALL & CTA (LEFT) | 2 STACKED IMAGES (RIGHT)
            ======================================================== */}
        <div className="mt-14 sm:mt-18 md:mt-22 flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-12">
          {/* Left Side */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <h2 className="font-gobold font-bold uppercase tracking-tight text-white text-4xl sm:text-5xl md:text-7xl leading-none">
              BOOK A CALL
            </h2>
            <p className="mt-4 font-poppins text-zinc-300 text-sm sm:text-lg leading-relaxed max-w-md font-normal">
              We&rsquo;re a full-service creative agency helping brands tell
              stories that stick, through cinematic video production, digital
              marketing, branded content, and immersive experiences.
            </p>
            <div className="mt-7">
              <SplitCtaButton
                label="LET'S MAKE IT HAPPEN"
                href="/contact-us"
                variant="light"
                size="md"
              />
            </div>
          </div>

          {/* Right Side: Two Overlapping Stacked Polaroids */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-88 md:w-96 h-68 sm:h-78 md:h-84 select-none">
              {/* Bottom / Back Polaroid: Videography */}
              <div className="absolute right-0 bottom-0 w-44 sm:w-52 bg-white p-2 sm:p-2.5 pb-4 sm:pb-5 border-2 border-black shadow-2xl transform rotate-[7deg] hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 z-10 cursor-pointer">
                <div className="w-full overflow-hidden bg-neutral-200 border border-black/15">
                  <img
                    src="https://framerusercontent.com/images/rx3clmp4uJvIqXSIATzGlqWkO4g.jpg?scale-down-to=1024"
                    alt="Videography"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 font-hand text-center text-sm sm:text-base text-neutral-900 leading-none">
                  Videography
                </p>
              </div>

              {/* Top / Front Polaroid: Photoshoots */}
              <div className="absolute left-0 sm:left-3 top-0 w-44 sm:w-52 md:w-56 bg-white p-2 sm:p-2.5 pb-4 sm:pb-5 border-2 border-black shadow-2xl transform -rotate-[12deg] hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 z-20 cursor-pointer">
                <div className="w-full aspect-4/3 overflow-hidden bg-neutral-200 border border-black/15">
                  <img
                    src="https://framerusercontent.com/images/GeRWv5CybqJ8OM82RBiuWTDLUZk.jpg?scale-down-to=1024"
                    alt="Photoshoots"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 font-hand text-center text-sm sm:text-base text-neutral-900 leading-none">
                  Photoshoots
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. BOTTOM BAR: LEFT TEXT | MIDDLE LINE | RIGHT EMAIL
            ======================================================== */}
        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
          <span className="font-poppins text-zinc-500 text-xs sm:text-sm md:text-base shrink-0">
            or reach out to us at
          </span>
          <div className="w-full sm:w-auto sm:flex-1 h-px bg-white/15" />
          <a
            href="mailto:hello@nowon.media"
            className="font-poppins font-medium text-zinc-300 hover:text-white text-xs sm:text-sm md:text-base transition-colors shrink-0"
          >
            hello@nowon.media
          </a>
        </div>
      </div>
    </section>
  );
};

export default BookCallCta;
