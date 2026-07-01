"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SaveIndicator } from "./SaveIndicator";

interface CollapsibleSectionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  saveStatus?: "idle" | "saving" | "saved";
  children: React.ReactNode;
}

export function CollapsibleSection({
  title,
  isOpen,
  onToggle,
  saveStatus = "idle",
  children,
}: CollapsibleSectionProps) {
  return (
    <div className="bg-card/30 backdrop-blur-sm border border-border/30 rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-card/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg sm:text-xl text-foreground">
            {title}
          </h2>
          {saveStatus !== "idle" && (
            <SaveIndicator status={saveStatus} />
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
