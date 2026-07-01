"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

interface RitualPaywallProps {
  readingPreview: string;
  onUnlockReading: () => void;
  onContinueFree: () => void;
}

export function RitualPaywall({ readingPreview, onUnlockReading, onContinueFree }: RitualPaywallProps) {
  const t = useTranslations();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-2xl mx-auto px-6"
    >
      <div className="mb-8">
        <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-4 text-center">
          {t("ritual.paywall.title")}
        </h2>

        <div className="bg-card/30 border border-border/50 rounded-xl p-6 relative">
          <p className="font-body text-foreground/90 leading-relaxed whitespace-pre-line">
            {readingPreview}
          </p>

          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card/80 to-transparent rounded-b-xl" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center mb-8"
      >
        <p className="text-muted-foreground font-body mb-6">
          {t("ritual.paywall.continueText")}
        </p>

        <div className="bg-card/40 border border-tarot-gold/30 rounded-xl p-5 text-left max-w-sm mx-auto mb-6">
          <h3 className="font-display text-lg text-foreground mb-1">{t("ritual.paywall.unlockTitle")}</h3>
          <p className="text-muted-foreground font-body text-sm mb-3">
            {t("ritual.paywall.unlockDesc")}
          </p>
          <div className="flex items-baseline gap-1 mb-4">
            <span className="font-display text-xl text-foreground">€1</span>
            <span className="text-muted-foreground font-body text-xs">{t("ritual.paywall.priceOneTime")}</span>
          </div>
          <Button
            variant="ritual"
            className="w-full"
            onClick={onUnlockReading}
            disabled
          >
            {t("ritual.paywall.comingSoon")}
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
          <Link href="/membership" className="text-muted-foreground hover:text-foreground transition-colors font-body">
            {t("ritual.paywall.plusLink")}
          </Link>
          <span className="hidden sm:inline text-muted-foreground/40">•</span>
          <Link href="/membership" className="text-muted-foreground hover:text-foreground transition-colors font-body">
            {t("ritual.paywall.premiumLink")}
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center border-t border-border/30 pt-6"
      >
        <Button
          variant="ghost"
          onClick={onContinueFree}
          className="font-body text-muted-foreground hover:text-foreground"
        >
          {t("ritual.paywall.continueFree")}
        </Button>
        <p className="text-muted-foreground/60 font-body text-xs mt-2">
          {t("ritual.paywall.continueFreeNote")}
        </p>
      </motion.div>
    </motion.div>
  );
}
