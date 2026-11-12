import React, { useRef } from "react";
import { motion } from "motion/react";
import SplitCtaButton from "../ui/SplitCtaButton";
import SectionBadge from "../ui/SectionBadge";

interface DraggablePolaroid {
  id: string;
  caption: string;
  image: string;
  alt: string;
  positionClass: string;
  rotate: number;
  zIndex: number;
}

const DRAGGABLE_POLAROIDS: DraggablePolaroid[] = [
  {
    id: "videography",
    caption: "Videography",
    image:
      "https://framerusercontent.com/images/upv7oIdfflfrmnfdiS2qwraY.jpg?scale-down-to=1024",
    alt: "Videography set crew",
    // Farthest left: touches left side edge, floats above bottom
    positionClass:
      "left-[-18px] sm:left-[-12px] bottom-16 sm:bottom-20 md:bottom-24",
    rotate: -12,
    zIndex: 10,
  },
  {
    id: "livestreaming",
    caption: "Livestreaming",
    image:
      "https://framerusercontent.com/images/5QP4OTmqnzRB1Yzp9DUSt5SHmU.jpg?scale-down-to=1024",
    alt: "Live production mixer setup",
    // 2nd from left: touches bottom edge
    positionClass: "left-[5%] sm:left-[7%] md:left-[8%] -bottom-3 sm:-bottom-4",
    rotate: -2,
    zIndex: 20,
  },
  {
    id: "social-media",
    caption: "Social Media Management",
    image:
      "https://framerusercontent.com/images/OtwN7HwyZ0kCjqkcmcbPjyMoT44.jpg?scale-down-to=1024",
    alt: "Social media campaign visual",
    // 3rd from left (center-left): touches bottom edge
    positionClass:
      "left-[25%] sm:left-[26%] md:left-[27%] -bottom-8 sm:-bottom-10",
    rotate: -9,
    zIndex: 15,
  },
  {
    id: "radio",
    caption: "Radio",
    image:
      "https://framerusercontent.com/images/GZTM7zCKfyg0vYgfvFa6d5VeLzE.jpg?scale-down-to=1024",
    alt: "Radio and studio audio equipment",
    // 4th from left (center-right): touches bottom edge
    positionClass:
      "right-[24%] sm:right-[26%] md:right-[28%] -bottom-8 sm:-bottom-10",
    rotate: 4,
    zIndex: 15,
  },
  {
    id: "live-events",
    caption: "Live Events",
    image:
      "https://framerusercontent.com/images/epfoymv0Tm73baHebSLDoP1yuz8.jpg?scale-down-to=1024",
    alt: "Live event stage performance",
    // 5th from left (bottom-right): touches bottom edge
    positionClass: "right-[11%] sm:right-[13%] md:right-[14%] -bottom-4 sm:-bottom-5",
    rotate: -10,
    zIndex: 20,
  },
  {
    id: "studio-rental",
    caption: "Studio Rental",
    image:
      "https://framerusercontent.com/images/5Pm62kCOpf50JgX5cr1nQnI5KOk.jpg?scale-down-to=1024",
    alt: "Now On studio setup",
    // Farthest right: touches right side edge, floats above bottom
    positionClass:
      "right-[-14px] sm:right-[-10px] bottom-16 sm:bottom-20 md:bottom-24",
    rotate: 3,
    zIndex: 25,
  },
];

const PreFooterCta: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white text-black pt-16 sm:pt-20 md:pt-24 pb-52 sm:pb-60 md:pb-68 lg:pb-76 overflow-hidden select-none"
    >
      {/* Center Content */}
      <div className="relative z-30 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 pointer-events-none">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
          {/* Badge */}
          <div className="pointer-events-auto">
            <SectionBadge label="WORK WITH US!" shadowColor="#663366" />
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-gobold font-bold uppercase tracking-tight text-black leading-[1.02]">
            Let&rsquo;s Bring Your Story to Life
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-neutral-700 font-poppins text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Whether you&apos;re filming your first company video or launching a
            regional campaign, we&apos;re ready to roll.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
            <SplitCtaButton label="SEND A BRIEF" href="/contact-us" variant="dark" />
            <SplitCtaButton
              label="BOOK DISCOVERY CALL"
              href="https://calendly.com/digital-nowon/studio-session"
              variant="green"
            />
          </div>
        </div>
      </div>

      {/* 6 Draggable Dark-Bordered Polaroids */}
      <div className="hidden md:block">
        {DRAGGABLE_POLAROIDS.map((item) => (
          <motion.div
            key={item.id}
            drag
            dragConstraints={sectionRef}
            dragElastic={0.08}
            dragMomentum={false}
            initial={{ rotate: item.rotate }}
            whileHover={{ scale: 1.03, zIndex: 40 }}
            whileDrag={{ scale: 1.06, zIndex: 50, cursor: "grabbing" }}
            style={{ zIndex: item.zIndex }}
            className={`absolute ${item.positionClass} w-48 lg:w-56 xl:w-64 bg-white p-2 pb-4 border-2 border-black shadow-lg cursor-grab touch-none`}
          >
            <div className="w-full aspect-4/3 overflow-hidden bg-neutral-200 border border-black/15">
              <img
                src={item.image}
                alt={item.alt}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none select-none"
                loading="lazy"
              />
            </div>
            <p className="mt-2 font-hand text-center text-sm lg:text-base text-neutral-900 leading-none">
              {item.caption}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile / Small Tablet Draggable Layout so cards stay neat and readable */}
      <div className="md:hidden mt-10 px-4 grid grid-cols-2 sm:grid-cols-3 gap-3 relative z-20">
        {DRAGGABLE_POLAROIDS.map((item) => (
          <motion.div
            key={`mobile-${item.id}`}
            drag
            dragConstraints={sectionRef}
            dragElastic={0.08}
            dragMomentum={false}
            initial={{ rotate: item.rotate * 0.4 }}
            whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
            className="bg-white p-1.5 pb-3 border-2 border-black shadow-md cursor-grab touch-none"
          >
            <div className="w-full aspect-4/3 overflow-hidden bg-neutral-200">
              <img
                src={item.image}
                alt={item.alt}
                draggable={false}
                className="w-full h-full object-cover pointer-events-none select-none"
                loading="lazy"
              />
            </div>
            <p className="mt-1.5 font-hand text-center text-xs sm:text-sm text-neutral-900 leading-none">
              {item.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PreFooterCta;
