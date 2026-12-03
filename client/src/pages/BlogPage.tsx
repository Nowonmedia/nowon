import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Link } from "react-router";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "../data/blogData";

const BlogPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const featuredImgRef = useRef<HTMLAnchorElement>(null);
  const [greenHeight, setGreenHeight] = useState<number>(620);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useLayoutEffect(() => {
    const measureSplit = () => {
      if (featuredImgRef.current) {
        const rect = featuredImgRef.current.getBoundingClientRect();
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        // Bisect the image: green background ends exactly at the vertical midpoint of the image
        const midpoint = Math.round(rect.top + scrollTop + rect.height / 2);
        if (midpoint > 0) {
          setGreenHeight(midpoint);
        }
      }
    };

    measureSplit();
    window.addEventListener("resize", measureSplit);
    const timer = setTimeout(measureSplit, 100);
    return () => {
      window.removeEventListener("resize", measureSplit);
      clearTimeout(timer);
    };
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setJoined(true);
  };

  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Blog | Production Insights, Case Studies & Creative Stories"
        description="Behind-the-scenes production breakdowns, TV commercial stories, and creative industry insights from Now On Media in Lagos, Nigeria."
        keywords="Now On Media blog, video production behind the scenes Nigeria, TravelBeta TV commercial BBNaija, creative agency insights Lagos"
        canonicalPath="/blog"
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            SPLIT BACKGROUND LAYER:
            Green background covers top header and extends down across
            the middle of the featured blog image, then cuts to pure white.
            ======================================================== */}
        <div
          style={{ height: `${greenHeight}px` }}
          className="absolute top-0 left-0 right-0 bg-brand-green overflow-hidden pointer-events-none z-0 transition-[height] duration-150"
        >
          <img
            src="https://framerusercontent.com/images/Kp643Cj78x7Vvc3cwnkfGzwjVEQ.png"
            alt=""
            className="w-full h-full object-cover object-top opacity-95"
          />
        </div>

        {/* ========================================================
            CONTENT LAYER
            ======================================================== */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
          {/* Header - Left Aligned on Green */}
          <div className="flex flex-col items-start text-left mb-10 sm:mb-12">
            <SectionBadge label="BLOG" shadowColor="#663366" />

            <h1 className="mt-5 heading-h1 text-black text-left">
              The Now-On BLOG
            </h1>

            <p className="mt-4 text-black/85 body-lead max-w-2xl text-left">
              Stories, insights, and updates from our world of media, creativity,
              and brand storytelling.
            </p>
          </div>

          {/* ========================================================
              FEATURED BLOG CARD (NO SHADOW, NO BORDER, NO BORDER RADIUS)
              The image is divided between the green and white backgrounds.
              ======================================================== */}
          <div className="w-full bg-white text-black rounded-none border-0 shadow-none overflow-hidden text-left">
            {/* Featured Banner Image */}
            <Link
              ref={featuredImgRef}
              to={`/blog/${featuredPost.slug}`}
              className="relative block w-full aspect-16/9 sm:aspect-21/10 bg-neutral-900 overflow-hidden group cursor-pointer"
            >
              <img
                src={featuredPost.bannerImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Read Time Badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10">
                <span className="inline-block bg-white text-black font-poppins text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
                  {featuredPost.readTime}
                </span>
              </div>
            </Link>

            {/* Post Info Below Image (on white background) */}
            <div className="pt-6 sm:pt-8 pb-4 text-left">
              <span className="font-poppins text-xs sm:text-sm text-neutral-500 uppercase tracking-wider block mb-2">
                {featuredPost.date}
              </span>

              <Link to={`/blog/${featuredPost.slug}`} className="block group">
                <h2 className="heading-h2 text-black group-hover:underline">
                  {featuredPost.title}
                </h2>
              </Link>

              <p className="mt-3 font-poppins text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl">
                {featuredPost.excerpt}
              </p>

              <div className="mt-6">
                <Link
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 font-gobold text-sm uppercase tracking-wider transition-all duration-200 shadow-md group"
                >
                  <span>READ BLOG POST</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* ========================================================
              OTHER BLOG POSTS SECTION (GRID)
              ======================================================== */}
          <div className="mt-20 sm:mt-28 text-left border-t border-neutral-200 pt-14 sm:pt-16">
            <h3 className="heading-h3 text-black mb-8 sm:mb-10 text-left">
              OTHER BLOG POSTS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col items-start text-left cursor-pointer select-none"
                >
                  {/* Thumbnail Image: NO BORDER, NO RADIUS, NO SHADOW */}
                  <div className="relative w-full aspect-16/10 bg-neutral-900 overflow-hidden rounded-none border-0 shadow-none">
                    <img
                      src={post.thumbnailImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute bottom-3 left-3 z-10">
                      <span className="inline-block bg-white text-black font-poppins text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Post Meta & Title */}
                  <span className="mt-4 font-poppins text-xs text-neutral-500 uppercase tracking-wider">
                    {post.date}
                  </span>
                  <h4 className="mt-1.5 font-gobold text-xl sm:text-2xl font-bold uppercase text-black tracking-tight leading-snug group-hover:underline">
                    {post.title}
                  </h4>
                  <p className="mt-2 font-poppins text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* ========================================================
              NEWSLETTER SECTION ("Stay Switched On!")
              ======================================================== */}
          <div className="mt-20 sm:mt-28 bg-neutral-50 border border-neutral-200 p-8 sm:p-14 text-center flex flex-col items-center">
            <SectionBadge label="JOIN OUR NEWSLETTER" shadowColor="#663366" />

            <h3 className="mt-4 font-gobold text-3xl sm:text-4xl md:text-5xl font-bold uppercase text-black tracking-tight">
              Stay Switched On!
            </h3>
            <p className="mt-3 font-poppins text-neutral-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              Get our latest behind-the-scenes stories, production breakdowns,
              and creative industry insights straight to your inbox.
            </p>

            {joined ? (
              <div className="mt-6 flex items-center gap-2 text-brand-green font-gobold text-lg uppercase">
                <CheckCircle2 className="w-6 h-6 text-black" />
                <span className="text-black">
                  YOU&apos;RE ON THE LIST! THANK YOU.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-neutral-300 px-5 py-3.5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-full focus:outline-none focus:border-black transition-all"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-black text-white hover:bg-neutral-800 font-gobold text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md shrink-0"
                >
                  SUBMIT
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ========================================================
            SHARED FOOTER SECTIONS (BookCallCta inside Footer -> BottomNowOnShowcase)
            ======================================================== */}
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default BlogPage;
