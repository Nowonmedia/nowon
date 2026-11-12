import React, { useState, useEffect } from "react";
import Navbar from "../layout/Navbar";
import SectionHeader from "../ui/SectionHeader";
import SectionBadge from "../ui/SectionBadge";
import PreFooterCta from "../layout/PreFooterCta";
import Footer from "../layout/Footer";
import BottomNowOnShowcase from "../layout/BottomNowOnShowcase";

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

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative bg-brand-black min-h-screen text-white selection:bg-brand-green selection:text-black">
      <Navbar />

      <main>
        {/* ========================================================
            HERO SECTION (NEON GREEN)
            ======================================================== */}
        <section className="relative w-full bg-brand-green text-black pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 overflow-hidden">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 flex flex-col items-center text-center">
            {/* Badge */}
            <SectionBadge label="CONTACT US" shadowColor="#663366" />

            {/* Headline */}
            <h1 className="font-gobold font-bold uppercase tracking-tight text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.98] max-w-4xl mx-auto">
              LET’S BRING YOUR NEXT BIG IDEA TO LIFE
            </h1>

            {/* Subtitle */}
            <p className="mt-4 font-poppins text-black/80 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Whether you’re planning a video shoot, digital campaign, studio session, or live activation, we’d love to hear about it.
            </p>
          </div>
        </section>

        {/* ========================================================
            FORM SECTION (OVERLAPPING WHITE CARD)
            ======================================================== */}
        <section className="relative w-full bg-white text-black pb-20 pt-0">
          <div className="max-w-360 2xl:max-w-400 mx-auto px-8 sm:px-14 lg:px-20 xl:px-28 -mt-12 sm:-mt-16 relative z-10">
            <div className="max-w-2xl mx-auto bg-white border-2 border-black shadow-[8px_8px_0px_#000000] p-6 sm:p-10 md:p-12 rounded-none">
              <h2 className="font-gobold font-bold uppercase text-2xl sm:text-3xl text-black tracking-wide">
                START A CONVERSATION
              </h2>
              <p className="font-poppins text-xs sm:text-sm text-neutral-600 mt-1">
                Tell us about what you’re working on and how we can help.
              </p>
              <div className="mt-3 inline-block bg-neutral-100 border border-neutral-300 px-3 py-1 text-[11px] font-mono text-neutral-600">
                Response time: 24 - 48 hours
              </div>

              {submitted ? (
                <div className="mt-8 p-6 bg-brand-green/20 border-2 border-black text-center">
                  <h3 className="font-gobold text-2xl font-bold uppercase text-black">
                    MESSAGE RECEIVED!
                  </h3>
                  <p className="font-poppins text-sm text-neutral-800 mt-2">
                    Thank you for reaching out. We will review your brief and get back to you within 24–48 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {/* Row 1: First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Adaeze"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                      />
                    </div>

                    <div>
                      <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Okeke"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. adaeze@brandname.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                    />
                  </div>

                  {/* Company/Brand */}
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Company/Brand Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. TravelBeta, NXTGEN"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                    />
                  </div>

                  {/* Service of Interest */}
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Service of Interest
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                    >
                      <option value="">Select a service...</option>
                      <option value="media">Now On Media</option>
                      <option value="360-digitals">Now On 360° Digitals</option>
                      <option value="studios">Now On Studios</option>
                      <option value="experiential">Now On Experiential</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  {/* How did you hear about us? */}
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                      How did you hear about us?
                    </label>
                    <select
                      value={formData.referral}
                      onChange={(e) =>
                        setFormData({ ...formData, referral: e.target.value })
                      }
                      className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none"
                    >
                      <option value="">Select an option...</option>
                      <option value="social">Social Media</option>
                      <option value="referral">Referral / Word of Mouth</option>
                      <option value="search">Search Engine</option>
                      <option value="event">Event / Activation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-poppins text-xs font-semibold text-neutral-700 uppercase mb-1">
                      Project Details / Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="e.g. We’d like a 60-second brand video for a product launch in Lagos."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-neutral-100 border border-neutral-300 px-4 py-3 font-poppins text-sm text-black focus:outline-none focus:border-black rounded-none resize-none"
                    />
                  </div>

                  {/* File Sharing Notice */}
                  <div className="p-4 bg-neutral-50 border border-neutral-200 text-xs font-poppins text-neutral-600 space-y-1">
                    <p className="font-semibold text-black">
                      Need to share files with your brief?
                    </p>
                    <p>
                      You can upload documents, scripts, references, or assets using a file-sharing service like Google Drive, Dropbox, OneDrive, or WeTransfer, then paste the link in your message.
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Please ensure the link has the right access permissions. All shared files are kept completely confidential.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-black hover:bg-neutral-800 text-white font-gobold text-sm sm:text-base font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer shadow-md rounded-none"
                    >
                      SUBMIT →
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Contact Links */}
            <div className="max-w-2xl mx-auto mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
              <div>
                <span className="font-poppins text-xs text-neutral-500 uppercase tracking-wider block mb-1">
                  Chat on Whatsapp
                </span>
                <a
                  href="https://wa.me/2348167158932"
                  target="_blank"
                  rel="noreferrer"
                  className="font-gobold text-xl sm:text-2xl font-bold uppercase text-brand-green hover:underline flex items-center justify-center sm:justify-start gap-2"
                >
                  <span>💬</span>
                  <span>+234 816 715 8932</span>
                </a>
              </div>

              <div>
                <span className="font-poppins text-xs text-neutral-500 uppercase tracking-wider block mb-1">
                  Send us an email
                </span>
                <a
                  href="mailto:hello@nowon.media"
                  className="font-gobold text-xl sm:text-2xl font-bold uppercase text-black hover:text-brand-purple transition-colors"
                >
                  HELLO@NOWON.MEDIA
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Last 4 Shared Sections: Work With Us -> CTA -> Footer -> NOW ON Showcase */}
        <SectionHeader title="WORK WITH US!" theme="light" />
        <PreFooterCta />
        <Footer />
        <BottomNowOnShowcase />
      </main>
    </div>
  );
};

export default ContactPage;
