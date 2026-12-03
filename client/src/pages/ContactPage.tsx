import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import Navbar from "../layout/Navbar";
import SEO from "../components/common/SEO";
import SectionBadge from "../ui/SectionBadge";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    service: "",
    referral: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  // Reference to the Company/Brand Name input to anchor the green background precisely to it
  const companyInputRef = useRef<HTMLInputElement>(null);
  const [greenHeight, setGreenHeight] = useState<number>(920);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Compute exact green background height so it ends precisely at the bottom of the Company/Brand Name input
  useLayoutEffect(() => {
    const measureSplit = () => {
      if (companyInputRef.current) {
        const rect = companyInputRef.current.getBoundingClientRect();
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const exactBottom = Math.round(rect.bottom + scrollTop);
        if (exactBottom > 0) {
          setGreenHeight(exactBottom);
        }
      }
    };

    measureSplit();
    // Re-measure on window resize or load
    window.addEventListener("resize", measureSplit);
    const timer = setTimeout(measureSplit, 100);
    return () => {
      window.removeEventListener("resize", measureSplit);
      clearTimeout(timer);
    };
  }, [formData, errors, touched]);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "First name is required";
        if (value.trim().length < 2)
          return "First name must be at least 2 characters";
        return "";
      case "lastName":
        if (!value.trim()) return "Last name is required";
        if (value.trim().length < 2)
          return "Last name must be at least 2 characters";
        return "";
      case "email":
        if (!value.trim()) return "Email address is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return "Please enter a valid email address";
        }
        return "";
      case "company":
        if (!value.trim()) return "Company/Brand name is required";
        return "";
      case "service":
        if (!value.trim()) return "Please select a service";
        return "";
      case "referral":
        if (!value.trim()) return "Please select how you heard about us";
        return "";
      case "message":
        if (!value.trim()) return "Project details/message is required";
        if (value.trim().length < 10)
          return "Please provide at least 10 characters";
        return "";
      default:
        return "";
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof typeof formData]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });

    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      company: true,
      service: true,
      referral: true,
      message: true,
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="relative bg-white min-h-screen text-black selection:bg-brand-green selection:text-black">
      <SEO
        title="Contact Us | Start a Project or Book a Discovery Call"
        description="Get in touch with Now On Media in Gbagada, Lagos for video production, 360° digital campaigns, studio sessions, or experiential activations. Email hello@nowon.media or WhatsApp +234 816 715 8932."
        keywords="contact Now On Media, book studio session Lagos, creative agency inquiry Nigeria, hello@nowon.media"
        canonicalPath="/contact-us"
      />
      <Navbar />

      <main id="main-content" className="relative w-full">
        {/* ========================================================
            SPLIT BACKGROUND LAYER:
            Green background extends dynamically from top down to Company/Brand Name field,
            then cleanly cuts to pure white for the rest of the form.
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
            CONTENT CONTAINER
            ======================================================== */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
          {/* Header - Left Aligned on Green */}
          <div className="flex flex-col items-start text-left mb-10 sm:mb-12">
            <SectionBadge label="CONTACT US" shadowColor="#663366" />

            <h1 className="mt-5 heading-h1 text-black text-left">
              LET’S BRING YOUR NEXT BIG <br className="hidden sm:inline" />
              IDEA TO LIFE
            </h1>

            <p className="mt-4 text-black/85 body-lead max-w-2xl text-left">
              Whether you’re planning a video shoot, digital campaign, studio
              session, or live activation, we’d love to hear about it.
            </p>
          </div>

          {/* ========================================================
              FORM CARD (NO BORDER, NO BORDER RADIUS, NO SHADOW)
              Starts on green background, crosses into white at company/brand name
              ======================================================== */}
          <div
            id="form"
            className="w-full bg-white text-black rounded-none border-0 shadow-none p-6 sm:p-10 md:p-14 text-left"
          >
            {/* Form Title & Subtitle - Left Aligned */}
            <div className="flex flex-col items-start text-left">
              <h2 className="heading-h2 text-black text-left">
                START A CONVERSATION
              </h2>
              <p className="mt-3 font-poppins text-xs sm:text-sm md:text-base text-neutral-600 text-left">
                Tell us a bit about what you’re working on and how we can help.
              </p>
              <p className="mt-2 font-poppins text-xs sm:text-sm text-neutral-500 text-left">
                Response time : 24 - 48 hours
              </p>

              {/* FORM label with running horizontal line to the end */}
              <div className="mt-8 flex items-center gap-4 w-full">
                <span className="font-poppins text-xs font-bold uppercase tracking-widest text-neutral-400 shrink-0">
                  FORM
                </span>
                <div className="flex-1 h-px bg-neutral-200" />
              </div>
            </div>

            {submitted ? (
              <div className="py-12 sm:py-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-green/20 border-2 border-brand-green flex items-center justify-center text-brand-green mb-4">
                  <CheckCircle2 className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-gobold text-3xl font-bold uppercase text-black">
                  MESSAGE RECEIVED!
                </h3>
                <p className="font-poppins text-sm sm:text-base text-neutral-700 max-w-md mt-2">
                  Thank you for reaching out. We will review your brief and get
                  back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: "",
                      lastName: "",
                      email: "",
                      company: "",
                      service: "",
                      referral: "",
                      message: "",
                    });
                    setErrors({});
                    setTouched({});
                  }}
                  className="mt-6 px-6 py-2.5 rounded-full bg-black text-white font-gobold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5 text-left"
              >
                {/* Row 1: First Name & Last Name (Sentence case) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                      First name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Adaeze"
                      value={formData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      onBlur={() => handleBlur("firstName")}
                      className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-full transition-all duration-200 focus:outline-none ${
                        touched.firstName && errors.firstName
                          ? "bg-red-50 ring-1 ring-red-500"
                          : "focus:bg-neutral-100"
                      }`}
                    />
                    {touched.firstName && errors.firstName && (
                      <p className="mt-1 font-poppins text-xs text-red-600">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                      Last name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Okeke"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      onBlur={() => handleBlur("lastName")}
                      className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-full transition-all duration-200 focus:outline-none ${
                        touched.lastName && errors.lastName
                          ? "bg-red-50 ring-1 ring-red-500"
                          : "focus:bg-neutral-100"
                      }`}
                    />
                    {touched.lastName && errors.lastName && (
                      <p className="mt-1 font-poppins text-xs text-red-600">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email Address (Sentence case) */}
                <div>
                  <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                    Email address *
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. adaeze@brandname.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-full transition-all duration-200 focus:outline-none ${
                      touched.email && errors.email
                        ? "bg-red-50 ring-1 ring-red-500"
                        : "focus:bg-neutral-100"
                    }`}
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 font-poppins text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Row 3: Company / Brand Name (Sentence case) */}
                <div>
                  <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                    Company/Brand name *
                  </label>
                  <input
                    ref={companyInputRef}
                    type="text"
                    placeholder="e.g. TravelBeta, NXTGEN"
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    onBlur={() => handleBlur("company")}
                    className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-full transition-all duration-200 focus:outline-none ${
                      touched.company && errors.company
                        ? "bg-red-50 ring-1 ring-red-500"
                        : "focus:bg-neutral-100"
                    }`}
                  />
                  {touched.company && errors.company && (
                    <p className="mt-1 font-poppins text-xs text-red-600">
                      {errors.company}
                    </p>
                  )}
                </div>

                {/* Row 4: Service Interested In (Sentence case) */}
                <div>
                  <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                    Service interested in *
                  </label>
                  <div className="relative">
                    <select
                      value={formData.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      onBlur={() => handleBlur("service")}
                      className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black rounded-full transition-all duration-200 cursor-pointer appearance-none focus:outline-none ${
                        touched.service && errors.service
                          ? "bg-red-50 ring-1 ring-red-500"
                          : "focus:bg-neutral-100"
                      }`}
                    >
                      <option value="">Select service type...</option>
                      <option value="video production">Video Production</option>
                      <option value="studio rental">Studio Rental</option>
                      <option value="digital campaign">
                        Digital Campaign / Marketing
                      </option>
                      <option value="event">Event / Activation</option>
                      <option value="photography">Photography</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-neutral-500">
                      <span className="text-xs">▼</span>
                    </div>
                  </div>
                  {touched.service && errors.service && (
                    <p className="mt-1 font-poppins text-xs text-red-600">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Row 5: How Did You Hear About Us? (Sentence case) */}
                <div>
                  <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                    How did you hear about us? *
                  </label>
                  <div className="relative">
                    <select
                      value={formData.referral}
                      onChange={(e) => handleChange("referral", e.target.value)}
                      onBlur={() => handleBlur("referral")}
                      className={`w-full bg-[#bbbbbb26] border-0 px-5 py-3.5 font-poppins text-sm text-black rounded-full transition-all duration-200 cursor-pointer appearance-none focus:outline-none ${
                        touched.referral && errors.referral
                          ? "bg-red-50 ring-1 ring-red-500"
                          : "focus:bg-neutral-100"
                      }`}
                    >
                      <option value="">Select an option...</option>
                      <option value="Referral / Word of Mouth">
                        Referral / Word of Mouth
                      </option>
                      <option value="Google Search">Google Search</option>
                      <option value="Social Media (Instagram, LinkedIn, TikTok)">
                        Social Media (Instagram, LinkedIn, TikTok)
                      </option>
                      <option value="Returning Client">Returning Client</option>
                      <option value="Event / Conference">
                        Event / Conference
                      </option>
                      <option value="Email / Newsletter">
                        Email / Newsletter
                      </option>
                      <option value="Others">Others</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-neutral-500">
                      <span className="text-xs">▼</span>
                    </div>
                  </div>
                  {touched.referral && errors.referral && (
                    <p className="mt-1 font-poppins text-xs text-red-600">
                      {errors.referral}
                    </p>
                  )}
                </div>

                {/* Row 6: Project Details / Message (Sentence case) */}
                <div>
                  <label className="block font-poppins text-xs font-semibold text-neutral-800 mb-1.5 text-left">
                    Project details / message *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="e.g. We’d like a 60-second brand video for a product launch in Lagos."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    className={`w-full bg-[#bbbbbb26] border-0 p-5 font-poppins text-sm text-black placeholder:text-neutral-400 rounded-2xl transition-all duration-200 resize-none leading-relaxed focus:outline-none ${
                      touched.message && errors.message
                        ? "bg-red-50 ring-1 ring-red-500"
                        : "focus:bg-neutral-100"
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p className="mt-1 font-poppins text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* File Sharing Notice */}
                <div className="p-5 bg-neutral-50 border border-neutral-100 rounded-xl text-xs font-poppins text-neutral-700 space-y-1.5 text-left">
                  <p className="font-semibold text-black">
                    Need to share files with your brief?
                  </p>
                  <p className="leading-relaxed">
                    You can upload documents, scripts, references, or visuals
                    using a file-sharing service like{" "}
                    <span className="font-semibold text-black underline">
                      Google Drive
                    </span>
                    ,{" "}
                    <span className="font-semibold text-black underline">
                      Dropbox
                    </span>
                    ,{" "}
                    <span className="font-semibold text-black underline">
                      OneDrive
                    </span>
                    , or{" "}
                    <span className="font-semibold text-black underline">
                      WeTransfer
                    </span>
                    , then paste the link in your message.
                  </p>
                  <p className="text-[11px] text-neutral-500 pt-0.5">
                    Please ensure the link has the right access permissions.
                    All shared files are kept completely confidential.
                  </p>
                </div>

                {/* Submit Button - Left Aligned */}
                <div className="pt-2 text-left">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-black hover:bg-neutral-800 text-white font-gobold text-sm sm:text-base font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer shadow-md flex items-center justify-center gap-3"
                  >
                    <span>SUBMIT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ========================================================
              DIRECT CONTACT (WHATSAPP & EMAIL)
              On pure white background, NO borders, NO card boxes
              ======================================================== */}
          <div className="mt-14 sm:mt-18 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 text-black">
            {/* WhatsApp Item */}
            <div className="flex flex-col items-start text-left">
              <span className="font-poppins text-xs text-neutral-500 mb-1">
                Chat with us on whatsapp
              </span>
              <a
                href="https://wa.me/2348167158932"
                target="_blank"
                rel="noreferrer"
                className="font-gobold text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-black hover:text-[#25D366] transition-colors flex items-center gap-3"
              >
                <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <FaWhatsapp className="w-4.5 h-4.5" />
                </span>
                <span>+234 816 715 8932</span>
              </a>
            </div>

            {/* Email Item */}
            <div className="flex flex-col items-start text-left">
              <span className="font-poppins text-xs text-neutral-500 mb-1">
                Send us an email
              </span>
              <a
                href="mailto:hello@nowon.media"
                className="font-gobold text-2xl sm:text-3xl lg:text-4xl font-bold uppercase text-black hover:text-brand-purple transition-colors flex items-center gap-3"
              >
                <span className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-4 h-4" />
                </span>
                <span>HELLO@NOWON.MEDIA</span>
              </a>
            </div>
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

export default ContactPage;
