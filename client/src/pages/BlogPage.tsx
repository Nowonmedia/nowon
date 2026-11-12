import React, { useState, useEffect } from "react";
import Navbar from "../layout/Navbar";
import SectionHeader from "../ui/SectionHeader";
import SectionBadge from "../ui/SectionBadge";
import SplitCtaButton from "../ui/SplitCtaButton";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

const blogPosts = [
  {
    id: "travelbeta",
    title:
      "BEHIND THE SCENES: HOW WE CREATED TRAVELBETA’S STUNNING TV COMMERCIAL ON GREEN SCREEN FOR BIG BROTHER NAIJA",
    excerpt:
      "From concept to broadcast, here’s how we brought TravelBeta’s bold message to life using green screen magic, just in time for its national premiere on BBNaija.",
    readTime: "5 minute read",
    date: "October 23, 2025",
    image: "https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg",
    link: "/blog/travelbeta-tv-commercial-bbnaija",
  },
  {
    id: "production-company",
    title: "HOW TO START A VIDEO PRODUCTION COMPANY (THE SMART WAY)",
    excerpt:
      "Thinking of launching your own video production business? Here’s a step-by-step guide to building a creative agency that lasts.",
    readTime: "3 minute read",
    date: "September 7, 2021",
    image: "https://framerusercontent.com/images/628VK8ILSPJL95C7G6B40qFvdA.jpg",
    link: "/blog/how-to-start-a-video-production-company",
  },
];

const newsletterPolaroids = [
  {
    url: "https://framerusercontent.com/images/rx3clmp4uJvIqXSIATzGlqWkO4g.jpg",
    rotate: -8,
  },
  {
    url: "https://framerusercontent.com/images/GeRWv5CybqJ8OM82RBiuWTDLUZk.jpg",
    rotate: 5,
  },
  {
    url: "https://framerusercontent.com/images/RjN0zc6ulURVF9At7RWfwCjsAmk.jpeg",
    rotate: -4,
  },
  {
    url: "https://framerusercontent.com/images/EpH49ZURtk2LBmJOBdHrdTzeyU.jpg",
    rotate: 6,
  },
  {
    url: "https://framerusercontent.com/images/kEsJUdJE6IjAYVbLccpmth0NXc.jpg",
    rotate: -3,
  },
];

const BlogPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setJoined(true);
  };

  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      <Navbar />

      <main>
        {/* ========================================================
            HERO SECTION (NEON GREEN)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 overflow-hidden">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center text-center">
            {/* Badge */}
            <SectionBadge label="BLOG" shadowColor="#000000" />

            {/* Headline */}
            <h1 className="font-gobold font-bold uppercase tracking-tight text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.98] max-w-4xl mx-auto">
              THE NOW-ON BLOG
            </h1>

            {/* Subtitle */}
            <p className="mt-4 font-poppins text-black/80 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Stories, insights, and updates from our world of media, creativity, and brand storytelling.
            </p>
          </div>
        </section>

        {/* ========================================================
            FEATURED POST SECTION (OVERLAPPING WIDE CARD)
            ======================================================== */}
        <section className="relative w-full bg-white text-black pb-20 pt-0">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 -mt-12 sm:-mt-16 relative z-10">
            {/* Featured Post Card */}
            <div className="max-w-5xl mx-auto bg-white border-2 border-black shadow-[8px_8px_0px_#000000] p-6 sm:p-8 md:p-10 rounded-none">
              <div className="relative w-full aspect-16/9 sm:aspect-21/9 overflow-hidden border border-black/20 bg-neutral-100">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-black/80 text-white font-poppins text-xs px-3 py-1 font-medium">
                  {blogPosts[0].readTime}
                </span>
              </div>

              <div className="mt-8 flex flex-col items-start">
                <span className="font-poppins text-xs sm:text-sm text-neutral-500 uppercase tracking-wider mb-2">
                  {blogPosts[0].date}
                </span>
                <h2 className="font-gobold font-bold uppercase text-2xl sm:text-3xl md:text-4xl text-black leading-tight max-w-3xl">
                  {blogPosts[0].title}
                </h2>
                <p className="mt-3 font-poppins text-sm sm:text-base text-neutral-700 leading-relaxed max-w-3xl">
                  {blogPosts[0].excerpt}
                </p>

                <div className="mt-6">
                  <SplitCtaButton
                    label="READ ARTICLE"
                    href={blogPosts[0].link}
                    variant="dark"
                    size="md"
                  />
                </div>
              </div>
            </div>

            {/* ========================================================
                OTHER BLOG POSTS
                ======================================================== */}
            <div className="max-w-5xl mx-auto mt-20">
              <h3 className="font-gobold font-bold uppercase tracking-tight text-2xl sm:text-3xl md:text-4xl text-black mb-8">
                OTHER BLOG POSTS
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="border-2 border-black bg-white p-5 sm:p-6 shadow-[5px_5px_0px_#000000] flex flex-col justify-between rounded-none"
                  >
                    <div>
                      <div className="relative w-full aspect-16/10 overflow-hidden border border-black/10 bg-neutral-100 mb-5">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 bg-black/80 text-white font-poppins text-xs px-2.5 py-0.5 font-medium">
                          {post.readTime}
                        </span>
                      </div>

                      <span className="font-poppins text-xs text-neutral-500 uppercase tracking-wider block mb-1">
                        {post.date}
                      </span>
                      <h4 className="font-gobold font-bold uppercase text-xl sm:text-2xl text-black leading-snug line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="mt-2 font-poppins text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6">
                      <SplitCtaButton
                        label="READ ARTICLE"
                        href={post.link}
                        variant="dark"
                        size="sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ========================================================
                NEWSLETTER: STAY SWITCHED ON!
                ======================================================== */}
            <div className="max-w-4xl mx-auto mt-24 pt-16 border-t border-neutral-200 text-center flex flex-col items-center">
              <SectionBadge label="JOIN OUR NEWSLETTER" shadowColor="#663366" />
              <h2 className="font-gobold font-bold uppercase text-3xl sm:text-4xl md:text-5xl text-black">
                STAY SWITCHED ON!
              </h2>
              <p className="mt-3 font-poppins text-neutral-600 text-sm sm:text-base max-w-lg">
                Get our latest insights, case studies, and industry trends delivered straight to your inbox.
              </p>

              {joined ? (
                <div className="mt-6 p-4 bg-brand-green/20 border-2 border-black text-black font-poppins text-sm font-semibold">
                  You're in! Welcome to the switch-on list.
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full max-w-md"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 bg-black hover:bg-neutral-800 text-white font-gobold text-sm uppercase tracking-wider font-bold transition-colors shrink-0 cursor-pointer shadow-md rounded-none"
                  >
                    JOIN →
                  </button>
                </form>
              )}

              {/* Overlapping Polaroids Underneath Newsletter */}
              <div className="mt-14 flex items-end justify-center -space-x-4 sm:-space-x-6 overflow-hidden w-full pb-4">
                {newsletterPolaroids.map((p, idx) => (
                  <div
                    key={idx}
                    style={{
                      transform: `rotate(${p.rotate}deg)`,
                      zIndex: idx + 1,
                    }}
                    className="bg-white p-2 pb-5 border-2 border-black shadow-lg rounded-none w-32 sm:w-40 shrink-0"
                  >
                    <div className="w-full aspect-4/3 overflow-hidden bg-neutral-100">
                      <img
                        src={p.url}
                        alt={`Polaroid ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Last 4 Shared Sections: Work With Us -> CTA -> Footer -> NOW ON Showcase */}
        <SectionHeader title="WORK WITH US!" theme="light" />
        <PreFooterCta />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default BlogPage;
