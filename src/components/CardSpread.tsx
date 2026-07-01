"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { TarotCard } from "./TarotCard";
import { Button } from "@/components/ui/button";
import { translatePosition, type DrawnCard, type Spread } from "@/data/tarotDeck";

interface CardSpreadProps {
  cards: DrawnCard[];
  question: string;
  spread: Spread;
  onRequestReading: () => void;
  isLoading?: boolean;
}

export function CardSpread({ cards, question, spread, onRequestReading, isLoading }: CardSpreadProps) {
  const t = useTranslations();
  const [revealedCount, setRevealedCount] = useState(0);

  const handleCardFlip = () => {
    setRevealedCount((prev) => prev + 1);
  };

  const allRevealed = revealedCount >= cards.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto px-4"
    >
      <div className="text-center mb-10">
        <p className="text-ritual text-muted-foreground text-sm mb-2">
          {t("ritual.cardSpread.yourQuestion")}
        </p>
        <h2 className="font-display text-xl sm:text-2xl text-foreground max-w-md mx-auto leading-relaxed">
          "{question}"
        </h2>
        <p className="text-xs text-muted-foreground/60 mt-2 font-body">
          {t(`ritual.spreadNames.${spread.id}`, { defaultValue: spread.name })} · {spread.cardCount}{" "}
          {spread.cardCount === 1 ? t("ritual.cardSpread.cardCountOne") : t("ritual.cardSpread.cardCountMany")}
        </p>
      </div>

      <div className={`flex flex-wrap justify-center gap-6 sm:gap-10 mb-12 ${
        cards.length === 5 ? 'max-w-3xl mx-auto' : ''
      }`}>
        {cards.map((card, index) => (
          <TarotCard
            key={card.id}
            card={card}
            position={translatePosition(card.positionLabel, t)}
            index={index}
            onFlip={handleCardFlip}
          />
        ))}
      </div>

      {allRevealed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <p className="text-muted-foreground font-body text-sm mb-6">
            {t("ritual.cardSpread.drawnPrompt")}
          </p>
          <Button
            onClick={onRequestReading}
            disabled={isLoading}
            variant="ritual"
            className="px-10 py-6 text-base"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="inline-block w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                />
                {t("ritual.cardSpread.contemplating")}
              </span>
            ) : (
              t("ritual.cardSpread.revealButton")
            )}
          </Button>
        </motion.div>
      )}

      {!allRevealed && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-muted-foreground/60 text-sm font-body"
        >
          {t("ritual.cardSpread.tapHint")}
        </motion.p>
      )}
    </motion.div>
  );
}
