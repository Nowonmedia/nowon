import React, { useEffect, useState, useRef, useLayoutEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "../data/blogData";

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const bannerImgRef = useRef<HTMLDivElement>(null);
  const [greenHeight, setGreenHeight] = useState<number>(620);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Decode URI component in case slug has special characters or parentheses
  const decodedSlug = slug ? decodeURIComponent(slug) : "";
  const post = BLOG_POSTS.find(
    (p) => p.slug === slug || p.slug === decodedSlug
  ) as BlogPost | undefined;

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post?.slug);

  useLayoutEffect(() => {
    const measureSplit = () => {
      if (bannerImgRef.current) {
        const rect = bannerImgRef.current.getBoundingClientRect();
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        // Bisect the banner image: green background ends at the vertical midpoint of the image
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
  }, [post]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setJoined(true);
  };

  if (!post) {
    return (
      <div className="relative bg-white min-h-screen text-black flex flex-col justify-between">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-40 text-center">
          <h1 className="font-gobold text-4xl sm:text-5xl uppercase text-black mb-4">
            POST NOT FOUND
          </h1>
          <p className="font-poppins text-neutral-600 mb-8">
            The blog post you&apos;re looking for does not exist or has moved.
          </p>
          <button
            onClick={() => navigate("/blog")}
            className="px-8 py-3 rounded-full bg-brand-green text-black font-gobold text-sm uppercase tracking-wider cursor-pointer"
          >
            ← Back to all posts
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title={post.title}
        description={post.excerpt}
        keywords={`${post.title}, Now On Media blog, creative production Nigeria`}
        canonicalPath={`/blog/${post.slug}`}
        ogImage={post.bannerImage}
        ogType="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: post.bannerImage,
          datePublished: post.date,
          author: { "@type": "Organization", name: "Now On Media" },
          publisher: { "@type": "Organization", name: "Now On Limited" },
        }}
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            SPLIT BACKGROUND LAYER:
            Green background covers top header and extends down across
            the vertical midpoint of the banner image, then cuts to pure white.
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
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
          {/* Header - Left Aligned on Green */}
          <div className="flex flex-col items-start text-left mb-10 sm:mb-12">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-poppins text-xs font-semibold uppercase tracking-wider text-black/75 hover:text-black mb-5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all posts</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <SectionBadge label="BLOG POST" shadowColor="#663366" />
              <span className="font-poppins text-xs sm:text-sm text-black/75 font-medium">
                {post.date} · {post.readTime}
              </span>
            </div>

            <h1 className="heading-h1 text-black text-left">
              {post.title}
            </h1>

            <p className="mt-4 text-black/85 body-lead max-w-2xl text-left">
              {post.excerpt}
            </p>
          </div>

          {/* ========================================================
              FEATURED BANNER IMAGE (NO SHADOW, NO BORDER, NO BORDER RADIUS)
              Divided between green background (top) and white background (bottom)
              ======================================================== */}
          <div
            ref={bannerImgRef}
            className="w-full aspect-16/9 sm:aspect-21/10 bg-neutral-900 rounded-none border-0 shadow-none overflow-hidden"
          >
            <img
              src={post.bannerImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* ========================================================
              EDITORIAL ARTICLE BODY (ON WHITE BACKGROUND)
              ======================================================== */}
          <article className="pt-10 sm:pt-14 max-w-3xl text-left">
            {/* Intro Paragraphs */}
            {post.content.intro && post.content.intro.length > 0 && (
              <div className="space-y-4 mb-8 text-neutral-800 font-poppins text-base sm:text-lg leading-relaxed">
                {post.content.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}

            {/* Body Sections */}
            {post.content.sections.map((section, idx) => (
              <div key={idx} className="mb-10">
                {section.heading && (
                  <h2 className="font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-tight mb-4">
                    {section.heading}
                  </h2>
                )}
                <div className="space-y-4 text-neutral-800 font-poppins text-base sm:text-lg leading-relaxed">
                  {section.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Conclusion */}
            {post.content.conclusion && post.content.conclusion.length > 0 && (
              <div className="mt-8 pt-8 border-t border-neutral-200 space-y-4 text-neutral-800 font-poppins text-base sm:text-lg leading-relaxed">
                {post.content.conclusion.map((p, i) => (
                  <p key={i} className="font-medium text-black">
                    {p}
                  </p>
                ))}
              </div>
            )}

            {/* Author / Brand Signature */}
            <div className="mt-12 p-6 sm:p-8 bg-neutral-50 border-l-4 border-black text-left">
              <span className="font-poppins text-xs font-bold uppercase tracking-widest text-neutral-500 block mb-1">
                Published by
              </span>
              <h4 className="font-gobold text-2xl uppercase font-bold text-black">
                NOW ON MEDIA
              </h4>
              <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-1">
                A full-service creative agency helping brands tell stories that
                stick, through cinematic video production, digital marketing,
                branded content, and immersive experiences.
              </p>
            </div>
          </article>

          {/* ========================================================
              OTHER BLOG POSTS (RECOMMENDATIONS)
              ======================================================== */}
          {otherPosts.length > 0 && (
            <div className="mt-20 sm:mt-24 border-t border-neutral-200 pt-12 sm:pt-14 text-left">
              <h3 className="font-gobold text-2xl sm:text-3xl font-bold uppercase text-black tracking-tight mb-8 text-left">
                OTHER BLOG POSTS
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/blog/${other.slug}`}
                    className="group flex flex-col items-start text-left cursor-pointer"
                  >
                    <div className="relative w-full aspect-16/10 bg-neutral-900 rounded-none border-0 shadow-none overflow-hidden">
                      <img
                        src={other.thumbnailImage}
                        alt={other.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute bottom-3 left-3 z-10">
                        <span className="inline-block bg-white text-black font-poppins text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                          {other.readTime}
                        </span>
                      </div>
                    </div>

                    <span className="mt-4 font-poppins text-xs text-neutral-500 uppercase tracking-wider">
                      {other.date}
                    </span>
                    <h4 className="mt-1.5 font-gobold text-xl font-bold uppercase text-black tracking-tight leading-snug group-hover:underline">
                      {other.title}
                    </h4>
                    <p className="mt-2 font-poppins text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                      {other.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================
              NEWSLETTER SIGNUP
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

export default BlogDetailPage;
