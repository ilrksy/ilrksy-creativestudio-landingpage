import { useState, useEffect, useRef, MouseEvent, FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { WordsPullUp } from "./components/WordsPullUp";
import { WordsPullUpMultiStyle } from "./components/WordsPullUpMultiStyle";
import { ScrollRevealText } from "./components/ScrollRevealText";
import { FeatureGrid } from "./components/FeatureGrid";
import { CustomCursor } from "./components/CustomCursor";

export default function App() {
  const [hoveredNavIdx, setHoveredNavIdx] = useState<number | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", project: "" });
  const [isIntroActive, setIsIntroActive] = useState(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  // Parallax effects
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroVideoY = useTransform(heroScroll, [0, 1], ["0%", "25%"]);
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "15%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0.3]);

  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const aboutCardY = useTransform(aboutScroll, [0, 1], ["40px", "-40px"]);

  const { scrollYProgress: featuresScroll } = useScroll({
    target: featuresRef,
    offset: ["start end", "end start"],
  });
  const featuresGridY = useTransform(featuresScroll, [0, 1], ["30px", "-30px"]);

  useEffect(() => {
    // Settle duration for hero section and intro transition screen
    const timer = setTimeout(() => {
      setIsIntroActive(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const navItems = ["Our story", "Collective", "Workshops", "Programs", "Inquiries"];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, item: string) => {
    e.preventDefault();
    if (item === "Inquiries") {
      setIsInquiryOpen(true);
      return;
    }

    const targetId = item.toLowerCase().replace(" ", "-");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setIsInquiryOpen(false);
      setFormSubmitted(false);
      setFormData({ name: "", email: "", project: "" });
    }, 2000);
  };

  const aboutHeadingSegments = [
    { text: "I am Aidil Asyraf, ", className: "font-normal" },
    { text: "a self-taught director. ", className: "italic font-serif text-primary" },
    { text: "I have skills in color grading, visual effects, and narrative design.", className: "font-normal" }
  ];

  const featuresHeaderSegments = [
    { text: "Studio-grade workflows for visionary creators.", className: "text-[#E1E0CC] block w-full text-center" },
    { text: "Built for pure vision. Powered by art.", className: "text-gray-500 block w-full text-center mt-3" }
  ];

  return (
    <div className="bg-black text-gray-300 min-h-screen selection:bg-primary selection:text-black overflow-x-hidden">
      <CustomCursor />
      
      {/* INITIAL LOAD TRANSITION OVERLAY */}
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{
              y: "-100%",
              transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
            }}
            className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center pointer-events-none"
          >
            {/* Ambient subtle noise overlay in loader */}
            <div className="noise-overlay opacity-[0.3] mix-blend-overlay pointer-events-none absolute inset-0 z-0" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.8, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="flex flex-col items-center gap-3 relative z-10"
            >
              <span className="text-lg font-medium tracking-[0.5em] uppercase text-[#E1E0CC] pl-[0.5em]">
                ILRKSY
              </span>
              <div className="w-10 h-[1px] bg-[#DEDBC8]/40" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: HERO */}
      <section ref={heroRef} className="h-screen w-full p-4 md:p-6 relative select-none animate-section" id="hero">
        <div className="rounded-2xl md:rounded-[2rem] overflow-hidden relative h-full w-full bg-neutral-950">
          
          {/* Background Video */}
          <motion.video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ y: heroVideoY, opacity: heroOpacity }}
            className="object-cover w-full h-[120%] absolute inset-0 z-0 pointer-events-none -top-[10%]"
          />

          {/* Noise Overlay */}
          <div className="noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none absolute inset-0 z-10" />

          {/* Gradient Overlay */}
          <div className="bg-gradient-to-b from-black/30 via-transparent to-black/75 absolute inset-0 z-10 pointer-events-none" />

          {/* Navbar */}
          <header className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-auto">
            <nav className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2.5 md:px-8 md:py-4 flex items-center justify-center border-b border-x border-neutral-900/40">
              <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
                {navItems.map((item, idx) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "-")}`}
                      onClick={(e) => handleNavClick(e, item)}
                      style={{
                        color: hoveredNavIdx === idx ? "#E1E0CC" : "rgba(225, 224, 204, 0.8)",
                        transition: "color 0.3s ease",
                      }}
                      onMouseEnter={() => setHoveredNavIdx(idx)}
                      onMouseLeave={() => setHoveredNavIdx(null)}
                      className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wide uppercase"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          {/* Hero Content (bottom-aligned) */}
          <motion.div style={{ y: heroContentY }} className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 lg:p-16 z-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-end max-w-7xl mx-auto">
              
              {/* Left 8 Columns - giant heading */}
              <div className="md:col-span-8 flex flex-col items-start select-none">
                <WordsPullUp
                  text="Ilrksy"
                  showAsterisk={true}
                  className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.8] tracking-[-0.07em]"
                />
              </div>

              {/* Right 4 Columns - text + button */}
              <div className="md:col-span-4 flex flex-col items-start gap-6 md:pl-4">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm md:text-base leading-[1.3]"
                  style={{ color: "rgba(225, 224, 204, 0.8)" }}
                >
                  Ilrksy is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
                </motion.p>

                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIsInquiryOpen(true)}
                  className="bg-primary rounded-full pl-5 pr-1.5 py-1.5 text-black font-medium text-sm sm:text-base flex items-center justify-between gap-2 hover:gap-4 transition-all duration-300 group cursor-pointer"
                >
                  <span>Join the lab</span>
                  <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </motion.button>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: ABOUT */}
      <section
        ref={aboutRef}
        className="bg-black py-24 px-4 sm:px-6 md:py-36 md:px-12 flex flex-col items-center justify-center relative z-20"
        id="our-story"
      >
        <motion.div style={{ y: aboutCardY }} className="bg-[#101010] rounded-3xl p-8 sm:p-12 md:p-16 max-w-5xl w-full text-center border border-neutral-900 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Accent Tag */}
          <span className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.25em] font-bold block mb-8">
            Visual arts
          </span>

          {/* Staggered Heading with Custom Segment Styles */}
          <WordsPullUpMultiStyle
            segments={aboutHeadingSegments}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[1] sm:leading-[0.95] tracking-tight mb-12"
          />

          {/* Divider line */}
          <div className="w-16 h-[1px] bg-primary/25 mx-auto mb-12" />

          {/* Scroll-Linked Text Reveal Body */}
          <ScrollRevealText
            text="Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
            className="text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed text-justify justify-center font-light"
          />

        </motion.div>
      </section>

      {/* SECTION 3: FEATURES */}
      <section
        ref={featuresRef}
        className="min-h-screen bg-black relative py-24 px-4 sm:px-6 md:py-36 md:px-12 overflow-hidden flex flex-col justify-center"
        id="collective"
      >
        {/* Subtle background noise overlay */}
        <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none z-0" />

        <motion.div style={{ y: featuresGridY }} className="max-w-7xl mx-auto w-full relative z-10">
          
          {/* Section Header */}
          <div className="mb-16 md:mb-24">
            <WordsPullUpMultiStyle
              segments={featuresHeaderSegments}
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal max-w-4xl mx-auto flex flex-col items-center gap-1 leading-tight"
            />
          </div>

          {/* Features Bento/Grid */}
          <FeatureGrid />

        </motion.div>
      </section>

      {/* LAB INQUIRY MODAL */}
      <AnimatePresence>
        {isInquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInquiryOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#101010] border border-neutral-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative overflow-hidden shadow-2xl z-10"
            >
              
              {/* Noise overlay inside modal */}
              <div className="noise-overlay opacity-[0.3] mix-blend-overlay pointer-events-none absolute inset-0 z-0" />

              {/* Close Button */}
              <button
                onClick={() => setIsInquiryOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer p-1 rounded-full hover:bg-neutral-900 z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-medium text-[#E1E0CC] mb-2 tracking-tight">
                  Ilrksy Lab Intake
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-6 leading-relaxed">
                  Apply to join our network or collaborate on your next digital piece.
                </p>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <ArrowRight className="w-6 h-6 text-primary rotate-45" />
                    </div>
                    <h4 className="text-lg font-medium text-primary mb-1">Inquiry Dispatched</h4>
                    <p className="text-gray-400 text-sm">We will transmit our response shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#E1E0CC]/60 mb-1 font-medium">
                        Identity / Brand Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aidil Asyraf"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-[#E1E0CC] placeholder-neutral-700 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#E1E0CC]/60 mb-1 font-medium">
                        Secure Contact Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. director@ilrksylab.io"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-[#E1E0CC] placeholder-neutral-700 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[#E1E0CC]/60 mb-1 font-medium">
                        Creative Intent
                      </label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Describe your vision, medium, or query..."
                        value={formData.project}
                        onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-[#E1E0CC] placeholder-neutral-700 focus:outline-none focus:border-primary transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-[#c9c6b4] text-black font-semibold text-sm py-3 rounded-lg transition-colors cursor-pointer mt-2"
                    >
                      Transmit Intake
                    </button>
                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
