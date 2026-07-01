"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Wind,
  Sunrise,
  Heart,
  Sparkles,
  Feather,
  Compass,
  Moon,
  CloudFog,
  HelpCircle,
  Waves,
  Zap,
  CloudRain,
  Flame,
  BatteryLow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface PostRitualReflectionProps {
  onComplete: (emotion: string, note?: string) => void;
}

const emotions: { value: string; icon: LucideIcon }[] = [
  { value: "calm", icon: Wind },
  { value: "hopeful", icon: Sunrise },
  { value: "grateful", icon: Heart },
  { value: "inspired", icon: Sparkles },
  { value: "lighter", icon: Feather },
  { value: "curious", icon: Compass },
  { value: "reflective", icon: Moon },
  { value: "uncertain", icon: CloudFog },
  { value: "confused", icon: HelpCircle },
  { value: "overwhelmed", icon: Waves },
  { value: "anxious", icon: Zap },
  { value: "sad", icon: CloudRain },
  { value: "frustrated", icon: Flame },
  { value: "tired", icon: BatteryLow },
];

export function PostRitualReflection({ onComplete }: PostRitualReflectionProps) {
  const t = useTranslations();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);

  const handleComplete = () => {
    if (selectedEmotion) {
      onComplete(selectedEmotion, note.trim() || undefined);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-2xl mx-auto px-6 text-center"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="font-display text-2xl sm:text-3xl text-foreground mb-3"
      >
        {t("ritual.reflection.title")}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-muted-foreground font-body mb-8"
      >
        {t("ritual.reflection.subtitle")}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 mb-8"
      >
        {emotions.map(({ value, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setSelectedEmotion(value)}
            className={`flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl font-body text-xs sm:text-sm transition-all ${
              selectedEmotion === value
                ? "bg-primary text-primary-foreground"
                : "bg-card/50 border border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.5} />
            <span>{t(`ritual.reflection.emotions.${value}`)}</span>
          </button>
        ))}
      </motion.div>

      {selectedEmotion && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          {!showNote ? (
            <button
              onClick={() => setShowNote(true)}
              className="text-muted-foreground/70 font-body text-sm hover:text-muted-foreground transition-colors"
            >
              {t("ritual.reflection.addNote")}
            </button>
          ) : (
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("ritual.reflection.notePlaceholder")}
              className="min-h-[100px] resize-none bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body text-sm"
            />
          )}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Button
          onClick={handleComplete}
          disabled={!selectedEmotion}
          variant="ritual"
          size="lg"
          className="px-10 py-6 text-base"
        >
          {t("ritual.reflection.completeButton")}
        </Button>
      </motion.div>
    </motion.div>
  );
}
