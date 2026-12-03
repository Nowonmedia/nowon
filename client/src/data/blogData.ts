export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  bannerImage: string;
  thumbnailImage: string;
  content: {
    intro?: string[];
    sections: {
      heading?: string;
      body: string[];
    }[];
    conclusion?: string[];
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "behind-the-scenes-how-we-created-travelbeta-s-stunning-tv-commercial-on-green-screen-for-big-brother-naija",
    title:
      "Behind the Scenes: How We Created Travelbeta’s Stunning TV Commercial on Green Screen for Big Brother Naija",
    excerpt:
      "From concept to broadcast, here’s how we brought TravelBeta’s bold message to life using green screen magic, just in time for its national premiere on BBNaija.",
    date: "October 23, 2025",
    readTime: "5 minute read",
    bannerImage:
      "https://framerusercontent.com/images/JUuf2YXZVi0ZbISjUGAPnouyko4.png",
    thumbnailImage:
      "https://framerusercontent.com/images/dyBZiNC28EVkS0RJbHMebtKk4.jpeg",
    content: {
      intro: [
        "When TravelBeta approached us to create a commercial for Big Brother Naija, the brief was simple yet ambitious — craft a visually stunning ad that would make Nigerians dream about travel again.",
        "The timing was perfect. As the world began to reopen, TravelBeta wanted to remind audiences of the joy, freedom, and excitement that comes with exploring new places. Our challenge was to make that emotion come alive — using a green screen, creativity, and a whole lot of imagination.",
      ],
      sections: [
        {
          heading: "The Concept: Travel Without Limits",
          body: [
            "The concept started with a simple question: What if we could transport viewers across multiple destinations — without ever leaving the studio?",
            "That idea became the heart of the campaign. Our creative team designed a storyboard that blended seamless transitions, dynamic camera movement, and vibrant backgrounds representing different travel experiences — from sunny beaches to bustling cityscapes.",
          ],
        },
        {
          heading: "The Green Screen Magic",
          body: [
            "To bring it to life, we built a fully controlled green screen environment. Every detail mattered — the lighting setup, the motion tracking, the camera angles, and the art direction. We wanted the transitions to feel effortless and cinematic.",
            "The actors were directed to react naturally to imaginary scenes, guided by our creative cues and playback monitors.",
          ],
        },
        {
          heading: "Production & Post Collaboration",
          body: [
            "During production, collaboration was key. Our directors, cinematographers, and post-production team worked side by side to ensure continuity between shots and visual layers.",
            "In post, the green screen footage came alive with detailed compositing, color grading, and motion design — transforming an empty set into a vibrant world of travel possibilities.",
          ],
        },
        {
          heading: "The National Broadcast",
          body: [
            "The final cut delivered exactly what we aimed for: a 30-second ad that felt fresh, energetic, and emotionally resonant. It aired during Big Brother Naija — one of Nigeria’s biggest television moments — and immediately captured attention across screens and social media.",
          ],
        },
      ],
      conclusion: [
        "The TravelBeta TVC is a perfect example of how imagination, teamwork, and technology can come together to tell a powerful story. It wasn’t just an ad — it was a visual invitation for people to explore the world again.",
        "At Now-On Media, that’s what drives us: turning creative challenges into experiences that inspire, engage, and connect.",
      ],
    },
  },
  {
    slug: "how-to-start-a-video-production-company-(the-smart-way)",
    title: "How to Start a Video Production Company (The Smart Way)",
    excerpt:
      "Thinking of launching your own video production business? Here’s a step-by-step guide to building a creative agency that lasts.",
    date: "September 7, 2021",
    readTime: "3 minute read",
    bannerImage:
      "https://framerusercontent.com/images/LX24MkANOfqCn1RGNGbmbmS976w.jpg",
    thumbnailImage:
      "https://framerusercontent.com/images/LX24MkANOfqCn1RGNGbmbmS976w.jpg",
    content: {
      intro: [
        "Starting a video production company is exciting — but it’s more than just owning a camera and a vision. It’s about building a creative business that tells stories, solves problems, and delivers results.",
        "Whether you’re a filmmaker, content creator, or entrepreneur stepping into the media world, starting smart can make all the difference.",
        "At Now-On Media, we’ve grown from a small creative team into a full-service production agency by combining creativity with structure. Here’s what we’ve learned about doing it right from day one.",
      ],
      sections: [
        {
          heading: "1. Define Your Niche and Services",
          body: [
            "Don’t try to do everything at once. Start by identifying what kind of video content you want to specialize in — brand films, social ads, documentaries, event coverage, or animation. Having a clear niche helps you stand out and attract the right clients.",
          ],
        },
        {
          heading: "2. Build a Lean, Reliable Team",
          body: [
            "You don’t need a huge crew to start — you need a dependable one. Find creative partners who share your vision and complement your strengths. A great cinematographer, editor, and sound engineer can elevate your production quality immediately.",
          ],
        },
        {
          heading: "3. Invest in the Right Gear (Not All the Gear)",
          body: [
            "Start small but smart. Get essential equipment that supports your type of work — a good camera, lenses, audio kit, and lighting setup. As your projects grow, so will your toolkit. Quality storytelling beats expensive gear any day.",
          ],
        },
        {
          heading: "4. Create a Solid Brand Identity",
          body: [
            "Your brand is how clients perceive you before they ever meet you. Build a clean, professional portfolio website, design a logo that reflects your style, and keep your communication consistent. Make people feel confident about working with you.",
          ],
        },
        {
          heading: "5. Market Your Work Consistently",
          body: [
            "Post your projects, behind-the-scenes clips, and client testimonials. Use platforms like Instagram, LinkedIn, and YouTube to show both your creativity and your process. Great work only matters when people can find it.",
          ],
        },
        {
          heading: "6. Treat Every Project Like a Partnership",
          body: [
            "The smartest production companies build long-term relationships. Listen to your clients, understand their goals, and deliver more than expected. Happy clients come back — and bring others with them.",
          ],
        },
      ],
      conclusion: [
        "Building a video production company takes creativity, consistency, and strategy. Start small, stay focused, and invest in relationships as much as you invest in your craft. The “smart way” isn’t about shortcuts — it’s about building a brand that lasts.",
        "At Now-On Media, we believe every great story deserves to be told — and every creative deserves the right foundation to tell it.",
      ],
    },
  },
];
