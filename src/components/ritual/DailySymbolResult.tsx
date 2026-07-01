"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { localizeCard, type DrawnCard } from "@/data/tarotDeck";

interface DailySymbolResultProps {
  card: DrawnCard;
  reflection: string;
  onComplete: () => void;
}

export function DailySymbolResult({ card: rawCard, reflection, onComplete }: DailySymbolResultProps) {
  const t = useTranslations();
  const locale = useLocale();
  const card = localizeCard(rawCard, locale);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md mx-auto px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="w-24 sm:w-28 aspect-[2/3.5] mx-auto rounded-lg shadow-mystical overflow-hidden relative mb-4">
          <img
            src={card.imageUrl}
            alt={card.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: card.orientation === "reversed" ? "rotate(180deg)" : "none" }}
          />
        </div>
        <h3 className="font-display text-xl text-foreground">
          {card.name}
        </h3>
        {card.orientation === "reversed" && (
          <p className="text-xs text-tarot-gold/70 font-body mt-1">
            {t("ritual.card.reversed")}
          </p>
        )}
      </motion.div>

      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px w-12 bg-border" />
        <div className="w-1.5 h-1.5 rounded-full bg-tarot-gold/50" />
        <div className="h-px w-12 bg-border" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="font-body text-foreground/90 leading-relaxed text-base mb-10"
      >
        {reflection}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Button
          onClick={onComplete}
          variant="ghost"
          className="text-muted-foreground hover:text-foreground"
        >
          {t("ritual.daily.closeButton")}
        </Button>
      </motion.div>
    </motion.div>
  );
}
