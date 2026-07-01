"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbs = [
  { className: "top-[8%] left-[12%] w-72 h-72 bg-tarot-lavender/15", duration: 16, delay: 0 },
  { className: "top-[45%] right-[8%] w-80 h-80 bg-tarot-gold/10", duration: 20, delay: 2 },
  { className: "bottom-[10%] left-[30%] w-60 h-60 bg-ritual/10", duration: 18, delay: 4 },
];

export function AmbientBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          initial={{ opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.35 }
              : { opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }
          }
          transition={
            reduceMotion
              ? { duration: 1.5 }
              : { duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ))}
    </div>
  );
}
