import React, { useEffect, useState } from "react";
import { ArrowRight, Play, ExternalLink } from "lucide-react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

type ServiceCategory = "All" | "Media" | "360° Digitals" | "Studios" | "Experiential";

interface PortfolioVideoItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  previewVideo: string;
  youtubeId: string;
  youtubeUrl: string;
}

const PORTFOLIO_VIDEOS: PortfolioVideoItem[] = [
  {
    id: "eucerin",
    title: "EUCERIN X BEAUTY IN MOTHERLAND",
    category: "Experiential",
    previewVideo:
      "https://framerusercontent.com/assets/COjdOlQCTyLhdHblzh2HntfPz9k.mp4",
    youtubeId: "sVbjoZaYFzc",
    youtubeUrl: "https://youtu.be/sVbjoZaYFzc",
  },
  {
    id: "nivea-el-classico",
    title: "NIVEA MEN X EL CLASSICO WATCH PARTY",
    category: "Experiential",
    previewVideo:
      "https://framerusercontent.com/assets/Dz06h77qXGhzbBLDgjfZGnzhuXk.mp4",
    youtubeId: "qFZdL2-7VN0",
    youtubeUrl: "https://youtu.be/qFZdL2-7VN0",
  },
  {
    id: "coca-cola-supersport",
    title: "COCA-COLA X SUPER SPORT WATCHPARTY",
    category: "Experiential",
    previewVideo:
      "https://framerusercontent.com/assets/uaorETveXZL71VsfysQETFrsE.mp4",
    youtubeId: "4YfM11vccBo",
    youtubeUrl: "https://youtu.be/4YfM11vccBo",
  },
  {
    id: "afc-eoy-party",
    title: "AFC EOY PARTY",
    category: "Media",
    previewVideo:
      "https://framerusercontent.com/assets/OAGk0snoiA0vHqbjz7zB0AjSoc.mp4",
    youtubeId: "Y5PRIAQbjAw",
    youtubeUrl: "https://youtu.be/Y5PRIAQbjAw",
  },
  {
    id: "hi-life-fest",
    title: "HI-LIFE FEST",
    category: "Media",
    previewVideo:
      "https://framerusercontent.com/assets/SVxEKqijRodWhBpGgVMHqSt58s.mp4",
    youtubeId: "Omfl8zRa8X0",
    youtubeUrl: "https://www.youtube.com/watch?v=Omfl8zRa8X0",
  },
  {
    id: "schweppes",
    title: "SCHWEPPES",
    category: "Media",
    previewVideo:
      "https://framerusercontent.com/assets/muXjKFjAF35Ul3o8scUfTjIlt34.mp4",
    youtubeId: "-5SQYh4sQaw",
    youtubeUrl: "https://www.youtube.com/watch?v=-5SQYh4sQaw",
  },
  {
    id: "espn-nba-finals",
    title: "ESPN NBA FINALS",
    category: "Media",
    previewVideo:
      "https://framerusercontent.com/assets/9msvuCBrrjfx8wd7Klulf9KRj8.mp4",
    youtubeId: "WcKSSrSdG58",
    youtubeUrl: "https://www.youtube.com/watch?v=WcKSSrSdG58",
  },
  {
    id: "find-your-alpha",
    title: "FIND YOUR ALPHA",
    category: "Studios",
    previewVideo:
      "https://framerusercontent.com/assets/k47GdFNQkIJ3aqJRIAOt9tYx8i4.mp4",
    youtubeId: "DXCZDcRvBg0",
    youtubeUrl: "https://www.youtube.com/watch?v=DXCZDcRvBg0",
  },
  {
    id: "kay-show-podcast",
    title: "KAY SHOW PODCAST",
    category: "Studios",
    previewVideo:
      "https://framerusercontent.com/assets/qETlMap1bn1JQV0pY2gE1ty2Ns.mp4",
    youtubeId: "VcqQB3ZU_5M",
    youtubeUrl: "https://www.youtube.com/watch?v=VcqQB3ZU_5M",
  },
  {
    id: "sony-podcast-elozonam",
    title: "SONY PODCAST WITH ELOZONAM",
    category: "Studios",
    previewVideo:
      "https://framerusercontent.com/assets/LbJsrhKAYQLHcXta3jLbpixerI.mp4",
    youtubeId: "PmhJQWMt11M",
    youtubeUrl: "https://www.youtube.com/watch?v=PmhJQWMt11M",
  },
];

interface PortfolioImageItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  imageUrl: string;
}

const PORTFOLIO_IMAGES: PortfolioImageItem[] = [
  {
    id: "img-q21",
    title: "Q21 – FINAL WATCH PARTY",
    category: "Media",
    imageUrl:
      "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png?width=1920&height=1078",
  },
  {
    id: "img-nivea-lfw",
    title: "NIVEA X LAGOS FASHION WEEK",
    category: "Media",
    imageUrl:
      "https://framerusercontent.com/images/x8vvGXGgyMMEBZ7v3y8XeiZa4I.jpg?width=6000&height=3885",
  },
  {
    id: "img-alpha",
    title: "FIND YOUR ALPHA – STUDIO BRAND FILM",
    category: "Studios",
    imageUrl:
      "https://framerusercontent.com/images/IH2sMYEDfsEBJxb9dRYm7lzP8k.jpg?width=8933&height=6254",
  },
  {
    id: "img-kay-show",
    title: "KAY SHOW – BRANDED TALK SERIES",
    category: "Studios",
    imageUrl:
      "https://framerusercontent.com/images/G0Edzq54tV10GWCU22KfEjc.jpg?width=6000&height=3376",
  },
  {
    id: "img-sony-fx30",
    title: "SONY FX30 LAUNCH – EXPERIENTIAL EVENT",
    category: "Experiential",
    imageUrl:
      "https://framerusercontent.com/images/RXLr16wiRPxheqJ6s41xE35TynA.png?width=3078&height=2160",
  },
  {
    id: "img-aco-global",
    title: "ACO GLOBAL – DIGITAL CAMPAIGN",
    category: "360° Digitals",
    imageUrl:
      "https://framerusercontent.com/images/FqIcHtagCgbZ9YANtFckzISp2k.jpg?width=5472&height=3648",
  },
  {
    id: "img-magarita",
    title: "MAGARITA FEST – EVENT COVERAGE",
    category: "360° Digitals",
    imageUrl:
      "https://framerusercontent.com/images/7BuHS0OoMDjeizcvRZyiNkwI.jpg?width=6720&height=4480",
  },
  {
    id: "img-maltina",
    title: "MALTINA NOURISHMENT TOUR KANO",
    category: "Experiential",
    imageUrl:
      "https://framerusercontent.com/images/kQ7e6a0riMvvBr65VLxzGVZUODA.png?width=1575&height=727",
  },
];

/**
 * Optimized Video Card:
 * - Renders a lightweight YouTube poster thumbnail by default (zero video bytes downloaded on page load).
 * - Mounts & plays the muted preview MP4 only on hover (desktop) or tap-to-preview (mobile).
 * - Clicking the card / YouTube button redirects to the full video on YouTube.
 */
const OptimizedVideoCard: React.FC<{ item: PortfolioVideoItem }> = ({ item }) => {
  const [isPreviewing, setIsPreviewing] = useState(false);

  const posterUrl = `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;

  return (
    <div
      className="group flex flex-col text-left"
      onMouseEnter={() => setIsPreviewing(true)}
      onMouseLeave={() => setIsPreviewing(false)}
    >
      {/* Thumbnail / Lazy Hover Preview Container */}
      <a
        href={item.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${item.title} on YouTube`}
        className="relative w-full aspect-16/10 bg-neutral-900 overflow-hidden block cursor-pointer"
      >
        <img
          src={posterUrl}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {isPreviewing && (
          <video
            src={item.previewVideo}
            poster={posterUrl}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Top-Right YouTube Redirect Pill */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-black/75 backdrop-blur-xs text-white font-poppins text-[11px] font-medium px-3 py-1.5 rounded-full opacity-90 group-hover:bg-brand-green group-hover:text-black transition-colors">
          <span>Watch on YouTube</span>
          <ExternalLink className="w-3 h-3" />
        </div>

        {/* Center Play Hint (fades out when previewing) */}
        {!isPreviewing && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-12 h-12 rounded-full bg-black/65 text-white flex items-center justify-center backdrop-blur-xs border border-white/20">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </span>
          </div>
        )}
      </a>

      {/* Bottom Title & Circular Arrow Button */}
      <div className="mt-3 flex items-center justify-between gap-3">
        <a
          href={item.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-gobold font-bold uppercase text-black text-lg sm:text-xl tracking-tight leading-snug hover:underline"
        >
          {item.title}
        </a>

        <a
          href={item.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title} on YouTube`}
          className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shrink-0 hover:bg-brand-green hover:text-black transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

const PortfolioPage: React.FC = () => {
  const [galleryType, setGalleryType] = useState<"VIDEOS" | "IMAGES">("VIDEOS");
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredVideos =
    selectedCategory === "All"
      ? PORTFOLIO_VIDEOS
      : PORTFOLIO_VIDEOS.filter((v) => v.category === selectedCategory);

  const filteredImages =
    selectedCategory === "All"
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((img) => img.category === selectedCategory);

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Portfolio | Video Productions, Brand Campaigns & Stills"
        description="Explore Now On Media's portfolio of TV commercials, branded podcasts, experiential activations, and digital campaigns for Coca-Cola, NIVEA, Sony, Schweppes, ESPN, and Eucerin."
        keywords="Now On Media portfolio, creative agency case studies Nigeria, video production showcase Lagos, brand campaigns Nigeria"
        canonicalPath="/portfolio"
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            1. HERO SECTION (GREEN TEXTURED BACKGROUND + PORTFOLIO CUTOUT)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-44 pb-16 sm:pb-20 overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://framerusercontent.com/images/Kp643Cj78x7Vvc3cwnkfGzwjVEQ.png?width=1440&height=1280"
              alt=""
              className="w-full h-full object-cover object-top opacity-95"
            />
          </div>

          <div className="relative z-10 max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center text-center">
            <SectionBadge
              label="GALLERY, VIDEOS & STILLS"
              shadowColor="#663366"
            />

            {/* Cutout "PORTFOLIO" Wordmark Graphic from Framer */}
            <div className="mt-2 w-full max-w-2xl mx-auto">
              <img
                src="https://framerusercontent.com/images/4asvx5sNBvSbyOaWDwwbCT1nw.png?width=2396&height=720"
                alt="PORTFOLIO"
                className="w-full h-auto object-contain"
              />
            </div>

            <p className="mt-5 text-black/85 body-lead max-w-xl text-center">
              A collection of moments, visuals, and creative work captured
              across our productions, projects, and campaigns.
            </p>
          </div>
        </section>

        {/* ========================================================
            2. CAPTURED BY NOW ON (FILTERABLE VIDEO & IMAGE GALLERY)
            ======================================================== */}
        <section className="w-full bg-white text-black py-16 sm:py-24">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
            {/* Header + Controls Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
              <div className="max-w-lg text-left">
                <h2 className="heading-h2 text-black">
                  CAPTURED BY NOW ON
                </h2>
                <p className="mt-3 text-neutral-600 body-text">
                  Explore a curated mix of stills and video moments from our
                  productions, brand campaigns, studio sessions, and live
                  experiences. Hover any video to preview, or click to watch the
                  full cut on YouTube.
                </p>
              </div>

              {/* Controls: Gallery Type & Category */}
              <div className="flex flex-wrap items-end gap-6">
                <div className="flex flex-col items-start gap-1.5">
                  <span className="font-poppins text-xs font-medium text-neutral-500">
                    Gallery Type:
                  </span>
                  <div className="inline-flex border border-neutral-300 rounded-md overflow-hidden bg-neutral-100 p-0.5">
                    {(["VIDEOS", "IMAGES"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setGalleryType(type)}
                        className={`px-4 py-1.5 font-gobold text-sm tracking-wider rounded transition-colors cursor-pointer ${
                          galleryType === type
                            ? "bg-white text-black shadow-xs"
                            : "text-neutral-500 hover:text-black"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1.5">
                  <label
                    htmlFor="portfolio-category"
                    className="font-poppins text-xs font-medium text-neutral-500"
                  >
                    Category
                  </label>
                  <select
                    id="portfolio-category"
                    value={selectedCategory}
                    onChange={(e) =>
                      setSelectedCategory(e.target.value as ServiceCategory)
                    }
                    className="border border-neutral-300 rounded-md px-3.5 py-2 font-poppins text-sm bg-white text-black focus:outline-none focus:border-black cursor-pointer"
                  >
                    {(
                      [
                        "All",
                        "Media",
                        "360° Digitals",
                        "Studios",
                        "Experiential",
                      ] as ServiceCategory[]
                    ).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* 3-Column Grid */}
            {galleryType === "VIDEOS" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredVideos.map((item) => (
                  <OptimizedVideoCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredImages.map((img) => (
                  <div key={img.id} className="group flex flex-col text-left">
                    <div className="w-full aspect-16/10 bg-neutral-900 overflow-hidden">
                      <img
                        src={img.imageUrl}
                        alt={img.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="font-gobold font-bold uppercase text-black text-lg sm:text-xl tracking-tight">
                        {img.title}
                      </span>
                      <span className="font-poppins text-xs uppercase tracking-wider text-neutral-500">
                        {img.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ========================================================
            3. SHARED BOTTOM SECTIONS
            ======================================================== */}
        <PreFooterCta
          title="Let’s Grow Your Brand, Digitally"
          subtitle="Need smarter content, better leads or a stronger online presence? We’re here to help you scale what matters."
        />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default PortfolioPage;
