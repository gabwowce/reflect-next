"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { X, Check } from "lucide-react";
import { RitualTypeSelector, type RitualType } from "@/components/ritual/RitualTypeSelector";
import { RitualPreparation } from "@/components/ritual/RitualPreparation";
import { QuestionInput } from "@/components/QuestionInput";
import { DecisionClarityInput, type DecisionData } from "@/components/ritual/DecisionClarityInput";
import { EmotionalReleaseInput } from "@/components/ritual/EmotionalReleaseInput";
import { DailySymbolResult } from "@/components/ritual/DailySymbolResult";
import { PersonalRitual } from "@/components/PersonalRitual";
import { CardSpread } from "@/components/CardSpread";
import { ReadingResult } from "@/components/ReadingResult";
import { RitualPaywall } from "@/components/ritual/RitualPaywall";
import { PostRitualReflection } from "@/components/ritual/PostRitualReflection";
import { drawCards, spreads, type DrawnCard, type Spread } from "@/data/tarotDeck";
import { useAuth } from "@/contexts/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { useMembershipTier } from "@/hooks/useMembershipTier";
import { hasFullReadingAccess } from "@/lib/membership";
import { buildReadingTexts, buildDailyReflection } from "@/lib/readingTemplates";

interface RitualOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  prefillQuestion?: string;
  moodContext?: { mood: number; stress: string; word?: string };
  onRitualComplete?: (ritual: RitualData) => void;
}

interface RitualAnswer {
  questionId: string;
  answer: string;
}

export interface RitualData {
  question: string;
  cards: DrawnCard[];
  spreadName: string;
  ritualAnswers: RitualAnswer[];
  readingPreview: string;
  readingFull?: string;
  unlockLevel?: string;
  postEmotion: string;
  postNote?: string;
  ritualType?: RitualType;
}

type RitualStep =
  | "select-type"
  | "preparation"
  | "question"
  | "decision-input"
  | "emotional-input"
  | "ritual"
  | "cards"
  | "daily-result"
  | "paywall"
  | "reading"
  | "reflection"
  | "complete";

export function RitualOverlay({
  isOpen,
  onClose,
  prefillQuestion = "",
  moodContext,
  onRitualComplete
}: RitualOverlayProps) {
  const t = useTranslations();
  const locale = useLocale();
  const { user } = useAuth();
  const { tier } = useMembershipTier();
  const [step, setStep] = useState<RitualStep>("select-type");
  const [ritualType, setRitualType] = useState<RitualType | null>(null);
  const [question, setQuestion] = useState(prefillQuestion);
  const [decisionData, setDecisionData] = useState<DecisionData | null>(null);
  const [ritualAnswers, setRitualAnswers] = useState<RitualAnswer[]>([]);
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [spread, setSpread] = useState<Spread>(spreads[1]);
  const [readingPreview, setReadingPreview] = useState("");
  const [readingFull, setReadingFull] = useState("");
  const [unlockLevel, setUnlockLevel] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [dailyReflection, setDailyReflection] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStep("select-type");
      setRitualType(null);
      setQuestion(prefillQuestion);
      setDecisionData(null);
      setRitualAnswers([]);
      setCards([]);
      setSpread(spreads[1]);
      setReadingPreview("");
      setReadingFull("");
      setUnlockLevel(undefined);
      setDailyReflection("");
    }
  }, [isOpen, prefillQuestion]);

  const resetState = () => {
    setStep("select-type");
    setRitualType(null);
    setQuestion(prefillQuestion);
    setDecisionData(null);
    setRitualAnswers([]);
    setCards([]);
    setSpread(spreads[1]);
    setReadingPreview("");
    setReadingFull("");
    setUnlockLevel(undefined);
    setDailyReflection("");
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleTypeSelect = (type: RitualType) => {
    setRitualType(type);

    if (type === "daily") {
      setSpread(spreads[0]);
    } else if (type === "decision") {
      setSpread({
        id: "decision",
        name: "Two Paths",
        cardCount: 4,
        positions: ["Path A - Energy", "Path A - Challenge", "Path B - Energy", "Path B - Challenge"],
        description: "Explore two possible paths",
      });
    } else if (type === "emotional") {
      setSpread({
        id: "emotional",
        name: "Release",
        cardCount: 2,
        positions: ["What to Acknowledge", "Permission to Release"],
        description: "A gentle release ritual",
      });
    } else {
      setSpread(spreads[1]);
    }

    setStep("preparation");
  };

  const handlePreparationComplete = () => {
    if (!ritualType) {
      setStep("select-type");
      return;
    }

    switch (ritualType) {
      case "daily": {
        const dailyCards = drawCards(1, "single");
        setCards(dailyCards);
        const reflection = buildDailyReflection(dailyCards[0], t, locale);
        setDailyReflection(reflection);
        setStep("daily-result");
        break;
      }
      case "decision":
        setStep("decision-input");
        break;
      case "emotional":
        setStep("emotional-input");
        break;
      default:
        setStep("question");
    }
  };

  const handleQuestionSubmit = (q: string) => {
    setQuestion(q);
    setStep("ritual");
  };

  const handleDecisionSubmit = (data: DecisionData) => {
    setDecisionData(data);
    setQuestion(`Decision: ${data.question} (${data.optionA} vs ${data.optionB})`);
    const drawnCards = drawCards(4, "decision");
    const energy = t("ritual.position.energy");
    const challenge = t("ritual.position.challenge");
    drawnCards[0].positionLabel = `${data.optionA} — ${energy}`;
    drawnCards[1].positionLabel = `${data.optionA} — ${challenge}`;
    drawnCards[2].positionLabel = `${data.optionB} — ${energy}`;
    drawnCards[3].positionLabel = `${data.optionB} — ${challenge}`;
    setCards(drawnCards);
    setStep("cards");
  };

  const handleEmotionalSubmit = (heaviness: string) => {
    setQuestion(heaviness);
    const drawnCards = drawCards(2, "emotional");
    setCards(drawnCards);
    setStep("cards");
  };

  const handleRitualComplete = (answers: RitualAnswer[]) => {
    setRitualAnswers(answers);
    const drawnCards = drawCards(spread.cardCount, spread.id);
    setCards(drawnCards);
    setStep("cards");
  };

  const generateReading = async () => {
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    const { previewText, fullText } = buildReadingTexts({
      ritualType,
      question,
      decisionData,
      cards,
      t,
      lang: locale,
    });

    setReadingPreview(previewText);
    setReadingFull(fullText);
    setIsLoading(false);

    if (hasFullReadingAccess(tier, false)) {
      setUnlockLevel("plan");
      setStep("reading");
    } else {
      setStep("paywall");
    }
  };

  const handleUnlockReading = () => {
    setUnlockLevel("single");
    setStep("reading");
  };

  const handleContinueFree = () => {
    setStep("reading");
  };

  const handleReadingComplete = () => {
    setStep("reflection");
  };

  const handleDailyComplete = async () => {
    if (user && cards.length > 0) {
      const supabase = createClient();
      await supabase.from("rituals").insert({
        user_id: user.id,
        question: "Daily Symbol",
        cards: cards as any,
        spread_name: "Daily Card",
        reading_preview: dailyReflection,
      });
    }
    handleClose();
  };

  const handleReflectionComplete = async (emotion: string, note?: string) => {
    const ritualData: RitualData = {
      question,
      cards,
      spreadName: spread.name,
      ritualAnswers,
      readingPreview,
      readingFull: unlockLevel ? readingFull : undefined,
      unlockLevel,
      postEmotion: emotion,
      postNote: note,
      ritualType: ritualType ?? undefined,
    };

    if (user) {
      const supabase = createClient();
      const { data: ritual, error } = await supabase
        .from("rituals")
        .insert({
          user_id: user.id,
          question,
          cards: cards as any,
          spread_name: spread.name,
          ritual_answers: ritualAnswers as any,
          reading_preview: readingPreview,
          reading_full: unlockLevel ? readingFull : undefined,
          unlock_level: unlockLevel,
          post_ritual_emotion: emotion,
          post_ritual_note: note,
        })
        .select("id")
        .single();

      if (!error && ritual && unlockLevel === "single") {
        await supabase.from("unlocked_readings").insert({
          user_id: user.id,
          ritual_id: ritual.id,
        });
      }

      if (error) {
        toast.error(t("ritual.save.toastError"));
      } else {
        toast.success(t("ritual.save.toastSuccess"));
      }
    }

    onRitualComplete?.(ritualData);
    setStep("complete");

    setTimeout(() => {
      handleClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md overflow-y-auto"
      >
        <button
          onClick={handleClose}
          className="fixed top-4 right-4 z-50 p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {step !== "select-type" && step !== "complete" && ritualType !== null && (
          <button
            onClick={resetState}
            className="fixed top-12 left-4 z-50 text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
          >
            {t("ritual.overlay.changeRitual")}
          </button>
        )}

        <div className="min-h-screen flex items-center justify-center py-16 px-4">
          <AnimatePresence mode="wait">
            {(step === "select-type" || ritualType === null) && (
              <motion.div
                key="select-type"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <RitualTypeSelector onSelect={handleTypeSelect} />
              </motion.div>
            )}

            {step === "preparation" && ritualType !== null && (
              <motion.div
                key="prep"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <RitualPreparation onContinue={handlePreparationComplete} />
              </motion.div>
            )}

            {step === "question" && (
              <motion.div
                key="question"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <QuestionInput onSubmit={handleQuestionSubmit} initialQuestion={prefillQuestion} />
              </motion.div>
            )}

            {step === "decision-input" && (
              <motion.div
                key="decision"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <DecisionClarityInput onSubmit={handleDecisionSubmit} />
              </motion.div>
            )}

            {step === "emotional-input" && (
              <motion.div
                key="emotional"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <EmotionalReleaseInput onSubmit={handleEmotionalSubmit} moodContext={moodContext} />
              </motion.div>
            )}

            {step === "ritual" && (
              <motion.div
                key="ritual"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <PersonalRitual userQuestion={question} onComplete={handleRitualComplete} />
              </motion.div>
            )}

            {step === "cards" && (
              <motion.div
                key="cards"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <CardSpread
                  cards={cards}
                  question={ritualType === "decision" && decisionData ? decisionData.question : question}
                  spread={spread}
                  onRequestReading={generateReading}
                  isLoading={isLoading}
                />
              </motion.div>
            )}

            {step === "daily-result" && cards.length > 0 && (
              <motion.div
                key="daily"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <DailySymbolResult
                  card={cards[0]}
                  reflection={dailyReflection}
                  onComplete={handleDailyComplete}
                />
              </motion.div>
            )}

            {step === "paywall" && (
              <motion.div
                key="paywall"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <RitualPaywall
                  readingPreview={readingPreview}
                  onUnlockReading={handleUnlockReading}
                  onContinueFree={handleContinueFree}
                />
              </motion.div>
            )}

            {step === "reading" && (
              <motion.div
                key="reading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <ReadingResult
                  cards={cards}
                  question={ritualType === "decision" && decisionData ? decisionData.question : question}
                  reading={unlockLevel ? readingFull : readingPreview}
                  onStartOver={handleReadingComplete}
                  continueLabel={t("ritual.readingResult.continueNext")}
                />
              </motion.div>
            )}

            {step === "reflection" && (
              <motion.div
                key="reflection"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <PostRitualReflection onComplete={handleReflectionComplete} />
              </motion.div>
            )}

            {step === "complete" && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ritual/20 border border-ritual/30 mb-4">
                  <Check className="w-7 h-7 text-ritual" strokeWidth={1.5} />
                </div>
                <h2 className="font-display text-2xl text-foreground">{t("ritual.overlay.complete")}</h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
