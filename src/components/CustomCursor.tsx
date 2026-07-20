import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Use framer-motion motion values for high-performance position updates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Configure smooth spring animations
  const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on desktop/devices with fine pointer capability
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    // Listen for hover events on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if target or parent is interactive
      const isInteractive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer");

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        translateX: cursorX,
        translateY: cursorY,
        x: "-50%",
        y: "-50%",
      }}
      animate={{
        width: isHovered ? 40 : 10,
        height: isHovered ? 40 : 10,
        backgroundColor: isHovered ? "rgba(222, 219, 200, 0.15)" : "#DEDBC8",
        borderColor: isHovered ? "#DEDBC8" : "transparent",
        borderWidth: isHovered ? 1 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 28,
      }}
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[99999] mix-blend-difference hidden md:block"
    />
  );
}
