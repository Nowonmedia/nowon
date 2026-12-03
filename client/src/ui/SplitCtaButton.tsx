import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export interface SplitCtaButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  variant?: "dark" | "light" | "green" | "orange";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SplitCtaButton: React.FC<SplitCtaButtonProps> = ({
  label = "START A PROJECT",
  onClick,
  href,
  variant = "dark",
  size = "md",
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const variantStyles = {
    dark: {
      bg: "bg-[#141414] hover:bg-black",
      text: "text-white",
      arrow: "text-white",
    },
    light: {
      bg: "bg-white hover:bg-zinc-100",
      text: "text-black",
      arrow: "text-black",
    },
    green: {
      bg: "bg-brand-green hover:bg-[#5bb82e]",
      text: "text-black font-bold",
      arrow: "text-black",
    },
    orange: {
      bg: "bg-brand-orange hover:bg-[#d94d1a]",
      text: "text-white",
      arrow: "text-white",
    },
  };

  const sizeStyles = {
    sm: {
      height: "h-9 sm:h-10",
      text: "text-xs sm:text-sm px-4 sm:px-5",
      arrowWidth: "w-9 sm:w-10",
      icon: "w-3.5 h-3.5 sm:w-4 sm:h-4",
    },
    md: {
      height: "h-11 sm:h-12",
      text: "text-sm sm:text-base px-6 sm:px-7",
      arrowWidth: "w-11 sm:w-12",
      icon: "w-4 h-4 sm:w-5 sm:h-5",
    },
    lg: {
      height: "h-13 sm:h-14",
      text: "text-base sm:text-lg px-8 sm:px-9",
      arrowWidth: "w-13 sm:w-14",
      icon: "w-5 h-5 sm:w-6 sm:h-6",
    },
  };

  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <div
      className={`inline-flex items-center cursor-pointer select-none font-gobold ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      role="button"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <motion.div
        className="flex items-center"
        animate={{ gap: isHovered ? "8px" : "0px" }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
      >
        {/* Left Action / Text Pill - EXACT same height as arrow pill */}
        <motion.div
          className={`${currentVariant.bg} ${currentVariant.text} ${currentSize.height} ${currentSize.text} font-bold uppercase tracking-wider shadow-lg flex items-center justify-center transition-colors duration-200`}
          animate={{
            borderRadius: isHovered ? "9999px" : "9999px 0 0 9999px",
          }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
        >
          <span>{label}</span>
        </motion.div>

        {/* Right Arrow Pill - EXACT same height as text pill */}
        <motion.div
          aria-label={label}
          className={`${currentVariant.bg} ${currentSize.height} ${currentSize.arrowWidth} flex items-center justify-center shadow-lg transition-colors duration-200 shrink-0`}
          animate={{
            borderRadius: isHovered ? "9999px" : "0 9999px 9999px 0",
          }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
        >
          <motion.div
            animate={{ x: isHovered ? 2 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <ArrowRight className={`${currentSize.icon} ${currentVariant.arrow}`} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SplitCtaButton;
