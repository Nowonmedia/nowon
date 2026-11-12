import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import SplitCtaButton from "../../ui/SplitCtaButton";

const SERVICES_LIST = [
  "VIDEO PRODUCTION",
  "PHOTOGRAPHY",
  "MARKETING & MEDIA",
  "STUDIO PRODUCTION",
  "CREATIVE DIRECTION",
];

export interface AboutSectionProps {
  videoSrc?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  videoSrc = "/about-reel.mp4",
}) => {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Slow vertical slide cycling so each title reads cleanly before sliding up
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveServiceIndex((prev) => (prev + 1) % SERVICES_LIST.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Film strip sprocket blocks generator for seamless marquee loop
  const sprockets = Array.from({ length: 36 });

  return (
    <section className="relative w-full bg-white text-brand-black py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Uniform website container with generous side padding */}
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* ========================================================
            PART 1: TWO-COLUMN HEADLINE & OVERVIEW
            ======================================================== */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 xl:gap-28">
          {/* Left Column: Top Button + 3-line Headline matching screenshot */}
          <div className="flex-1 flex flex-col items-start select-none">
            {/* Top Button Badge with Retro Purple Offset Shadow */}
            <div className="mb-5 sm:mb-6">
              <span className="inline-block bg-white text-black font-mono text-lg uppercase px-3 py-2 border border-black shadow-[5px_5px_0px_#663366]">
                ABOUT US
              </span>
            </div>

            {/* 3-Line Headline matching exact screenshot */}
            <h2 className="font-gobold font-bold uppercase tracking-tight text-brand-black text-2xl sm:text-3xl md:text-4xl lg:text-6xl leading-[0.95]">
              {/* Line 1 */}
              <div>WE&apos;RE NOW ON MEDIA,</div>

              {/* Line 2: "A " followed by slow vertical slide-up green service */}
              <div className="flex items-center gap-2 sm:gap-3 overflow-hidden h-[1.12em] my-1 sm:my-1.5">
                <span className="text-brand-black">A</span>
                <div className="relative overflow-hidden h-full flex items-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={SERVICES_LIST[activeServiceIndex]}
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "-105%" }}
                      transition={{
                        duration: 0.95,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                      className="block text-brand-green font-gobold whitespace-nowrap text-2xl sm:text-3xl md:text-4xl lg:text-6xl"
                    >
                      {SERVICES_LIST[activeServiceIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              {/* Line 3 */}
              <div>AGENCY</div>
            </h2>
          </div>

          {/* Right Column: Narrative Copy & Split CTA with generous breathing room */}
          <div className="w-full lg:w-96 xl:w-105 shrink-0 flex flex-col items-start gap-6 pt-2 lg:pt-14">
            <p className="font-poppins text-zinc-600 text-sm sm:text-base leading-relaxed font-normal">
              A strategic creative agency delivering brand development, digital
              marketing, and performance-driven content that translates into
              measurable business growth.
            </p>

            <div>
              <SplitCtaButton
                label="LEARN MORE"
                href="/about-us"
                variant="dark"
              />
            </div>
          </div>
        </div>

        {/* ========================================================
            PART 2: BLACK FILM STRIP VIDEO SHOWCASE
            ======================================================== */}
        <div className="mt-14 sm:mt-18 md:mt-22">
          <div
            onClick={() => setIsVideoModalOpen(true)}
            className="group relative w-full bg-black overflow-hidden cursor-pointer flex flex-col justify-between py-4 sm:py-6"
            role="button"
            tabIndex={0}
            aria-label="Play agency showcase video"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsVideoModalOpen(true);
              }
            }}
          >
            {/* Top Film Broken Lines: sliding left to right with edge padding */}
            <div className="w-full overflow-hidden select-none">
              <div className="animate-film-ltr">
                <div className="flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 shrink-0">
                  {sprockets.map((_, i) => (
                    <span
                      key={`top-a-${i}`}
                      className="w-4 h-6 sm:w-5 sm:h-7 md:w-6 md:h-8 bg-white shrink-0"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 shrink-0" aria-hidden="true">
                  {sprockets.map((_, i) => (
                    <span
                      key={`top-b-${i}`}
                      className="w-4 h-6 sm:w-5 sm:h-7 md:w-6 md:h-8 bg-white shrink-0"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Central Dark Area with Big & Bold Centered Logo */}
            <div className="relative w-full py-16 sm:py-24 md:py-28 px-8 flex items-center justify-center">
              <img
                src="/logo-nowon-media-film.png"
                alt="Now On Media"
                className="h-36 sm:h-52 md:h-64 lg:h-72 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Bottom Film Broken Lines: sliding right to left with edge padding */}
            <div className="w-full overflow-hidden select-none">
              <div className="animate-film-rtl">
                <div className="flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 shrink-0">
                  {sprockets.map((_, i) => (
                    <span
                      key={`bot-a-${i}`}
                      className="w-4 h-6 sm:w-5 sm:h-7 md:w-6 md:h-8 bg-white shrink-0"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 shrink-0" aria-hidden="true">
                  {sprockets.map((_, i) => (
                    <span
                      key={`bot-b-${i}`}
                      className="w-4 h-6 sm:w-5 sm:h-7 md:w-6 md:h-8 bg-white shrink-0"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          VIDEO PLAYER MODAL
          ======================================================== */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsVideoModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/15"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Element */}
              <video
                src={videoSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;
