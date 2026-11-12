import React, { useRef } from "react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  logo?: string;
}

const testimonials: Testimonial[] = [
  {
    id: "africaxp",
    author: "Michele Dowd",
    title: "Head of Production, AfricaXP",
    logo: "https://framerusercontent.com/images/OzujWwLwtfY1BP3RLmoetcjYkk.png",
    quote:
      "I had the privilege of working with David and the Now On Media Limited Team on the production to launch the South African Multichoice new channel HONEY, with the reality series THE NEXT BIG TRENDER. The support from the team went beyond the call of duty and paved the way for other contributing Producers from across Africa. The content was well directed and produced culminating in their chosen Participant becoming the overall winner of the Series. I look forward to working with them in the near future.",
  },
  {
    id: "beiersdorf",
    author: "Godwin Harrison",
    title: "General Manager, Beiersdorf Nigeria",
    quote:
      "Working with Now On Media has been a really great experience. The best thing about working with the team is their ability to understand even the unspoken aspects of a brief and deliver executions that are inspired. I would say they are pound for pound the best Audio Visual company I have worked with!",
  },
  {
    id: "nxtgen",
    author: "Yomi Owope",
    title: "Founder, NXTGEN",
    quote:
      "Now On Media are highly professional and creative, with a penchant for doing things differently. We hope to work with them on future projects.",
  },
  {
    id: "olam",
    author: "Damilola Adeniyi",
    title: "Corporate Affairs, Olam Nigeria",
    quote:
      "Now On Media has this uncanny ability to interpret briefs so accurately that it’s shocking when you see a first cut deliverable. Indicatively and directively spot on every single time.",
  },
];

const TestimonialsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -420 : 420;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-brand-black text-white py-20 lg:py-28 relative overflow-hidden border-t border-white/10">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-gobold uppercase text-white">
              WHAT OUR CLIENTS SAY
            </h2>

            <p className="mt-4 text-white/70 font-poppins text-sm sm:text-base md:text-lg leading-relaxed">
              We don’t just deliver, we partner, we elevate, and we exceed. Here's what some of our clients have to say about working with us:
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* Carousel / Cards Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="w-[85vw] sm:w-105 lg:w-115 shrink-0 snap-start bg-neutral-900/80 border border-white/10 p-3 sm:p-4 rounded-none flex flex-col justify-between transition-colors duration-300"
            >
              <div>
                {t.logo && (
                  <div className="w-14 h-14 rounded-full bg-white/10 p-2 mb-6 overflow-hidden">
                    <img
                      src={t.logo}
                      alt={t.author}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <p className="text-white/80 font-poppins text-lg">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="font-gobold text-lg sm:text-xl font-bold uppercase text-brand-green tracking-wide">
                  {t.author}
                </h4>
                <p className="text-white/60 font-poppins text-xs sm:text-sm mt-0.5">
                  {t.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
