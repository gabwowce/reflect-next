"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export interface DecisionData {
  question: string;
  optionA: string;
  optionB: string;
}

interface DecisionClarityInputProps {
  onSubmit: (data: DecisionData) => void;
}

export function DecisionClarityInput({ onSubmit }: DecisionClarityInputProps) {
  const t = useTranslations();
  const [step, setStep] = useState<"question" | "options">("question");
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");

  const handleQuestionSubmit = () => {
    if (question.trim()) {
      setStep("options");
    }
  };

  const handleOptionsSubmit = () => {
    if (optionA.trim() && optionB.trim()) {
      onSubmit({ question: question.trim(), optionA: optionA.trim(), optionB: optionB.trim() });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-lg mx-auto px-6"
    >
      {step === "question" && (
        <motion.div
          key="question"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
              {t("ritual.decision.questionStep.title")}
            </h2>
            <p className="text-muted-foreground font-body text-sm">
              {t("ritual.decision.questionStep.subtitle")}
            </p>
          </div>

          <div className="space-y-6">
            <Textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t("ritual.decision.questionStep.placeholder")}
              className="min-h-[120px] resize-none bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body text-base leading-relaxed"
            />

            <Button
              onClick={handleQuestionSubmit}
              disabled={!question.trim()}
              className="w-full py-6 text-base font-display tracking-wide"
              variant="ritual"
            >
              {t("ritual.decision.questionStep.continueButton")}
            </Button>
          </div>
        </motion.div>
      )}

      {step === "options" && (
        <motion.div
          key="options"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
              {t("ritual.decision.optionsStep.title")}
            </h2>
            <p className="text-muted-foreground font-body text-sm">
              {t("ritual.decision.optionsStep.subtitle")}
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm text-muted-foreground font-body mb-2">
                {t("ritual.decision.optionsStep.optionALabel")}
              </label>
              <Input
                value={optionA}
                onChange={(e) => setOptionA(e.target.value)}
                placeholder={t("ritual.decision.optionsStep.optionAPlaceholder")}
                className="bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body"
              />
            </div>

            <div>
              <label className="block text-sm text-muted-foreground font-body mb-2">
                {t("ritual.decision.optionsStep.optionBLabel")}
              </label>
              <Input
                value={optionB}
                onChange={(e) => setOptionB(e.target.value)}
                placeholder={t("ritual.decision.optionsStep.optionBPlaceholder")}
                className="bg-card border-border/50 text-foreground placeholder:text-muted-foreground/50 font-body"
              />
            </div>

            <Button
              onClick={handleOptionsSubmit}
              disabled={!optionA.trim() || !optionB.trim()}
              className="w-full py-6 text-base font-display tracking-wide"
              variant="ritual"
            >
              {t("ritual.decision.optionsStep.submitButton")}
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
