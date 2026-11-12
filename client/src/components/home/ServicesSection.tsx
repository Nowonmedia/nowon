import React, { useState } from "react";
import { motion } from "motion/react";
import SplitCtaButton from "../../ui/SplitCtaButton";

interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  images: {
    url: string;
    alt: string;
    initialRotate: number;
  }[];
  link: string;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: "media",
    title: "NOW ON MEDIA",
    description:
      "We create bold, purposeful content , across formats and industries. From documentaries to corporate Videos, commercials and campaigns, our work is rooted in creativity and results.",
    images: [
      {
        url: "https://framerusercontent.com/images/hqJLlwoYOqLDGuv4yCPBfhYiQWA.jpg?scale-down-to=1024&width=5472&height=3648",
        alt: "Now On Media Shoot 1",
        initialRotate: -6,
      },
      {
        url: "https://framerusercontent.com/images/tqDSY1PyRqKQuySWZ8kj0obYo.jpg?scale-down-to=1024&width=5912&height=3818",
        alt: "Now On Media Shoot 2",
        initialRotate: 3,
      },
      {
        url: "https://framerusercontent.com/images/3OYqsk3ZlterWwbBmEON66orZI.jpg?scale-down-to=1024&width=5472&height=3648",
        alt: "Now On Media Shoot 3",
        initialRotate: -4,
      },
      {
        url: "https://framerusercontent.com/images/HU9BPHADi103lbyF1IjBTwfGLnk.jpg?scale-down-to=1024&width=6720&height=4480",
        alt: "Now On Media Shoot 4",
        initialRotate: 5,
      },
    ],
    link: "/services#media",
  },
  {
    id: "360-digitals",
    title: "NOW ON 360° DIGITALS",
    description:
      "We build and manage digital ecosystems that convert, blending smart strategy, performance marketing, content, and analytics.",
    images: [
      {
        url: "https://framerusercontent.com/images/OtwN7HwyZ0kCjqkcmcbPjyMoT44.jpg?scale-down-to=1024&width=4000&height=4000",
        alt: "Now On 360 Digitals 1",
        initialRotate: -7,
      },
      {
        url: "https://framerusercontent.com/images/XZDcRb7WPQ4DEmrc5oeQspMYNgE.jpg?scale-down-to=1024&width=6000&height=4000",
        alt: "Now On 360 Digitals 2",
        initialRotate: 2,
      },
      {
        url: "https://framerusercontent.com/images/uJjIIwNgMkgXa6pgJySOGd8e2I.jpg?scale-down-to=1024&width=3882&height=2500",
        alt: "Now On 360 Digitals 3",
        initialRotate: -3,
      },
      {
        url: "https://framerusercontent.com/images/TCcQmEXQNYyPTUC7M8Jg3V4fjs0.jpg?scale-down-to=1024&width=8256&height=5504",
        alt: "Now On 360 Digitals 4",
        initialRotate: 6,
      },
    ],
    link: "/services#360-digitals",
  },
  {
    id: "studios",
    title: "NOW ON STUDIOS",
    description:
      "A fully equipped space for creators, brands, and storytellers, built for video, photography, and podcast production.",
    images: [
      {
        url: "https://framerusercontent.com/images/GeRWv5CybqJ8OM82RBiuWTDLUZk.jpg?scale-down-to=1024&width=4000&height=6000",
        alt: "Now On Studios 1",
        initialRotate: -6,
      },
      {
        url: "https://framerusercontent.com/images/lHRG6gr0wJHxpBNxs1DRncEK2Ic.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Studios 2",
        initialRotate: 4,
      },
      {
        url: "https://framerusercontent.com/images/iwXnlFN7IAyiz9vUUXnHZ4KT5g.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Studios 3",
        initialRotate: -4,
      },
      {
        url: "https://framerusercontent.com/images/5rv9SYEBqyqFdjcLr6ld1tbciuk.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Studios 4",
        initialRotate: 5,
      },
    ],
    link: "/services#studios",
  },
  {
    id: "experiential",
    title: "NOW ON EXPERIENTIAL (EX)",
    description:
      "We create immersive, on-ground experiences that people remember, from branded pop-ups to corporate events and roadshows.",
    images: [
      {
        url: "https://framerusercontent.com/images/6a1QPhy6TykfcMkrYn2dKDg2lcg.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Experiential 1",
        initialRotate: -7,
      },
      {
        url: "https://framerusercontent.com/images/rVsgRLqycTU7t3DQcG8CNnipzc.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Experiential 2",
        initialRotate: 3,
      },
      {
        url: "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png?scale-down-to=1024&width=3078&height=2160",
        alt: "Now On Experiential 3",
        initialRotate: -3,
      },
      {
        url: "https://framerusercontent.com/images/VEYUK8oCzhTdfdJDDAT41piGABs.jpg?scale-down-to=1024&width=3840&height=2560",
        alt: "Now On Experiential 4",
        initialRotate: 6,
      },
    ],
    link: "/services#experiential",
  },
];

const ServiceCard: React.FC<{ card: ServiceCardItem }> = ({ card }) => {
  // Track which photos have been hovered: once hovered, they straighten up and STAY straight!
  const [straightenedIndices, setStraightenedIndices] = useState<Set<number>>(
    new Set()
  );

  const handlePhotoHover = (index: number) => {
    setStraightenedIndices((prev) => {
      const updated = new Set(prev);
      updated.add(index);
      return updated;
    });
  };

  return (
    <div className="w-full bg-brand-black border border-white/10 rounded-none pt-8 sm:pt-10 md:pt-12 px-6 sm:px-10 md:px-12 pb-0 relative overflow-hidden flex flex-col justify-between shadow-2xl">
      {/* ========================================================
          CARD HEADER ROW: TITLE & SUBTEXT (LEFT) | LEARN MORE (RIGHT)
          ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 z-10 pb-4">
        <div className="max-w-2xl">
          <h3 className="font-gobold font-bold text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-wider leading-none">
            {card.title}
          </h3>
          <p className="font-poppins text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed mt-3.5 max-w-xl font-normal">
            {card.description}
          </p>
        </div>

        {/* Separating Split CTA Button on hover with matching height */}
        <div className="shrink-0">
          <SplitCtaButton
            label="LEARN MORE"
            href={card.link}
            variant="light"
            size="lg"
          />
        </div>
      </div>

      {/* ========================================================
          CARD BODY: 4 WHITE-BORDERED POLAROID-STYLE PHOTOS
          - Pictures touch each other horizontally (no space between)
          - Pictures touch the bottom of the card BOTH when staggered
            and when straightened!
          - Pictures 1 and 3 are SHORTER from the bottom up
          - Pictures 2 and 4 are TALLER from the bottom up
          - When hovered: rotates to 0deg and stays straight!
          ======================================================== */}
      <div className="flex w-full items-end justify-center -space-x-2 sm:-space-x-3 md:-space-x-4 mt-8 sm:mt-12 md:mt-14 relative z-0">
        {card.images.map((img, index) => {
          const isStraight = straightenedIndices.has(index);
          // Pictures 1 & 3 (indices 0 & 2) are shorter from bottom up
          // Pictures 2 & 4 (indices 1 & 3) are taller from bottom up
          const isTaller = index === 1 || index === 3;

          return (
            <motion.div
              key={img.url}
              onMouseEnter={() => handlePhotoHover(index)}
              initial={{
                rotate: img.initialRotate,
                y: 0,
              }}
              animate={{
                rotate: isStraight ? 0 : img.initialRotate,
                y: 0,
              }}
              whileHover={{
                scale: 1.02,
                zIndex: 35,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 24,
              }}
              style={{
                transformOrigin: "bottom center",
                zIndex: isStraight ? (isTaller ? 25 : 20) : index + 1,
              }}
              className={`relative w-1/4 max-w-67.5 sm:max-w-72.5 md:max-w-77.5 border-4 sm:border-[6px] border-white bg-white shadow-2xl rounded-none overflow-hidden cursor-pointer select-none shrink-0 ${
                isTaller
                  ? "h-64 sm:h-76 md:h-88 lg:h-96"
                  : "h-44 sm:h-52 md:h-60 lg:h-68"
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover rounded-none"
                loading="lazy"
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const ServicesSection: React.FC = () => {
  return (
    <section className="relative w-full bg-brand-black text-white py-14 sm:py-20 md:py-24 overflow-hidden">
      {/* Uniform website container with max-w-360 and generous padding */}
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* ========================================================
            TOP AREA: BADGE WITH GREEN SHADOW + TWO-COLUMN HEADER
            ======================================================== */}
        <div className="mb-14 sm:mb-18 md:mb-20">
          {/* Rectangular Badge with Green Brutalist Offset Shadow */}
          <div className="mb-5 sm:mb-6">
            <span className="inline-block bg-white text-black font-mono text-lg sm:text-xl uppercase px-4 py-2 border border-black shadow-[5px_5px_0px_#66CC33] select-none">
              SERVICES
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-16 xl:gap-24">
            {/* Left Content: 2-line Headline + "ps: wer'e the table" */}
            <div className="flex-1 flex flex-col items-start select-none">
              {/* Larger Display Headline */}
              <h2 className="font-gobold uppercase text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight ">
                <div>WHAT WE BRING TO THE</div>
                <div>TABLE</div>
              </h2>
              <p className="font-poppins sm:text-base text-zinc-400 font-normal mt-3.5 select-none text-lg md:text-xl">
                ps: wer&apos;e the table
              </p>
            </div>

            {/* Right Content: Paragraph Copy */}
            <div className="w-full lg:w-110 xl:w-130 shrink-0 pt-1 lg:pt-3">
              <p className="font-poppins text-zinc-300 text-base sm:text-lg leading-relaxed font-normal">
                From cinematic content and production-ready studio space to
                integrated digital campaigns and unforgettable live experiences, we
                offer creative solutions that work together to make your brand
                impossible to ignore.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            THE 4 SERVICE CARDS (STAGGERED PHOTOS WITH HOVER STRAIGHTEN)
            ======================================================== */}
        <div className="flex flex-col gap-8 sm:gap-10 md:gap-12">
          {SERVICE_CARDS.map((card) => (
            <ServiceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
