"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export type RitualType = "open" | "decision" | "emotional" | "daily";

const ritualOptionTypes: RitualType[] = ["open", "decision", "emotional", "daily"];

interface RitualTypeSelectorProps {
  onSelect: (type: RitualType) => void;
}

export function RitualTypeSelector({ onSelect }: RitualTypeSelectorProps) {
  const t = useTranslations();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg mx-auto px-6"
    >
      <div className="text-center mb-10">
        <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
          {t("ritual.typeSelector.title")}
        </h2>
        <p className="text-muted-foreground font-body text-sm">
          {t("ritual.typeSelector.subtitle")}
        </p>
      </div>

      <div className="space-y-3">
        {ritualOptionTypes.map((type, index) => (
          <motion.button
            key={type}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(type)}
            className="w-full p-5 rounded-xl text-left transition-all duration-200 font-body border bg-card/50 border-border/30 hover:bg-card hover:border-border/50 group"
          >
            <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors mb-1">
              {t(`ritual.typeSelector.options.${type}.title`)}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t(`ritual.typeSelector.options.${type}.description`)}
            </p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
