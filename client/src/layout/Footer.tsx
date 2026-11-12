import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import BookCallCta from "./BookCallCta";

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const SERVICE_LINKS: FooterLinkItem[] = [
  { label: "Now On Media", href: "/services#media" },
  { label: "Now On Studios", href: "/services#studios" },
  { label: "Now On 360° Digitals", href: "/services#360-digitals" },
  { label: "Now On Experiential", href: "/services#experiential" },
];

const COMPANY_LINKS: FooterLinkItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Case Studies", href: "/#portfolio-section" },
  { label: "Blog", href: "/blog" },
];

const CONTACT_LINKS: FooterLinkItem[] = [
  {
    label: "Chat on Whatsapp",
    href: "https://wa.me/2348167158932?text=Hello%20Now%20On%20Media%2C%20I%27d%20love%20to%20discuss%20a%20creative%20project%20with%20you.",
    external: true,
  },
  {
    label: "Visit us in Lagos, NG",
    href: "https://www.google.com/maps/place/33+Oguntona+Cresent,+Gbagada,+Lagos+300001,+Lagos/@6.5479603,3.375929,19z/data=!3m1!4b1!4m6!3m5!1s0x103b8d9f073d1037:0x3114070a59606ac6!8m2!3d6.547959!4d3.3765741!16s%2Fg%2F11rr0j8cqd?entry=ttu",
    external: true,
  },
  {
    label: "Send us a mail",
    href: "mailto:hello@nowon.media?subject=Project%20Inquiry%20%E2%80%93%20Now%20On%20Media&body=Hi%20Now%20On%20Media%20team%2C%0A%0AI%27d%20like%20to%20connect%20regarding%20a%20project.",
  },
];

interface SocialLinkItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: "FACEBOOK",
    href: "https://facebook.com/",
    icon: <FaFacebookF className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/",
    icon: <FaInstagram className="w-4 h-4 sm:w-4.5 sm:h-4.5" />,
  },
  {
    label: "YOUTUBE",
    href: "https://www.youtube.com/",
    icon: <FaYoutube className="w-4 h-4 sm:w-4.5 sm:h-4.5" />,
  },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/",
    icon: <FaLinkedinIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
  },
];

const FooterTextLink: React.FC<FooterLinkItem> = ({
  label,
  href,
  external,
}) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="group flex items-center justify-between gap-3 w-full max-w-[230px] cursor-pointer text-white/85 hover:text-white transition-colors duration-200 font-poppins text-sm sm:text-base"
  >
    <span>{label}</span>
    <ArrowRight className="w-4 h-4 shrink-0 text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
  </a>
);

const SocialSplitPill: React.FC<SocialLinkItem> = ({ label, href, icon }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-flex items-center cursor-pointer select-none font-gobold w-fit"
    >
      <motion.div
        className="flex items-center"
        animate={{ gap: isHovered ? "8px" : "0px" }}
        transition={{ type: "spring", stiffness: 450, damping: 28 }}
      >
        {/* Left Pill: Social Name */}
        <motion.div
          className="h-10 sm:h-11 px-5 sm:px-6 bg-white hover:bg-zinc-100 text-black font-bold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center shadow-md transition-colors duration-200"
          animate={{
            borderRadius: isHovered ? "9999px" : "9999px 0 0 9999px",
          }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
        >
          <span>{label}</span>
        </motion.div>

        {/* Right Pill: Social Icon */}
        <motion.div
          className="h-10 sm:h-11 w-10 sm:w-11 bg-white hover:bg-zinc-100 text-black flex items-center justify-center shadow-md transition-colors duration-200 shrink-0"
          animate={{
            borderRadius: isHovered ? "9999px" : "0 9999px 9999px 0",
          }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
        >
          {icon}
        </motion.div>
      </motion.div>
    </a>
  );
};

const Footer: React.FC = () => {
  return (
    <>
      <BookCallCta />
      <footer className="w-full bg-brand-black text-white pt-10 sm:pt-14 pb-8">
        <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28">
          {/* 4-Column Navigation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 sm:pb-16">
            {/* Column 1: SERVICES */}
            <div>
              <h4 className="font-gobold text-sm sm:text-base font-bold tracking-wider uppercase text-white mb-5">
                SERVICES
              </h4>
              <ul className="flex flex-col gap-3.5">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    <FooterTextLink {...item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: COMPANY */}
            <div>
              <h4 className="font-gobold text-sm sm:text-base font-bold tracking-wider uppercase text-white mb-5">
                COMPANY
              </h4>
              <ul className="flex flex-col gap-3.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <FooterTextLink {...item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: CONTACT */}
            <div>
              <h4 className="font-gobold text-sm sm:text-base font-bold tracking-wider uppercase text-white mb-5">
                CONTACT
              </h4>
              <ul className="flex flex-col gap-3.5">
                {CONTACT_LINKS.map((item) => (
                  <li key={item.label}>
                    <FooterTextLink {...item} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: SOCIALS */}
            <div>
              <h4 className="font-gobold text-sm sm:text-base font-bold tracking-wider uppercase text-white mb-5">
                SOCIALS
              </h4>
              <ul className="flex flex-col gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <SocialSplitPill {...social} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright + Horizontal Divider Line Across */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 pt-2">
            <p className="font-poppins text-xs sm:text-sm text-white/35 shrink-0">
              &copy; 2026. Now On Limited. All Rights Reserved.
            </p>
            <div className="w-full sm:w-auto sm:flex-1 h-px bg-white/15" />
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
