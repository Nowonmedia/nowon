import React from "react";

export interface SectionHeaderProps {
  title: string;
  theme?: "light" | "dark";
  iconSrc?: string;
  speed?: number; // duration in seconds
  className?: string;
  id?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  theme = "light",
  iconSrc = "/logo-brand-mark.png",
  speed,
  className = "",
  id,
}) => {
  const isLight = theme === "light";

  // Slower, calmer marquee scroll across sections
  const effectiveSpeed = speed ?? (isLight ? 58 : 65);

  // On dark background: soft white text & icon, reduced boldness (medium/normal)
  const containerClasses = isLight
    ? "bg-white text-neutral-400"
    : "bg-brand-black text-white/80";

  const textClasses = isLight
    ? "font-gobold font-bold text-2xl sm:text-4xl md:text-5xl uppercase tracking-wider leading-none text-neutral-400"
    : "font-gobold font-normal text-2xl sm:text-4xl md:text-5xl uppercase tracking-wider leading-none text-white/80";

  const iconClasses = isLight
    ? "h-15 sm:h-17 md:h-20 w-auto object-contain shrink-0 opacity-40 grayscale"
    : "h-15 sm:h-17 md:h-20 w-auto object-contain shrink-0 opacity-80 brightness-0 invert";

  // Plentiful repeating items for continuous infinite marquee
  const items = Array.from({ length: 14 });

  return (
    <section
      id={id}
      aria-label={title}
      className={`relative w-full overflow-hidden select-none py-3.5 sm:py-4.5 border-none ${containerClasses} ${className}`}
    >
      <div
        className="flex w-max items-center whitespace-nowrap animate-marquee cursor-default"
        style={{ animationDuration: `${effectiveSpeed}s` }}
      >
        {/* Track 1 */}
        <div className="flex items-center shrink-0">
          {items.map((_, index) => (
            <div
              key={`track1-${index}`}
              className="flex items-center gap-2.5 sm:gap-3 mx-2.5 sm:mx-3"
            >
              {/* Logo icon slightly bigger than the font height */}
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                className={iconClasses}
              />
              <span className={textClasses}>{title}</span>
            </div>
          ))}
        </div>

        {/* Duplicate Track 2 for seamless infinite loop */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((_, index) => (
            <div
              key={`track2-${index}`}
              className="flex items-center gap-2.5 sm:gap-3 mx-2.5 sm:mx-3"
            >
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                className={iconClasses}
              />
              <span className={textClasses}>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionHeader;
