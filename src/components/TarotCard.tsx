"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { localizeCard, type DrawnCard } from "@/data/tarotDeck";

interface TarotCardProps {
  card: DrawnCard;
  position: string;
  index: number;
  onFlip?: () => void;
  isRevealed?: boolean;
}

function getSuitSymbol(suit?: string): string {
  switch (suit) {
    case "wands": return "🜂";
    case "cups": return "🜄";
    case "swords": return "🜁";
    case "pentacles": return "🜃";
    default: return "✧";
  }
}

function getDisplayNumeral(card: DrawnCard): string {
  if (card.arcana === "major") {
    const romanNumerals = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
                          "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
    return romanNumerals[card.number || 0];
  }

  if (card.rank) {
    const rankDisplay: Record<string, string> = {
      ace: "A", two: "2", three: "3", four: "4", five: "5",
      six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
      page: "P", knight: "Kn", queen: "Q", king: "K"
    };
    return rankDisplay[card.rank] || card.rank;
  }

  return "";
}

export function TarotCard({ card: rawCard, position, index, onFlip, isRevealed = false }: TarotCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const card = localizeCard(rawCard, locale);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (!isFlipped && !isRevealed) {
      setIsFlipped(true);
      onFlip?.();
    }
  };

  const showFront = isFlipped || isRevealed;
  const isReversed = card.orientation === "reversed";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="flex flex-col items-center gap-3"
    >
      <span className="text-sm font-body text-muted-foreground tracking-wide uppercase">
        {position}
      </span>

      <motion.div
        onClick={handleClick}
        className="relative w-28 sm:w-36 md:w-40 aspect-[2/3.5] cursor-pointer"
        whileHover={!showFront ? { scale: 1.02 } : {}}
        whileTap={!showFront ? { scale: 0.98 } : {}}
        style={{ perspective: 1000 }}
      >
        <motion.div
          className="relative w-full h-full"
          initial={false}
          animate={{ rotateY: showFront ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Card Back */}
          <div
            className="absolute inset-0 rounded-xl bg-tarot-midnight shadow-mystical overflow-hidden border border-tarot-gold/30"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="absolute inset-0 flex items-center justify-center p-2">
              <div className="w-full h-full border border-tarot-gold/30 rounded-lg flex items-center justify-center">
                <div className="w-[78%] h-[85%] border border-tarot-gold/20 rounded flex items-center justify-center">
                  <svg viewBox="0 0 100 140" className="w-3/4 h-3/4">
                    <path
                      d="M50 28a18 18 0 1 0 16 24.6A13.5 13.5 0 0 1 50 28z"
                      fill="hsl(var(--tarot-gold))"
                      fillOpacity="0.45"
                    />
                    <motion.g
                      animate={{ opacity: [0.35, 0.8, 0.35] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      stroke="hsl(var(--tarot-gold))"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                    >
                      <line x1="50" y1="70" x2="50" y2="118" />
                      <line x1="26" y1="94" x2="74" y2="94" />
                      <line x1="34" y1="78" x2="66" y2="110" />
                      <line x1="66" y1="78" x2="34" y2="110" />
                    </motion.g>
                    <circle cx="50" cy="94" r="3.5" fill="hsl(var(--tarot-gold))" fillOpacity="0.7" />
                    <circle cx="14" cy="14" r="1.4" fill="hsl(var(--tarot-gold))" fillOpacity="0.5" />
                    <circle cx="86" cy="14" r="1.4" fill="hsl(var(--tarot-gold))" fillOpacity="0.5" />
                    <circle cx="14" cy="126" r="1.4" fill="hsl(var(--tarot-gold))" fillOpacity="0.5" />
                    <circle cx="86" cy="126" r="1.4" fill="hsl(var(--tarot-gold))" fillOpacity="0.5" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-tarot-midnight/60 to-transparent" />
          </div>

          {/* Card Front */}
          <div
            className="absolute inset-0 rounded-xl bg-card shadow-mystical overflow-hidden border border-border"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div
              className="relative h-full w-full"
              style={{ transform: isReversed ? "rotate(180deg)" : "none" }}
            >
              <img
                src={card.imageUrl}
                alt={card.name}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tarot-midnight/80 via-transparent to-tarot-midnight/40" />

              <div className="absolute top-2 left-2 right-2 flex justify-between items-center text-xs text-tarot-cream/90">
                <span>{getDisplayNumeral(card)}</span>
                <span className="text-lg">{getSuitSymbol(card.suit)}</span>
              </div>

              <h3 className="absolute bottom-2 left-0 right-0 text-center font-display text-base sm:text-lg text-tarot-cream leading-tight px-2">
                {card.name}
              </h3>

              {isReversed && (
                <div
                  className="absolute top-9 left-0 right-0 flex justify-center"
                  style={{ transform: "rotate(180deg)" }}
                >
                  <span className="text-[10px] text-tarot-gold/90 font-body uppercase tracking-widest bg-background/80 px-2 py-0.5 rounded">
                    {t("ritual.card.reversed")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {!showFront && (
        <span className="text-xs text-muted-foreground/60 font-body italic">
          {t("ritual.card.tapToReveal")}
        </span>
      )}
    </motion.div>
  );
}
