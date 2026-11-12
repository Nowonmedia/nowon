import React, { useEffect } from "react";
import Navbar from "../layout/Navbar";
import SectionHeader from "../ui/SectionHeader";
import SectionBadge from "../ui/SectionBadge";
import SplitCtaButton from "../ui/SplitCtaButton";
import PartnersSection from "../components/home/PartnersSection";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const servicesList = [
  {
    id: "media",
    ticker: "NOW ON MEDIA SERVICES",
    theme: "light" as const,
    bg: "bg-white text-black",
    badgeShadow: "#663366",
    title: "NOW ON MEDIA",
    description:
      "We create bold, purposeful content, across formats and industries. From documentaries to corporate videos, commercials and campaigns, our work is rooted in creativity and results.",
    link: "/media",
    featuredWorkTitle: "Q21 – Final Watch Party",
    featuredWorkImage:
      "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png",
  },
  {
    id: "360-digitals",
    ticker: "NOW ON 360° DIGITALS",
    theme: "dark" as const,
    bg: "bg-brand-black text-white",
    badgeShadow: "#66CC33",
    title: "NOW ON 360° DIGITALS",
    description:
      "We build and manage digital ecosystems that convert, blending smart strategy, performance marketing, content, and analytics.",
    link: "/360-digitals",
    featuredWorkTitle: "ACO Global – Corporate Digital Marketing Campaign",
    featuredWorkImage:
      "https://framerusercontent.com/images/FqIcHtagCgbZ9YANtFckzISp2k.jpg",
  },
  {
    id: "experiential",
    ticker: "NOW ON EXPERIENTIAL",
    theme: "light" as const,
    bg: "bg-white text-black",
    badgeShadow: "#F15A24",
    title: "NOW ON EXPERIENTIAL",
    description:
      "We create immersive, on-ground experiences that people remember, from branded pop-ups to corporate events and roadshows.",
    link: "/experiential",
    featuredWorkTitle: "Sony FX30 Launch – Experiential Event",
    featuredWorkImage:
      "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png",
  },
  {
    id: "studios",
    ticker: "NOW ON STUDIOS",
    theme: "dark" as const,
    bg: "bg-brand-black text-white",
    badgeShadow: "#66CC33",
    title: "NOW ON STUDIOS",
    description:
      "A fully equipped space for creators, brands, and storytellers, built for video, photography, and podcast production.",
    link: "/studio",
    featuredWorkTitle: "Find Your Alpha – Studio Brand Film",
    featuredWorkImage:
      "https://framerusercontent.com/images/IH2sMYEDfsEBJxb9dRYm7lzP8k.jpg",
  },
];

const ServicesPage: React.FC = () => {
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 80);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      <Navbar />

      <main>
        {/* ========================================================
            HERO SECTION (DARK)
            ======================================================== */}
        <section className="relative w-full bg-brand-black text-white pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden border-b border-white/10">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 text-center flex flex-col items-center">
            {/* Display Headline */}
            <h1 className="font-gobold font-bold uppercase tracking-tight text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.98] max-w-4xl mx-auto">
              Creative services built for your brand
            </h1>

            {/* Subtitle */}
            <p className="mt-4 font-poppins text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              From cinematic content to live brand experiences, we create work that moves people and delivers results.
            </p>

            {/* Hero Showcase Photo */}
            <div className="mt-12 sm:mt-16 w-full max-w-5xl mx-auto aspect-16/9 overflow-hidden border-2 border-white/20 shadow-2xl bg-neutral-900 rounded-none">
              <img
                src="https://framerusercontent.com/images/eXeOXPZ7zlHfqPEI7M8hU6IqZcc.webp"
                alt="Now On Creative Services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ========================================================
            THE 4 SERVICE PILLARS (WITH TICKERS AND FEATURED WORK)
            ======================================================== */}
        {servicesList.map((service) => (
          <div key={service.id} id={service.id} className="scroll-mt-20">
            <SectionHeader title={service.ticker} theme={service.theme} />

            <section className={`w-full py-16 sm:py-24 relative overflow-hidden ${service.bg}`}>
              <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
                  <div className="max-w-2xl">
                    <SectionBadge label="SERVICES" shadowColor={service.badgeShadow} />
                    <h2 className="font-gobold font-bold uppercase tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.02]">
                      {service.title}
                    </h2>
                    <p className="mt-4 font-poppins text-sm sm:text-base leading-relaxed opacity-80 max-w-xl">
                      {service.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <SplitCtaButton
                      label="LEARN MORE"
                      href={service.link}
                      variant={service.theme === "light" ? "dark" : "light"}
                      size="md"
                    />
                  </div>
                </div>

                {/* Featured Work Card */}
                <div className="w-full relative">
                  <span className="font-gobold text-xs sm:text-sm uppercase tracking-widest opacity-60 mb-3 block">
                    FEATURED WORK
                  </span>

                  <div className="w-full aspect-16/9 sm:aspect-21/9 max-h-[600px] border-2 border-black/20 overflow-hidden shadow-2xl bg-neutral-900 relative group cursor-pointer rounded-none">
                    <img
                      src={service.featuredWorkImage}
                      alt={service.featuredWorkTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent flex items-end p-6 sm:p-10 lg:p-14">
                      <h3 className="font-gobold text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold uppercase text-white tracking-tight drop-shadow-md">
                        {service.featuredWorkTitle}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ))}

        {/* ========================================================
            BRANDS WE WORKED WITH (PARTNERS GRID)
            ======================================================== */}
        <PartnersSection />

        {/* Pre-Footer CTA */}
        <SectionHeader title="WORK WITH US!" theme="light" />
        <PreFooterCta />

        {/* Footer & Bottom Showcase */}
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default ServicesPage;
