"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, Loader2 } from "lucide-react";

interface RitualAnswer {
  questionId: string;
  answer: string;
}

interface RitualQuestion {
  id: string;
  optionIds: string[];
}

interface PersonalRitualProps {
  userQuestion: string;
  onComplete: (answers: RitualAnswer[]) => void;
}

const defaultQuestions: RitualQuestion[] = [
  { id: "uncertainty", optionIds: ["curiosity", "caution", "anxiety", "action"] },
  { id: "seeking", optionIds: ["clarity", "change", "stability", "freedom"] },
  { id: "holding", optionIds: ["hold", "release", "struggle", "depends"] },
];

export const PersonalRitual = ({ userQuestion, onComplete }: PersonalRitualProps) => {
  const t = useTranslations();
  const [questions, setQuestions] = useState<RitualQuestion[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<RitualAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    generateQuestions();
  }, [userQuestion]);

  const generateQuestions = async () => {
    setIsLoadingQuestions(true);
    setQuestions(defaultQuestions);
    setIsLoadingQuestions(false);
  };

  if (isLoadingQuestions) {
    return (
      <div className="w-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center min-h-[400px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-6" />
          <p className="text-muted-foreground font-body text-lg">
            {t("ritual.personalRitual.loadingTitle")}
          </p>
          <p className="text-muted-foreground/70 font-body text-sm mt-2">
            {t("ritual.personalRitual.loadingSubtitle")}
          </p>
        </motion.div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground font-body">{t("ritual.personalRitual.unableToLoad")}</p>
        <Button variant="ritual" onClick={generateQuestions} className="mt-4">
          {t("ritual.personalRitual.tryAgain")}
        </Button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    if (!selectedOption) return;

    const newAnswers = [
      ...answers.filter((a) => a.questionId !== currentQuestion.id),
      { questionId: currentQuestion.id, answer: selectedOption },
    ];
    setAnswers(newAnswers);

    if (isLastQuestion) {
      onComplete(newAnswers);
    } else {
      setCurrentIndex((prev) => prev + 1);
      const existingAnswer = newAnswers.find(
        (a) => a.questionId === questions[currentIndex + 1]?.id
      );
      setSelectedOption(existingAnswer?.answer || null);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      const existingAnswer = answers.find(
        (a) => a.questionId === questions[currentIndex - 1]?.id
      );
      setSelectedOption(existingAnswer?.answer || null);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-6">
      <div className="mb-12">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-muted-foreground font-body">
            {t("ritual.personalRitual.progressLabel", {
              current: currentIndex + 1,
              total: questions.length,
            })}
          </span>
          <span className="text-sm text-muted-foreground font-body">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
      </div>

      {currentIndex === 0 && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-muted-foreground font-body mb-8 text-sm"
        >
          {t("ritual.personalRitual.introLine1")}
          <br />
          {t("ritual.personalRitual.introLine2")}
        </motion.p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground text-center mb-10 leading-relaxed">
            {t(`ritual.personalRitual.questions.${currentQuestion.id}.question`)}
          </h2>

          <div className="space-y-3">
            {currentQuestion.optionIds.map((optionId) => (
              <motion.button
                key={optionId}
                onClick={() => setSelectedOption(optionId)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 font-body border ${
                  selectedOption === optionId
                    ? "bg-primary/10 border-primary/40 text-foreground"
                    : "bg-card/50 border-border/30 text-muted-foreground hover:bg-card hover:border-border/50"
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {t(`ritual.personalRitual.questions.${currentQuestion.id}.options.${optionId}`)}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center mt-12">
        <Button
          variant="ghost"
          onClick={handleBack}
          disabled={currentIndex === 0}
          className="text-muted-foreground"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          {t("ritual.personalRitual.back")}
        </Button>

        <Button
          variant="ritual"
          onClick={handleNext}
          disabled={!selectedOption}
          className="min-w-[140px]"
        >
          {isLastQuestion ? t("ritual.personalRitual.drawCards") : t("ritual.personalRitual.continueButton")}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};
