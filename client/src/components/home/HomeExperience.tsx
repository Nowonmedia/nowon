import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";
import SplitCtaButton from "../../ui/SplitCtaButton";

interface HomeExperienceProps {
  logoSrc?: string;
  videoSrc?: string;
  onExplore?: () => void;
}

const HomeExperience: React.FC<HomeExperienceProps> = ({
  logoSrc = "/logo-white.webp",
  videoSrc = "/hero-video.mp4",
  onExplore,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loadProgress, setLoadProgress] = useState<25 | 50 | 75 | 100>(25);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t50 = window.setTimeout(() => setLoadProgress(50), 650);
    const t75 = window.setTimeout(() => setLoadProgress(75), 1300);
    const t100 = window.setTimeout(() => {
      setLoadProgress(100);
    }, 1950);
    const tDone = window.setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    return () => {
      window.clearTimeout(t50);
      window.clearTimeout(t75);
      window.clearTimeout(t100);
      window.clearTimeout(tDone);
    };
  }, []);

  const handleScrollDown = () => {
    if (onExplore) {
      onExplore();
      return;
    }
    const nextSection = document.getElementById("about-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full h-screen min-h-160 overflow-hidden bg-brand-black select-none">
      {/* ========================================================
          STAGE 1: BRAND CURTAIN OVERLAY
          ======================================================== */}
      <AnimatePresence>
        {!isOpen && (
          <motion.section
            key="intro-overlay"
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: {
                duration: 0.95,
                ease: [0.76, 0, 0.24, 1], // Framer expo-like release curve
              },
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black text-white"
          >
            {/* Top Accent Loading Bar */}
            <motion.div
              className="absolute top-0 left-0 h-2 sm:h-2.5 bg-white shadow-xs"
              initial={{ width: "25%" }}
              animate={{ width: `${loadProgress}%` }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            />

            {/* Same Baseline Horizontal Alignment */}
            <div className="w-full max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex items-center justify-between">
              {/* Left Column: Since 2017 */}
              <div className="w-1/4 text-left font-mono text-xs sm:text-sm tracking-[0.25em] text-zinc-300 uppercase select-none">
                <p className="leading-tight">SINCE</p>
                <p className="leading-tight">2017</p>
              </div>

              {/* Center Column: LOADING text -> Logo Trigger + 0.5s Blinking CTA */}
              <div className="flex-1 flex flex-col items-center justify-center min-h-24">
                <AnimatePresence mode="wait">
                  {!isLoaded ? (
                    <motion.span
                      key="loading-indicator"
                      initial={{ opacity: 0.8 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      className="font-mono text-xs sm:text-sm tracking-[0.25em] text-zinc-300 uppercase select-none"
                    >
                      LOADING
                    </motion.span>
                  ) : (
                    <motion.button
                      key="logo-trigger"
                      type="button"
                      onClick={() => setIsOpen(true)}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="group cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95 flex flex-col items-center"
                      aria-label="Click on logo to enter website"
                    >
                      <img
                        src={logoSrc}
                        alt="Now On Media"
                        className="h-10 sm:h-12 md:h-14 w-auto object-contain brightness-100 drop-shadow-md"
                      />

                      <div className="mt-4 flex flex-col items-center text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-400 group-hover:text-white transition-colors duration-200 animate-blink leading-relaxed text-center">
                        <span>CLICK ON</span>
                        <span>LOGO TO OPEN</span>
                      </div>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Column: Status / Counter */}
              <div className="w-1/4 text-right font-mono text-xs sm:text-sm tracking-[0.25em] text-zinc-300 select-none">
                <span>[ {loadProgress} ]</span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ========================================================
          STAGE 2: HERO VIDEO SECTION
          ======================================================== */}
      <div className="relative w-full h-full flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-10">
        {/* Background Looping Video with Dark Vignette Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105 filter brightness-80 contrast-105"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          {/* Tailwind v4 linear gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/50" />
        </div>

        {/* Top Spacer */}
        <div className="relative z-10 w-full" />

        {/* Hero Main Content with Uniform max-w-360 Container */}
        <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto w-full px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-start gap-2 my-auto">
          {/* Main Headline */}
          <h1 className="text-white text-5xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-8xl font-gobold font-semibold uppercase tracking-tight leading-[0.9] text-left drop-shadow-xl">
            A FULL-SERVICE CREATIVE <br />
            MEDIA AGENCY
          </h1>

          {/* Subtext */}
          <p className="text-zinc-200 font-poppins text-sm sm:text-base md:text-lg  leading-relaxed text-left font-normal drop-shadow-md">
            From cinematic videos to digital campaigns and brand experiences, we <br />
            help you create content that connects, engages, and inspires.
          </p>

          {/* Start a Project Split CTA Button - separates on hover! */}
          <div className="mt-2">
            <SplitCtaButton
              label="START A PROJECT"
              href="#contact"
              variant="dark"
            />
          </div>
        </div>

        {/* Bottom Bar: Scroll Indicator (Left) & WhatsApp CTA (Right) */}
        <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto w-full px-8 sm:px-14 lg:px-20 xl:px-28 flex items-center justify-between">
          {/* Two separate elements on the left with thin white layer & bolder text */}
          <div className="flex items-center gap-2.5">
            {/* Left: Down Chevron Icon Pill */}
            <button
              type="button"
              onClick={handleScrollDown}
              className="rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md p-3 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer select-none group"
              aria-label="Scroll down"
            >
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>

            {/* Right: "SCROLL DOWN" Text Pill */}
            <button
              type="button"
              onClick={handleScrollDown}
              className="rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md font-gobold font-bold text-sm sm:text-base tracking-wider px-6 py-2.5 transition-all duration-200 shadow-sm flex items-center justify-center cursor-pointer select-none"
            >
              SCROLL DOWN
            </button>
          </div>

          {/* WhatsApp Floating Button on Bottom Right */}
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomeExperience;
