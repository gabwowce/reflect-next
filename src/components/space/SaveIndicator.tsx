"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SaveIndicatorProps {
  status: "idle" | "saving" | "saved";
}

export function SaveIndicator({ status }: SaveIndicatorProps) {
  return (
    <AnimatePresence>
      {status !== "idle" && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-xs text-muted-foreground/50 font-body"
        >
          {status === "saving" ? "Saving..." : "Saved quietly"}
        </motion.span>
      )}
    </AnimatePresence>
  );
}
