import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const SHOWCASE_IMAGES = [
  "https://framerusercontent.com/images/xeVVroWAM0kHXG2R0Wi0wkI3SAk.webp?scale-down-to=1024",
  "https://framerusercontent.com/images/dyBZiNC28EVkS0RJbHMebtKk4.jpeg?scale-down-to=1024",
  "https://framerusercontent.com/images/LX24MkANOfqCn1RGNGbmbmS976w.jpg?scale-down-to=1024",
  "https://framerusercontent.com/images/48YlX0ZYjcbiHgS38GQ7qTRYuEs.png?scale-down-to=1024",
  "https://framerusercontent.com/images/x8vvGXGgyMMEBZ7v3y8XeiZa4I.jpg?scale-down-to=1024",
  "https://framerusercontent.com/images/rx3clmp4uJvIqXSIATzGlqWkO4g.jpg?scale-down-to=1024",
  "https://framerusercontent.com/images/GeRWv5CybqJ8OM82RBiuWTDLUZk.jpg?scale-down-to=1024",
  "https://framerusercontent.com/images/epfoymv0Tm73baHebSLDoP1yuz8.jpg?scale-down-to=1024",
];

interface TrailImage {
  id: number;
  src: string;
  x: number;
  y: number;
  rotate: number;
}

const BottomNowOnShowcase: React.FC = () => {
  const [trail, setTrail] = useState<TrailImage[]>([]);
  const [isOnLit, setIsOnLit] = useState(false);

  const leftZoneRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const imageIndexRef = useRef(0);
  const nextIdRef = useRef(1);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnImage = (x: number, y: number) => {
    const id = nextIdRef.current++;
    const src = SHOWCASE_IMAGES[imageIndexRef.current % SHOWCASE_IMAGES.length];
    imageIndexRef.current += 1;
    const rotate = ((id % 5) - 2) * 3.5;

    setTrail((prev) => [...prev.slice(-5), { id, src, x, y, rotate }]);

    const timeoutId = window.setTimeout(() => {
      setTrail((prev) => prev.filter((item) => item.id !== id));
    }, 650);
    timeoutsRef.current.push(timeoutId);
  };

  const getRelativeCoords = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = leftZoneRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleLeftMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const pos = getRelativeCoords(e);
    if (!pos) return;
    lastPosRef.current = pos;
    spawnImage(pos.x, pos.y);
  };

  const handleLeftMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const pos = getRelativeCoords(e);
    if (!pos) return;

    const last = lastPosRef.current;
    if (!last) {
      lastPosRef.current = pos;
      spawnImage(pos.x, pos.y);
      return;
    }

    const distance = Math.hypot(pos.x - last.x, pos.y - last.y);
    if (distance >= 55) {
      lastPosRef.current = pos;
      spawnImage(pos.x, pos.y);
    }
  };

  const handleLeftMouseLeave = () => {
    lastPosRef.current = null;
  };

  return (
    <section className="w-full bg-brand-black text-white pt-6 sm:pt-10 pb-10 sm:pb-14 relative overflow-x-clip select-none">
      <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
        {/* Two-column grid: Left 2/3 NOW | Right 1/3 ON (identical font size filling full width) */}
        <div className="grid grid-cols-3 items-center w-full gap-3 sm:gap-6">
          {/* LEFT GRID (2/3): "NOW" + Mouse-Following Image Trail */}
          <div
            ref={leftZoneRef}
            onMouseEnter={handleLeftMouseEnter}
            onMouseMove={handleLeftMouseMove}
            onMouseLeave={handleLeftMouseLeave}
            className="col-span-2 relative flex items-center cursor-pointer py-2"
          >
            <svg
              viewBox="0 0 700 350"
              className="w-full h-auto block overflow-visible text-white/15 select-none"
              role="img"
              aria-label="NOW"
            >
              <text
                x="0"
                y="310"
                textAnchor="start"
                className="font-gobold font-bold uppercase fill-current"
                style={{ fontSize: "430px", letterSpacing: "-0.02em" }}
              >
                NOW
              </text>
            </svg>

            {/* Floating Images Following Mouse Movement */}
            <AnimatePresence>
              {trail.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    scale: 0.72,
                    x: "-50%",
                    y: "-50%",
                    rotate: item.rotate - 4,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: "-50%",
                    y: "-50%",
                    rotate: item.rotate,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.85,
                    x: "-50%",
                    y: "-50%",
                    transition: { duration: 0.25 },
                  }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  style={{
                    left: item.x,
                    top: item.y,
                  }}
                  className="pointer-events-none absolute z-30 w-32 sm:w-44 md:w-52 aspect-4/3 bg-white p-1.5 border-2 border-black shadow-2xl overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* RIGHT GRID (1/3): "ON" (lights up green on hover) */}
          <div
            onMouseEnter={() => setIsOnLit(true)}
            onMouseLeave={() => setIsOnLit(false)}
            className="col-span-1 flex items-center justify-end cursor-pointer py-2"
          >
            <svg
              viewBox="0 0 350 350"
              className={`w-full h-auto block overflow-visible transition-all duration-300 select-none ${
                isOnLit
                  ? "text-brand-green drop-shadow-[0_0_45px_rgba(102,204,51,0.55)]"
                  : "text-white/15"
              }`}
              role="img"
              aria-label="ON"
            >
              <text
                x="350"
                y="310"
                textAnchor="end"
                className="font-gobold font-bold uppercase fill-current"
                style={{ fontSize: "430px", letterSpacing: "-0.02em" }}
              >
                ON
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomNowOnShowcase;
