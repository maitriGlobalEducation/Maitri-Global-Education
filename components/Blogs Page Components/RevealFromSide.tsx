"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

interface RevealFromSideProps {
  children: ReactNode;
  direction: "left" | "right";
  delay?: number;
  className?: string;
}

export default function RevealFromSide({
  children,
  direction,
  delay = 0,
  className,
}: RevealFromSideProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");

    const updateScreen = () => setIsMobile(mediaQuery.matches);

    updateScreen();
    mediaQuery.addEventListener("change", updateScreen);

    return () => mediaQuery.removeEventListener("change", updateScreen);
  }, []);

  const initialX = isMobile ? 0 : direction === "left" ? -65 : 65;

  return (
    <motion.div
      key={isMobile ? "mobile" : "desktop"}
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              x: initialX,
              y: isMobile ? 20 : 0,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
