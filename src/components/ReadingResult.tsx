"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { localizeCard, type DrawnCard } from "@/data/tarotDeck";

interface ReadingResultProps {
  cards: DrawnCard[];
  question: string;
  reading: string;
  onStartOver: () => void;
  continueLabel?: string;
}

export function ReadingResult({ cards, question, reading, onStartOver, continueLabel }: ReadingResultProps) {
  const t = useTranslations();
  const locale = useLocale();
  const paragraphs = reading.split('\n\n').filter(p => p.trim());

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-2xl mx-auto px-6 pb-16"
    >
      <div className="text-center mb-10">
        <p className="text-ritual text-muted-foreground text-sm mb-2">
          {t("ritual.readingResult.yourReflection")}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-foreground leading-relaxed">
          "{question}"
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {cards.map((rawCard, index) => {
          const card = localizeCard(rawCard, locale);
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 sm:w-20 aspect-[2/3.5] rounded-lg shadow-mystical overflow-hidden relative mb-2">
                <img
                  src={card.imageUrl}
                  alt={card.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: card.orientation === "reversed" ? "rotate(180deg)" : "none" }}
                />
              </div>
              <p className="text-xs text-muted-foreground font-body">
                {card.name}
              </p>
              {card.orientation === "reversed" && (
                <p className="text-[10px] text-tarot-gold/70 font-body">
                  {t("ritual.card.reversed")}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mb-10">
        <div className="h-px w-16 bg-border" />
        <div className="w-2 h-2 rounded-full bg-tarot-gold/50" />
        <div className="h-px w-16 bg-border" />
      </div>

      <div className="space-y-6">
        {paragraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="font-body text-foreground/90 leading-relaxed text-base"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 p-6 rounded-xl bg-secondary/50 border border-border/50"
      >
        <p className="text-ritual text-muted-foreground text-sm text-center leading-relaxed">
          {t("ritual.readingResult.disclaimerLine1")}
          <br />
          {t("ritual.readingResult.disclaimerLine2")}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-10 text-center"
      >
        <Button
          onClick={onStartOver}
          variant="ghost"
          className="text-muted-foreground hover:text-foreground"
        >
          {continueLabel ?? t("ritual.readingResult.continueDefault")}
        </Button>
      </motion.div>
    </motion.div>
  );
}
