import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

interface ChecklistItem {
  id: string;
  text: string;
}

interface FeatureCardProps {
  number: string;
  title: string;
  iconUrl: string;
  items: ChecklistItem[];
  variants: any;
}

function DetailFeatureCard({ number, title, iconUrl, items, variants }: FeatureCardProps) {
  return (
    <motion.div
      variants={variants}
      className="bg-[#212121] rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full border border-neutral-800 hover:border-neutral-700 transition-colors duration-300 relative group"
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <img
            src={iconUrl}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover"
          />
          <span className="font-mono text-xs text-[#E1E0CC]/40 tracking-widest">{number}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-medium text-[#E1E0CC] mb-4 tracking-tight">
          {title}
        </h3>

        <ul className="space-y-3 mb-6">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-3">
              <span className="mt-1 flex-shrink-0 text-[#DEDBC8]">
                <Check className="w-4 h-4" />
              </span>
              <span className="text-gray-400 text-xs sm:text-sm leading-snug">
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#inquiries"
        className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#DEDBC8] hover:text-white transition-colors duration-300 w-fit group/link"
      >
        <span>Learn more</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 -rotate-45" />
      </a>
    </motion.div>
  );
}

export function FeatureGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const card2Items = [
    { id: "2-1", text: "Real-time collaborative sequencing" },
    { id: "2-2", text: "Multi-track timeline organization" },
    { id: "2-3", text: "Interactive media asset feeds" },
    { id: "2-4", text: "Granular build & version history" },
  ];

  const card3Items = [
    { id: "3-1", text: "AI-powered creative feedback loops" },
    { id: "3-2", text: "Timecoded and categorized director notes" },
    { id: "3-3", text: "Direct plugin and workspace integrations" },
  ];

  const card4Items = [
    { id: "4-1", text: "Complete distraction-free notification silencing" },
    { id: "4-2", text: "Generative generative ambient soundscapes" },
    { id: "4-3", text: "Unified calendar and program scheduling" },
  ];

  return (
    <motion.div
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[480px] gap-3 sm:gap-2 md:gap-1 w-full max-w-7xl mx-auto z-10 relative"
    >
      {/* Card 1 - Video Card */}
      <motion.div
        variants={cardVariants}
        className="relative overflow-hidden rounded-2xl h-80 sm:h-96 lg:h-full border border-neutral-800 flex flex-col justify-end p-6 md:p-8 group cursor-pointer"
      >
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full absolute inset-0 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        <div className="relative z-20">
          <p className="text-xl sm:text-2xl font-medium text-[#E1E0CC] tracking-tight">
            Your creative canvas.
          </p>
        </div>
      </motion.div>

      {/* Card 2 */}
      <DetailFeatureCard
        number="01"
        title="Project Storyboard."
        iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
        items={card2Items}
        variants={cardVariants}
      />

      {/* Card 3 */}
      <DetailFeatureCard
        number="02"
        title="Smart Critiques."
        iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
        items={card3Items}
        variants={cardVariants}
      />

      {/* Card 4 */}
      <DetailFeatureCard
        number="03"
        title="Immersion Capsule."
        iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
        items={card4Items}
        variants={cardVariants}
      />
    </motion.div>
  );
}
