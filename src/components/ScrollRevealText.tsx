import { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "motion/react";

interface AnimatedLetterProps {
  key?: any;
  char: string;
  index: number;
  totalChars: number;
  scrollYProgress: MotionValue<number>;
}

export function AnimatedLetter({ char, index, totalChars, scrollYProgress }: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);
  
  // Transitions opacity from 0.2 to 1 based on scroll position in the calculated range
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Group characters into words to prevent awkward line breaks on individual characters
  const words = text.split(" ");
  let globalCharIndex = 0;

  const wordsWithIndices = words.map((word) => {
    const chars = word.split("");
    const charsWithIndices = chars.map((char) => {
      const idx = globalCharIndex;
      globalCharIndex++;
      return { char, index: idx };
    });
    
    // Account for space between words in globalCharIndex tracking
    globalCharIndex++; 
    
    return {
      word,
      chars: charsWithIndices,
    };
  });

  const totalChars = text.length;

  return (
    <p ref={containerRef} className={`inline-flex flex-wrap ${className}`}>
      {wordsWithIndices.map((wordData, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
          {wordData.chars.map((charData) => (
            <AnimatedLetter
              key={charData.index}
              char={charData.char}
              index={charData.index}
              totalChars={totalChars}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </span>
      ))}
    </p>
  );
}
