// Maps tarot card ids to their Rider-Waite artwork in /public/rider-waite-tarot/
// File names don't follow the same slugs as card ids (e.g. "wheel-of-fortune" -> "fortune",
// "the-hanged-man" -> "hanged"), so Major Arcana needs an explicit lookup table.

const IMAGE_BASE = "/rider-waite-tarot";

const majorArcanaFileSlugs: Record<string, string> = {
  "the-fool": "fool",
  "the-magician": "magician",
  "the-high-priestess": "priestess",
  "the-empress": "empress",
  "the-emperor": "emperor",
  "the-hierophant": "hierophant",
  "the-lovers": "lovers",
  "the-chariot": "chariot",
  "strength": "strength",
  "the-hermit": "hermit",
  "wheel-of-fortune": "fortune",
  "justice": "justice",
  "the-hanged-man": "hanged",
  "death": "death",
  "temperance": "temperance",
  "the-devil": "devil",
  "the-tower": "tower",
  "the-star": "star",
  "the-moon": "moon",
  "the-sun": "sun",
  "judgement": "judgement",
  "the-world": "world",
};

// Minor Arcana files use numerals for 2-10 and words for ace/page/knight/queen/king.
const minorArcanaRankSegments: Record<string, string> = {
  ace: "ace",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  page: "page",
  knight: "knight",
  queen: "queen",
  king: "king",
};

interface CardImageLookup {
  id: string;
  arcana: "major" | "minor";
  suit?: string;
  rank?: string;
}

export function getCardImageUrl(card: CardImageLookup): string {
  if (card.arcana === "major") {
    const slug = majorArcanaFileSlugs[card.id];
    if (!slug) {
      throw new Error(`No Rider-Waite image mapping for major arcana card "${card.id}"`);
    }
    return `${IMAGE_BASE}/major_arcana_${slug}.png`;
  }

  const segment = card.rank ? minorArcanaRankSegments[card.rank] : undefined;
  if (!card.suit || !segment) {
    throw new Error(`No Rider-Waite image mapping for minor arcana card "${card.id}"`);
  }
  return `${IMAGE_BASE}/minor_arcana_${card.suit}_${segment}.png`;
}
