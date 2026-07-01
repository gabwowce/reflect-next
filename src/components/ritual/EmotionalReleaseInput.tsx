"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface EmotionalReleaseInputProps {
  onSubmit: (heaviness: string) => void;
  moodContext?: { mood: number; stress: string; word?: string };
}

export function EmotionalReleaseInput({ onSubmit, moodContext }: EmotionalReleaseInputProps) {
  const t = useTranslations();
  const [heaviness, setHeaviness] = useState("");

  const handleSubmit = () => {
    if (heaviness.trim()) {
      onSubmit(heaviness.trim());
    }
  };

  const getGroundingText = () => {
    const stressLevel = moodContext?.stress || "medium";
    if (stressLevel === "high" || stressLevel === "very_high") {
      return t("ritual.emotional.grounding.high");
    }
    if (stressLevel === "low") {
      return t("ritual.emotional.grounding.low");
    }
    return t("ritual.emotional.grounding.medium");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg mx-auto px-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8 p-5 rounded-xl bg-secondary/30 border border-border/30"
      >
        <p className="text-muted-foreground font-body text-sm leading-relaxed">
          {getGroundingText()}
        </p>
      </motion.div>

      <div className="text-center mb-8">
        <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
          {t("ritual.emotional.title")}
        </h2>
        <p className="text-muted-foreground font-body text-sm">
          {t("ritual.emotional.subtitle")}
        </p>
      </div>

      <div className="space-y-6">
        <Textarea
          value={heaviness}
          onChange={(e) => setHeaviness(e.target.value)}
          placeholder={t("ritual.emotional.placeholder")}
          className="min-h-[100px] resize-none bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body text-base leading-relaxed"
        />

        <Button
          onClick={handleSubmit}
          disabled={!heaviness.trim()}
          className="w-full py-6 text-base font-display tracking-wide"
          variant="ritual"
        >
          {t("ritual.emotional.submitButton")}
        </Button>

        <p className="text-center text-xs text-muted-foreground/60 font-body">
          {t("ritual.emotional.footerNote")}
        </p>
      </div>
    </motion.div>
  );
}
