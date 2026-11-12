import React from "react";

export interface SectionBadgeProps {
  label: string;
  shadowColor?: "#663366" | "#66CC33" | "#0388A6" | "#F15A24" | "#000000" | string;
  className?: string;
}

const SectionBadge: React.FC<SectionBadgeProps> = ({
  label,
  shadowColor = "#663366",
  className = "",
}) => {
  // Map specific colors to Tailwind arbitrary shadow classes
  const shadowClasses: Record<string, string> = {
    "#663366": "shadow-[5px_5px_0px_#663366]",
    "#66CC33": "shadow-[5px_5px_0px_#66CC33]",
    "#0388A6": "shadow-[5px_5px_0px_#0388A6]",
    "#F15A24": "shadow-[5px_5px_0px_#F15A24]",
    "#000000": "shadow-[5px_5px_0px_#000000]",
  };

  const shadowClass = shadowClasses[shadowColor] || `shadow-[5px_5px_0px_${shadowColor}]`;

  return (
    <div className={`mb-5 sm:mb-6 ${className}`}>
      <span
        className={`inline-block bg-white text-black font-mono text-base sm:text-lg uppercase px-3 py-2 border border-black ${shadowClass} select-none font-bold tracking-wider`}
      >
        {label}
      </span>
    </div>
  );
};

export default SectionBadge;
