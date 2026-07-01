"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  initialQuestion?: string;
}

export function QuestionInput({ onSubmit, initialQuestion = "" }: QuestionInputProps) {
  const t = useTranslations();
  const [question, setQuestion] = useState(initialQuestion);

  const handleSubmit = () => {
    if (question.trim()) {
      onSubmit(question.trim());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg mx-auto px-6"
    >
      <div className="text-center mb-8">
        <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-3">
          {t("ritual.question.title")}
        </h2>
        <p className="text-muted-foreground font-body text-sm">
          {t("ritual.question.subtitle")}
        </p>
      </div>

      <div className="space-y-6">
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t("ritual.question.placeholder")}
          className="min-h-[140px] resize-none bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body text-base leading-relaxed focus:ring-1 focus:ring-tarot-gold/30 focus:border-tarot-gold/50 transition-all duration-300"
        />

        <Button
          onClick={handleSubmit}
          disabled={!question.trim()}
          className="w-full py-6 text-base font-display tracking-wide"
          variant="ritual"
        >
          {t("ritual.question.continueButton")}
        </Button>

        <p className="text-center text-xs text-muted-foreground/60 font-body">
          {t("ritual.question.privacyNote")}
        </p>
      </div>
    </motion.div>
  );
}
