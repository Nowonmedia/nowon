import React, { useState } from "react";
import { motion } from "motion/react";

interface PartnerCardData {
  id: string;
  name: string;
  isDark: boolean;
  logoUrl: string;
  revealImageUrl: string;
}

const PARTNERS: PartnerCardData[] = [
  {
    id: "nivea",
    name: "NIVEA",
    isDark: true,
    logoUrl: "https://framerusercontent.com/images/YyeikKEc8U8CTN6Bo25Bbm8.png",
    revealImageUrl:
      "https://framerusercontent.com/images/TqMwQlPmgNxYu4N0jQD2AIvzNE.jpg?scale-down-to=1024&width=4000&height=6000",
  },
  {
    id: "coca-cola",
    name: "COCA-COLA",
    isDark: false,
    logoUrl: "https://framerusercontent.com/images/u8ceS2FXUn2Ap33usEg1Jf0wFK8.png",
    revealImageUrl:
      "https://framerusercontent.com/images/us6RkC5MVnY2z9jjgPQfQwCukxI.png?scale-down-to=1024&width=6144&height=5745",
  },
  {
    id: "chivita",
    name: "CHIVITA",
    isDark: false,
    logoUrl: "https://framerusercontent.com/images/fQfs9UpnfRRl8C2bhkzYA0AZhNU.png",
    revealImageUrl:
      "https://framerusercontent.com/images/6MLBxNum2iBGjVuiLyypiMY0MA.jpg?scale-down-to=1024&width=2736&height=1824",
  },
  {
    id: "bbn",
    name: "BIG BROTHER NAIJA",
    isDark: true,
    logoUrl: "https://framerusercontent.com/images/uW00KAkrqeR2XzU5azeyzIvyDk.png",
    revealImageUrl:
      "https://framerusercontent.com/images/683BtOHtmPinBFxQh7hmpCDB8fI.jpg?scale-down-to=1024&width=5472&height=3648",
  },
  {
    id: "microsoft",
    name: "MICROSOFT",
    isDark: true,
    logoUrl: "https://framerusercontent.com/images/7xth3LlpJXvi8SaT2VGk8p5JI0E.webp",
    revealImageUrl:
      "https://framerusercontent.com/images/q91L4Ef81Yg4BrbqgYLGilO0kt4.jpg?scale-down-to=1024&width=1782&height=1426",
  },
  {
    id: "sony",
    name: "SONY MUSIC",
    isDark: false,
    logoUrl: "https://framerusercontent.com/images/Ubdn0dSjAp2tQg2iPaLDra0S5M.png",
    revealImageUrl:
      "https://framerusercontent.com/images/q91L4Ef81Yg4BrbqgYLGilO0kt4.jpg?scale-down-to=1024&width=1782&height=1426",
  },
  {
    id: "seplat",
    name: "SEPLAT ENERGY",
    isDark: false,
    logoUrl: "https://framerusercontent.com/images/w52aLcvnzWFoFfvpmaXBno7w.png",
    revealImageUrl:
      "https://framerusercontent.com/images/nTfk0Xt6FeZunWC6wE9PkTIqs4.jpg?scale-down-to=1024&width=6512&height=4341",
  },
  {
    id: "nigerian-breweries",
    name: "NIGERIAN BREWERIES",
    isDark: true,
    logoUrl: "https://framerusercontent.com/images/aDu4obDM3g0VjGsWfwRFb0OrCAA.webp",
    revealImageUrl:
      "https://framerusercontent.com/images/euEHb1CTiJLytHGnJTFq0fIN7o.jpeg?scale-down-to=1024&width=1080&height=869",
  },
];

const PartnerCard: React.FC<{ partner: PartnerCardData }> = ({ partner }) => {
  const [isHovered, setIsHovered] = useState(false);

  const bgCover = partner.isDark ? "bg-[#141414]" : "bg-white";

  return (
    <div
      className="relative aspect-4/3 sm:aspect-16/10 md:aspect-square w-full overflow-hidden cursor-pointer select-none rounded-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      {/* ========================================================
          BACKGROUND LAYER: PURE REVEALED IMAGE (NO TEXT, NO ARROWS)
          ======================================================== */}
      <div className="absolute inset-0 z-0 bg-brand-black overflow-hidden rounded-none">
        <img
          src={partner.revealImageUrl}
          alt={partner.name}
          className="w-full h-full object-cover scale-100 transition-transform duration-700 ease-out rounded-none"
          style={{ transform: isHovered ? "scale(1.05)" : "scale(1)" }}
          loading="lazy"
        />
      </div>

      {/* ========================================================
          FOREGROUND COVER: SLIDES FROM BOTTOM TO TOP ON HOVER (SHARP EDGES)
          ======================================================== */}
      <motion.div
        className={`absolute inset-0 z-20 ${bgCover} flex items-center justify-center p-8 transition-colors rounded-none`}
        initial={false}
        animate={{ y: isHovered ? "-100%" : "0%" }}
        transition={{
          duration: 0.45,
          ease: [0.76, 0, 0.24, 1], // Expo-like smooth bottom-to-top slide
        }}
      >
        <img
          src={partner.logoUrl}
          alt={`${partner.name} logo`}
          className="max-h-16 sm:max-h-20 md:max-h-24 max-w-[65%] object-contain rounded-none"
          loading="lazy"
        />
      </motion.div>
    </div>
  );
};

const PartnersSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white text-brand-black py-14 sm:py-20 md:py-24 border-t border-zinc-200">
      {/* Uniform website container with max-w-360 and generous padding */}
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Section Headline & Intro Copy */}
        <div className="mb-12 sm:mb-16 flex items-center flex-col md:flex-row justify-between">
          <h3 className="font-gobold text-4xl sm:text-5xl text-brand-black uppercase tracking-tight leading-none">
            WE WORK WITH THE BEST
          </h3>
          <p className="mt-4 max-w-sm font-poppins text-zinc-600 text-base sm:text-lg leading-relaxed font-normal">
            Since 2017, we&apos;ve worked with brands to produce content that doesn&apos;t
            just look good, but performs.
          </p>
        </div>

        {/* 2 Cards per row on large screens, 1 on tablet/mobile (Sharp edges, no rounded corners) */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-none  overflow-hidden h-550">
          {PARTNERS.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
