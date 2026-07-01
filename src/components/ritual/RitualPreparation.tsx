"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { useAmbientSound } from "@/contexts/AmbientSoundContext";

interface RitualPreparationProps {
  onContinue: () => void;
}

export function RitualPreparation({ onContinue }: RitualPreparationProps) {
  const t = useTranslations();
  const { enabled: soundEnabled, toggle: toggleSound } = useAmbientSound();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg mx-auto px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-8"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-border bg-card/50 shadow-soft">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full bg-ritual/20 border border-ritual/30"
          />
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="font-display text-3xl sm:text-4xl text-foreground mb-4"
      >
        {t("ritual.preparation.title")}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="space-y-6 mb-10"
      >
        <p className="text-muted-foreground font-body leading-relaxed">
          {t("ritual.preparation.intro")}
        </p>

        <div className="bg-card/30 border border-border/50 rounded-xl p-5">
          <p className="text-foreground/80 font-body text-sm leading-relaxed mb-4">
            {t("ritual.preparation.note")}
          </p>

          <button
            onClick={toggleSound}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-body text-sm"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            {soundEnabled ? t("ritual.preparation.soundOn") : t("ritual.preparation.soundOff")}
          </button>
        </div>

        <p className="text-muted-foreground/60 font-body text-xs italic">
          {t("ritual.preparation.readyHint")}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <Button
          onClick={onContinue}
          variant="ritual"
          size="lg"
          className="px-10 py-6 text-base"
        >
          {t("ritual.preparation.continueButton")}
        </Button>
      </motion.div>
    </motion.div>
  );
}
