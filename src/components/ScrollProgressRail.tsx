"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#7b61ff] via-[#00f5d4] to-[#f59e0b]"
      />
    </div>
  );
}
