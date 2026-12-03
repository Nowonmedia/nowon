import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Menu, X } from "lucide-react";

export interface NavbarProps {
  logoSrc?: string;
}

const Navbar: React.FC<NavbarProps> = ({ logoSrc = "/logo-white.webp" }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = href;
  };

  // Thin layer white transparent glassmorphism pill with bigger, bolder text
  const navPillClass =
    "rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md font-gobold font-bold text-sm sm:text-base md:text-[17px] tracking-wider px-5 sm:px-6 py-2 sm:py-2.5 transition-all duration-200 cursor-pointer select-none shrink-0 flex items-center justify-center gap-1.5 shadow-sm";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-brand-green focus:text-black focus:px-4 focus:py-2 focus:rounded-full focus:font-gobold focus:tracking-wider"
      >
        Skip to main content
      </a>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-black/75 backdrop-blur-lg py-3 sm:py-3.5 shadow-xl"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        {/* Uniform website container with max-w-360 token and generous padding */}
        <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex items-center justify-between">
          {/* ========================================================
              LEFT NAV ITEMS (ABOUT, SERVICES ▲/▼, PORTFOLIO)
              ======================================================== */}
          <nav className="hidden lg:flex items-center gap-2.5 sm:gap-3">
            {/* ABOUT */}
            <a
              href="/about-us"
              className={navPillClass}
            >
              ABOUT
            </a>

            {/* SERVICES WITH HOVER DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => handleNavClick("/services")}
                className={`rounded-full backdrop-blur-md font-gobold font-bold text-sm sm:text-base md:text-[17px] tracking-wider px-5 sm:px-6 py-2 sm:py-2.5 transition-all duration-200 cursor-pointer select-none shrink-0 flex items-center justify-center gap-2 shadow-sm ${
                  isServicesOpen
                    ? "bg-white text-black"
                    : "bg-white/10 hover:bg-white text-white hover:text-black"
                }`}
                aria-expanded={isServicesOpen}
              >
                <span>SERVICES</span>
                <span className="text-[11px] leading-none">
                  {isServicesOpen ? "▲" : "▼"}
                </span>
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 pt-2 z-50 w-48"
                  >
                    <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-2xl py-2 px-2 shadow-2xl flex flex-col gap-1 text-center">
                      {[
                        { title: "MEDIA", href: "/media" },
                        { title: "360° DIGITALS", href: "/360-digitals" },
                        { title: "STUDIOS", href: "/studio" },
                        { title: "EXPERIENTIAL", href: "/experiential" },
                      ].map((item) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => handleNavClick(item.href)}
                          className="w-full text-center py-2 px-3 rounded-xl text-white hover:bg-white hover:text-black font-gobold font-bold text-xs sm:text-sm tracking-wider transition-all cursor-pointer"
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* PORTFOLIO */}
            <a
              href="/portfolio"
              className={navPillClass}
            >
              PORTFOLIO
            </a>
          </nav>

          {/* ========================================================
              CENTER: LOGO (MADE BIGGER AS REQUESTED)
              ======================================================== */}
          <div className="flex items-center justify-center">
            <a
              href="/"
              className="group focus:outline-none flex items-center justify-center"
              aria-label="Now On Media Homepage"
            >
              <img
                src={logoSrc}
                alt="Now On Media"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain brightness-100 transition-transform duration-200 group-hover:scale-105"
              />
            </a>
          </div>

          {/* ========================================================
              RIGHT NAV ITEMS (CONTACT US, BLOG, 🔍 SEARCH)
              ======================================================== */}
          <nav className="hidden lg:flex items-center gap-2.5 sm:gap-3">
            {/* CONTACT US */}
            <a
              href="/contact-us"
              className={navPillClass}
            >
              CONTACT US
            </a>

            {/* BLOG */}
            <a
              href="/blog"
              className={navPillClass}
            >
              BLOG
            </a>

            {/* SEARCH */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className={navPillClass}
              aria-label="Open search dialog"
            >
              <Search strokeWidth={2.5} className="w-4 h-4" />
              <span>SEARCH</span>
            </button>
          </nav>

          {/* ========================================================
              MOBILE TOGGLE BUTTONS
              ======================================================== */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black backdrop-blur-md transition-all cursor-pointer"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================
          MOBILE MENU OVERLAY
          ======================================================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-brand-black/98 backdrop-blur-2xl flex flex-col justify-between px-6 pt-24 pb-8 lg:hidden"
          >
            <div className="flex flex-col gap-2 mt-4 overflow-y-auto">
              {[
                { label: "ABOUT", href: "/about-us" },
                { label: "SERVICES", href: "/services" },
                { label: "— NOW ON MEDIA", href: "/media", sub: true },
                { label: "— 360° DIGITALS", href: "/360-digitals", sub: true },
                { label: "— STUDIOS", href: "/studio", sub: true },
                { label: "— EXPERIENTIAL", href: "/experiential", sub: true },
                { label: "PORTFOLIO", href: "/portfolio" },
                { label: "CONTACT US", href: "/contact-us" },
                { label: "BLOG", href: "/blog" },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`w-full text-left font-gobold uppercase tracking-wider hover:text-brand-green border-b border-white/10 flex items-center justify-between ${
                    item.sub
                      ? "text-lg text-zinc-300 py-2 pl-4"
                      : "text-2xl text-white py-3"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-zinc-500 text-sm" aria-hidden="true">→</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className={navPillClass + " w-full justify-center py-3 text-base"}
              >
                <Search className="w-4 h-4" />
                <span>SEARCH</span>
              </button>

              <p className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase text-center">
                NOW ON MEDIA © {new Date().getFullYear()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================
          SEARCH DIALOG OVERLAY
          ======================================================== */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-start justify-center pt-24 sm:pt-32 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                  Search Now On Media
                </span>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <Search className="w-5 h-5 text-zinc-400" aria-hidden="true" />
                <input
                  type="text"
                  autoFocus
                  aria-label="Search Now On Media"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-white text-base focus:outline-none placeholder:text-zinc-600 font-poppins"
                />
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-2">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Commercials", "Documentary", "360° Digitals", "Studios", "Experiential"].map(
                    (topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSearchQuery(topic)}
                        className="px-3 py-1 rounded-full bg-white/10 hover:bg-white text-white hover:text-black text-xs font-gobold tracking-wider transition-colors cursor-pointer"
                      >
                        {topic}
                      </button>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
