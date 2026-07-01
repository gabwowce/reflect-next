type TFunction = (key: string, values?: Record<string, string | number | Date>) => string;
import { getCardMeaning, localizeCard, translatePosition, type DrawnCard } from "@/data/tarotDeck";
import type { RitualType } from "@/components/ritual/RitualTypeSelector";
import type { DecisionData } from "@/components/ritual/DecisionClarityInput";

function buildCardInterpretation(card: DrawnCard, t: TFunction, lang: string): string {
  const localized = localizeCard(card, lang);
  const meaning = getCardMeaning(localized);
  const orientationContext = card.orientation === "reversed" ? t("ritual.reading.reversedContext") : "";
  const cardAppears = t("ritual.reading.cardAppears", {
    cardName: localized.name,
    position: translatePosition(card.positionLabel, t),
  });
  return `${cardAppears} ${orientationContext}${meaning.detailed}`;
}

interface BuildReadingTextsArgs {
  ritualType: RitualType | null;
  question: string;
  decisionData: DecisionData | null;
  cards: DrawnCard[];
  t: TFunction;
  lang: string;
}

export function buildReadingTexts({
  ritualType,
  question,
  decisionData,
  cards,
  t,
  lang,
}: BuildReadingTextsArgs): { previewText: string; fullText: string } {
  const localizedCards = cards.map((card) => localizeCard(card, lang));
  const interpretation = (card: DrawnCard) => buildCardInterpretation(card, t, lang);

  if (ritualType === "decision" && decisionData) {
    const [keywordA1, keywordA2, keywordB1, keywordB2] = localizedCards.map((c) => c.keywords[0]);

    const previewText = [
      t("ritual.reading.decisionPreviewIntro", { question: decisionData.question }),
      "",
      `**${decisionData.optionA}:**`,
      interpretation(cards[0]),
    ].join("\n");

    const fullText = [
      t("ritual.reading.decisionPreviewIntro", { question: decisionData.question }),
      "",
      `**${decisionData.optionA}:**`,
      interpretation(cards[0]),
      "",
      interpretation(cards[1]),
      "",
      `**${decisionData.optionB}:**`,
      interpretation(cards[2]),
      "",
      interpretation(cards[3]),
      "",
      t("ritual.reading.decisionClosing", {
        optionA: decisionData.optionA,
        optionB: decisionData.optionB,
        keywordA1,
        keywordA2,
        keywordB1,
        keywordB2,
      }),
      "",
      t("ritual.reading.decisionNote"),
    ].join("\n");

    return { previewText, fullText };
  }

  if (ritualType === "emotional") {
    const [keyword1, keyword2] = localizedCards.map((c) => c.keywords[0]);

    const previewText = [
      t("ritual.reading.emotionalIntro", { question }),
      "",
      interpretation(cards[0]),
    ].join("\n");

    const fullText = [
      t("ritual.reading.emotionalIntro", { question }),
      "",
      interpretation(cards[0]),
      "",
      interpretation(cards[1]),
      "",
      t("ritual.reading.emotionalClosing", { keyword1, keyword2 }),
      "",
      t("ritual.reading.emotionalNote"),
    ].join("\n");

    return { previewText, fullText };
  }

  const previewText = [
    t("ritual.reading.openIntro", { question }),
    "",
    interpretation(cards[0]),
  ].join("\n");

  const keywords = localizedCards.map((c) => c.keywords[0]).join(", ");
  const multiCardNote = cards.length > 1 ? t("ritual.reading.multiCardNote", { count: cards.length }) : "";
  const reflectionPrompts = localizedCards
    .slice(0, 3)
    .map((c) => `• ${c.reflection_prompts[0]}`)
    .join("\n");

  const fullText = [
    t("ritual.reading.openIntro", { question }),
    "",
    cards.map((card) => interpretation(card)).join("\n\n"),
    "",
    `${multiCardNote}${t("ritual.reading.interplay", { keywords })}`,
    "",
    t("ritual.reading.reflectionQuestionsHeading"),
    reflectionPrompts,
    "",
    t("ritual.reading.closingNote"),
  ].join("\n");

  return { previewText, fullText };
}

export function buildDailyReflection(card: DrawnCard, t: TFunction, lang: string): string {
  const localized = localizeCard(card, lang);
  const meaning = getCardMeaning(localized);
  return t("ritual.reading.dailyReflection", {
    cardName: localized.name,
    meaning: meaning.short,
    prompt: localized.reflection_prompts[0],
  });
}
