"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { LandingHero } from "@/components/LandingHero";
import { QuestionInput } from "@/components/QuestionInput";
import { PersonalRitual } from "@/components/PersonalRitual";
import { CardSpread } from "@/components/CardSpread";
import { ReadingResult } from "@/components/ReadingResult";
import { Navigation } from "@/components/Navigation";
import { RitualTypeSelector, type RitualType } from "@/components/ritual/RitualTypeSelector";
import { RitualPreparation } from "@/components/ritual/RitualPreparation";
import { RitualPaywall } from "@/components/ritual/RitualPaywall";
import { PostRitualReflection } from "@/components/ritual/PostRitualReflection";
import { SaveRitualPrompt } from "@/components/ritual/SaveRitualPrompt";
import { DecisionClarityInput, type DecisionData } from "@/components/ritual/DecisionClarityInput";
import { EmotionalReleaseInput } from "@/components/ritual/EmotionalReleaseInput";
import { DailySymbolResult } from "@/components/ritual/DailySymbolResult";
import { drawCards, spreads, type DrawnCard, type Spread } from "@/data/tarotDeck";
import { motion, AnimatePresence } from "framer-motion";
import { useMembershipTier } from "@/hooks/useMembershipTier";
import { hasFullReadingAccess } from "@/lib/membership";
import { buildReadingTexts, buildDailyReflection } from "@/lib/readingTemplates";

type Step =
  | "landing"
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
  | "save";

interface RitualAnswer {
  questionId: string;
  answer: string;
}

export function IndexPage() {
  const t = useTranslations();
  const locale = useLocale();
  const { tier } = useMembershipTier();
  const [step, setStep] = useState<Step>("landing");
  const [ritualType, setRitualType] = useState<RitualType | null>(null);
  const [question, setQuestion] = useState("");
  const [decisionData, setDecisionData] = useState<DecisionData | null>(null);
  const [ritualAnswers, setRitualAnswers] = useState<RitualAnswer[]>([]);
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [spread, setSpread] = useState<Spread>(spreads[1]);
  const [readingPreview, setReadingPreview] = useState("");
  const [readingFull, setReadingFull] = useState("");
  const [unlockLevel, setUnlockLevel] = useState<string | undefined>();
  const [postEmotion, setPostEmotion] = useState("");
  const [postNote, setPostNote] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [dailyReflection, setDailyReflection] = useState("");

  const isInRitual = step !== "landing";

  const handleStart = () => {
    setStep("select-type");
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

  const handleQuestionSubmit = (q: string) => {
    setQuestion(q);
    setStep("ritual");
  };

  const handleRitualComplete = (answers: RitualAnswer[]) => {
    setRitualAnswers(answers);
    const drawnCards = drawCards(spread.cardCount, spread.id);
    setCards(drawnCards);
    setStep("cards");
  };

  const generateReading = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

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

  const handleReflectionComplete = (emotion: string, note?: string) => {
    setPostEmotion(emotion);
    setPostNote(note);
    setStep("save");
  };

  const handleStartOver = () => {
    setStep("landing");
    setRitualType(null);
    setQuestion("");
    setDecisionData(null);
    setRitualAnswers([]);
    setCards([]);
    setSpread(spreads[1]);
    setReadingPreview("");
    setReadingFull("");
    setUnlockLevel(undefined);
    setPostEmotion("");
    setPostNote(undefined);
    setDailyReflection("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation hideOnRitual={isInRitual} />

      <AnimatePresence mode="wait">
        {step === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LandingHero onStart={handleStart} />
          </motion.div>
        )}

        {step === "select-type" && (
          <motion.div
            key="select-type"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <RitualTypeSelector onSelect={handleTypeSelect} />
          </motion.div>
        )}

        {step === "preparation" && ritualType !== null && (
          <motion.div
            key="preparation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <RitualPreparation onContinue={handlePreparationComplete} />
          </motion.div>
        )}

        {step === "decision-input" && (
          <motion.div
            key="decision"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <DecisionClarityInput onSubmit={handleDecisionSubmit} />
          </motion.div>
        )}

        {step === "emotional-input" && (
          <motion.div
            key="emotional"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <EmotionalReleaseInput onSubmit={handleEmotionalSubmit} />
          </motion.div>
        )}

        {step === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <QuestionInput onSubmit={handleQuestionSubmit} />
          </motion.div>
        )}

        {step === "ritual" && (
          <motion.div
            key="ritual"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <PersonalRitual userQuestion={question} onComplete={handleRitualComplete} />
          </motion.div>
        )}

        {step === "cards" && (
          <motion.div
            key="cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <CardSpread
              cards={cards}
              question={question}
              spread={spread}
              onRequestReading={generateReading}
              isLoading={isLoading}
            />
          </motion.div>
        )}

        {step === "daily-result" && cards.length > 0 && (
          <motion.div
            key="daily"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <DailySymbolResult
              card={cards[0]}
              reflection={dailyReflection}
              onComplete={handleStartOver}
            />
          </motion.div>
        )}

        {step === "paywall" && (
          <motion.div
            key="paywall"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen py-16 bg-mystical"
          >
            <ReadingResult
              cards={cards}
              question={question}
              reading={unlockLevel ? readingFull : readingPreview}
              onStartOver={handleReadingComplete}
              continueLabel={t("ritual.readingResult.continueNext")}
            />
          </motion.div>
        )}

        {step === "reflection" && (
          <motion.div
            key="reflection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <PostRitualReflection onComplete={handleReflectionComplete} />
          </motion.div>
        )}

        {step === "save" && (
          <motion.div
            key="save"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center py-16 bg-mystical"
          >
            <SaveRitualPrompt
              question={question}
              cards={cards}
              spreadName={spread.name}
              ritualAnswers={ritualAnswers}
              readingPreview={readingPreview}
              readingFull={unlockLevel ? readingFull : undefined}
              unlockLevel={unlockLevel}
              emotion={postEmotion}
              note={postNote}
              onComplete={handleStartOver}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
