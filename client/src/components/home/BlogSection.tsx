import React from "react";
import SplitCtaButton from "../../ui/SplitCtaButton";
import SectionBadge from "../../ui/SectionBadge";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  link: string;
}

const posts: BlogPost[] = [
  {
    id: "travelbeta",
    title:
      "Behind the Scenes: How We Created Travelbeta’s Stunning TV Commercial on Green Screen for Big Brother Naija",
    excerpt:
      "From concept to broadcast, here’s how we brought TravelBeta’s bold message to life using green screen magic, just in time for its national premiere on BBNaija.",
    readTime: "5 minute read",
    date: "October 23, 2025",
    image: "https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg",
    link: "/blog/travelbeta-tv-commercial-bbnaija",
  },
  {
    id: "production-company",
    title: "How to Start a Video Production Company (The Smart Way)",
    excerpt:
      "Thinking of launching your own video production business? Here’s a step-by-step guide to building a creative agency that lasts.",
    readTime: "3 minute read",
    date: "September 7, 2021",
    image: "https://framerusercontent.com/images/628VK8ILSPJL95C7G6B40qFvdA.jpg",
    link: "/blog/how-to-start-a-video-production-company",
  },
];

const BlogSection: React.FC = () => {
  return (
    <section id="blog-section" className="w-full bg-white text-black py-20 lg:py-28 relative">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            {/* Badge */}
            <SectionBadge label="BLOGS" shadowColor="#663366" />

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-gobold uppercase text-black leading-[1.05]">
              INSIGHTS & CASE STUDIES
            </h2>

            {/* Subtitle */}
            <p className="mt-4 text-neutral-700 font-poppins text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              We believe in knowledge-sharing and staying ahead. Our blog explores what’s next in media, marketing, storytelling, and strategy.
            </p>
          </div>

          {/* Split CTA button */}
          <div className="shrink-0">
            <SplitCtaButton label="VISIT THE BLOG" href="/blog" variant="dark" />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.link}
              className="group block rounded-2xl overflow-hidden border border-black/10 bg-neutral-50 hover:shadow-xl transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="w-full h-72 sm:h-98 overflow-hidden relative bg-neutral-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-black/70 backdrop-blur-xs text-white font-poppins text-xs font-medium px-3 py-1 rounded-full">
                  {post.readTime}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-neutral-500 font-poppins text-xs uppercase tracking-wider block mb-2">
                    {post.date}
                  </span>
                  <h3 className="font-gobold text-xl sm:text-2xl font-bold uppercase text-black group-hover:text-brand-purple transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-neutral-600 font-poppins text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-black font-gobold text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>READ ARTICLE</span>
                  <span>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
