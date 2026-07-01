// Full 78-card Tarot Deck with structured metadata

import { getCardImageUrl } from "./tarotImageMap";
import { tarotDeckLt } from "./tarotDeck.lt";

export type Arcana = "major" | "minor";
export type Suit = "wands" | "cups" | "swords" | "pentacles";
export type Rank = "ace" | "two" | "three" | "four" | "five" | "six" | "seven" | "eight" | "nine" | "ten" | "page" | "knight" | "queen" | "king";
export type Orientation = "upright" | "reversed";

export interface CardMeaning {
  short: string;
  detailed: string;
}

export interface TarotCard {
  id: string;
  name: string;
  arcana: Arcana;
  suit?: Suit;
  rank?: Rank;
  number?: number;
  keywords: string[];
  meaning_upright: CardMeaning;
  meaning_reversed: CardMeaning;
  reflection_prompts: string[];
  imageUrl: string;
}

export interface DrawnCard extends TarotCard {
  orientation: Orientation;
  positionLabel: string;
}

export interface Spread {
  id: string;
  name: string;
  cardCount: number;
  // i18n keys (resolve via `ritual.position.<key>`), not display text — see translatePosition().
  positions: string[];
  description: string;
}

export const spreads: Spread[] = [
  {
    id: "single",
    name: "Daily Card",
    cardCount: 1,
    positions: ["themeOfDay"],
    description: "A single card for daily reflection and guidance"
  },
  {
    id: "three-card",
    name: "Past, Present, Future",
    cardCount: 3,
    positions: ["present", "influences", "guidance"],
    description: "The classic three-card spread for insight into your situation"
  },
  {
    id: "five-card",
    name: "Deeper Insight",
    cardCount: 5,
    positions: ["present", "challenge", "pastInfluence", "futurePotential", "guidance"],
    description: "A more detailed exploration of your question"
  },
  {
    id: "decision",
    name: "Two Paths",
    cardCount: 4,
    positions: ["energy", "challenge", "energy", "challenge"],
    description: "Explore the energy and challenge of two possible paths"
  },
  {
    id: "emotional",
    name: "Release",
    cardCount: 2,
    positions: ["acknowledge", "release"],
    description: "A gentle release ritual for processing heavy emotions"
  }
];

// Major Arcana (22 cards)
const majorArcana: Omit<TarotCard, "imageUrl">[] = [
  {
    id: "the-fool",
    name: "The Fool",
    arcana: "major",
    number: 0,
    keywords: ["beginnings", "innocence", "spontaneity", "free spirit", "leap of faith"],
    meaning_upright: {
      short: "A leap into the unknown with trust and openness.",
      detailed: "The Fool represents new beginnings and the courage to step into uncharted territory. This energy invites you to embrace uncertainty with a sense of wonder rather than fear. There's an innocence here that doesn't come from naivety, but from a willingness to experience life without predetermined conclusions. The path ahead may be unclear, but your openness is your greatest asset."
    },
    meaning_reversed: {
      short: "Hesitation or recklessness blocking a new beginning.",
      detailed: "When reversed, The Fool may indicate either excessive caution or reckless disregard. Perhaps fear of the unknown keeps you frozen, or impulsiveness leads you to ignore reasonable concerns. This is an invitation to examine what's holding you back from healthy risk-taking, or alternatively, to pause and consider consequences before leaping blindly."
    },
    reflection_prompts: [
      "What new beginning am I resisting or rushing toward?",
      "Where might more trust—or more caution—serve me?",
      "What would I do if I weren't afraid of looking foolish?"
    ]
  },
  {
    id: "the-magician",
    name: "The Magician",
    arcana: "major",
    number: 1,
    keywords: ["manifestation", "resourcefulness", "power", "skill", "concentration"],
    meaning_upright: {
      short: "You have all the tools you need to create what you desire.",
      detailed: "The Magician signifies that the resources for transformation are already at your disposal. This card speaks to your ability to channel intention into action, to bridge the gap between vision and reality. It's a reminder that willpower, focus, and practical skill can work together to manifest meaningful change. The time for dreaming has passed—now is the moment to act."
    },
    meaning_reversed: {
      short: "Untapped potential or scattered energy preventing manifestation.",
      detailed: "Reversed, The Magician suggests that your abilities may be blocked, misdirected, or underutilized. There might be a disconnect between what you want and what you're actually doing to achieve it. This could also indicate manipulation—either by others or in how you're approaching situations. Consider whether your energy is focused or fragmented."
    },
    reflection_prompts: [
      "What resources do I already have that I'm overlooking?",
      "Where am I scattering my energy instead of focusing it?",
      "How might I be getting in my own way?"
    ]
  },
  {
    id: "the-high-priestess",
    name: "The High Priestess",
    arcana: "major",
    number: 2,
    keywords: ["intuition", "mystery", "inner knowledge", "stillness", "the unconscious"],
    meaning_upright: {
      short: "Trust your inner wisdom and the knowledge that comes from stillness.",
      detailed: "The High Priestess invites you to look beyond the obvious and trust your intuition. Some answers cannot be found through analysis or external advice—they must be felt and known from within. This card suggests that there's more beneath the surface than what's immediately visible. Patience and receptivity will reveal what forcing cannot."
    },
    meaning_reversed: {
      short: "Disconnection from intuition or secrets that need acknowledgment.",
      detailed: "When reversed, The High Priestess may indicate that you're ignoring your inner voice or that important information remains hidden. Perhaps the noise of daily life drowns out subtle guidance, or you're avoiding looking at something you sense but don't want to see. This is a call to create space for silence and honest self-reflection."
    },
    reflection_prompts: [
      "What do I know deep down that I'm not acknowledging?",
      "When did I last create space for silence and reflection?",
      "What might I discover if I stopped seeking answers externally?"
    ]
  },
  {
    id: "the-empress",
    name: "The Empress",
    arcana: "major",
    number: 3,
    keywords: ["abundance", "nurturing", "creativity", "nature", "fertility"],
    meaning_upright: {
      short: "A time of growth, creativity, and nurturing what matters.",
      detailed: "The Empress represents fertile ground for creation—whether that's a project, relationship, or personal development. This energy is generous, patient, and life-affirming. It speaks to the importance of nurturing yourself and others, of allowing things to grow in their natural time. Beauty, sensory pleasure, and connection to the natural world may be particularly meaningful now."
    },
    meaning_reversed: {
      short: "Creative blocks or neglect of self-care and growth.",
      detailed: "Reversed, The Empress may point to creative stagnation, neglected self-care, or difficulty nurturing what needs attention. Perhaps you're giving too much without replenishing, or struggling to find inspiration. This card invites you to examine what's blocking natural growth and whether you're honoring your own needs."
    },
    reflection_prompts: [
      "What am I nurturing, and what needs more attention?",
      "How well am I caring for my physical and emotional needs?",
      "Where might I be blocking natural creative expression?"
    ]
  },
  {
    id: "the-emperor",
    name: "The Emperor",
    arcana: "major",
    number: 4,
    keywords: ["authority", "structure", "stability", "leadership", "discipline"],
    meaning_upright: {
      short: "Building solid foundations through discipline and clear boundaries.",
      detailed: "The Emperor represents the power of structure, order, and taking responsibility. This card speaks to leadership—whether of others or of your own life—and the stability that comes from clear boundaries and consistent effort. It's about creating frameworks that support rather than restrict, and having the discipline to follow through on commitments."
    },
    meaning_reversed: {
      short: "Rigidity, control issues, or lack of structure causing problems.",
      detailed: "Reversed, The Emperor may indicate either excessive control or a lack of necessary structure. Perhaps authority is being misused, boundaries are too rigid, or conversely, there's chaos from insufficient organization. This is an invitation to examine your relationship with power, rules, and responsibility."
    },
    reflection_prompts: [
      "Where do I need more structure or discipline in my life?",
      "Am I being too controlling or not taking enough responsibility?",
      "What does healthy authority look like in my situation?"
    ]
  },
  {
    id: "the-hierophant",
    name: "The Hierophant",
    arcana: "major",
    number: 5,
    keywords: ["tradition", "guidance", "institutions", "beliefs", "conformity"],
    meaning_upright: {
      short: "Learning from established wisdom and finding meaning in shared beliefs.",
      detailed: "The Hierophant represents the value of tradition, mentorship, and established systems of knowledge. This card may point to the importance of learning from those who've walked the path before you, or finding community through shared beliefs and practices. It speaks to the framework of values and principles that guide ethical choices."
    },
    meaning_reversed: {
      short: "Questioning traditions or feeling constrained by convention.",
      detailed: "Reversed, The Hierophant suggests a need to question established norms or break free from restrictive conventions. Perhaps inherited beliefs no longer serve you, or institutional structures feel oppressive rather than supportive. This is an invitation to find your own spiritual or philosophical path, even if it differs from the mainstream."
    },
    reflection_prompts: [
      "Which traditions serve me, and which feel constraining?",
      "What beliefs have I inherited that may need questioning?",
      "Where might I benefit from guidance or mentorship?"
    ]
  },
  {
    id: "the-lovers",
    name: "The Lovers",
    arcana: "major",
    number: 6,
    keywords: ["relationships", "choices", "alignment", "values", "harmony"],
    meaning_upright: {
      short: "A meaningful choice about relationships or values—harmony through authenticity.",
      detailed: "The Lovers speaks to significant choices, particularly those involving relationships or core values. This isn't just about romance—it's about alignment between what you value and how you live. Authentic connection, whether with another person or with your own truth, creates the harmony this card represents. A choice may need to be made that reflects who you really are."
    },
    meaning_reversed: {
      short: "Disharmony, misaligned values, or difficult relationship dynamics.",
      detailed: "Reversed, The Lovers may indicate conflict, poor communication, or a disconnect between your values and actions. Relationships may be strained, or you might be facing a choice you'd rather avoid. This card invites examination of what's creating dissonance and whether compromise or change is needed."
    },
    reflection_prompts: [
      "Are my relationships reflecting my authentic values?",
      "What choice am I avoiding or struggling to make?",
      "Where is there disharmony that needs attention?"
    ]
  },
  {
    id: "the-chariot",
    name: "The Chariot",
    arcana: "major",
    number: 7,
    keywords: ["determination", "willpower", "success", "direction", "control"],
    meaning_upright: {
      short: "Moving forward with determination and focused willpower.",
      detailed: "The Chariot represents victory through self-discipline and unwavering focus. This card speaks to harnessing opposing forces—competing desires, external obstacles, internal conflicts—and directing them toward a clear goal. Success comes not from eliminating challenges but from mastering them. The journey requires both courage and control."
    },
    meaning_reversed: {
      short: "Lack of direction, loss of control, or obstacles blocking progress.",
      detailed: "Reversed, The Chariot may indicate scattered energy, loss of motivation, or external circumstances blocking your path. Perhaps competing priorities are pulling you in different directions, or aggression has replaced determination. This is a call to reassess your direction and regain control of your momentum."
    },
    reflection_prompts: [
      "What competing forces do I need to harness?",
      "Is my determination focused or scattered?",
      "What's blocking my forward movement?"
    ]
  },
  {
    id: "strength",
    name: "Strength",
    arcana: "major",
    number: 8,
    keywords: ["courage", "patience", "compassion", "inner strength", "gentle power"],
    meaning_upright: {
      short: "True strength through gentleness, patience, and compassionate self-mastery.",
      detailed: "Strength reminds us that real power often looks like patience and gentleness rather than force. This card speaks to mastering our impulses through understanding rather than suppression, facing fears with quiet courage, and approaching challenges with compassion—for ourselves and others. Inner strength doesn't roar; it persists."
    },
    meaning_reversed: {
      short: "Self-doubt, raw emotion, or inner conflict undermining your power.",
      detailed: "Reversed, Strength may indicate that self-doubt is eroding your confidence, or that emotions feel overwhelming and uncontrollable. Perhaps you're being too hard on yourself or struggling to find the patience a situation requires. This is an invitation to reconnect with your inner resilience and practice self-compassion."
    },
    reflection_prompts: [
      "Where might gentleness be more effective than force?",
      "What fears am I ready to face with quiet courage?",
      "How can I show myself more compassion right now?"
    ]
  },
  {
    id: "the-hermit",
    name: "The Hermit",
    arcana: "major",
    number: 9,
    keywords: ["introspection", "solitude", "guidance", "wisdom", "soul-searching"],
    meaning_upright: {
      short: "A time for withdrawal, reflection, and seeking inner wisdom.",
      detailed: "The Hermit represents the value of stepping back from the noise of daily life to seek deeper understanding. This isn't isolation born of fear, but conscious solitude chosen for reflection and growth. Sometimes the answers we seek can only be found when we create space to listen to ourselves. The light you carry illuminates your own path."
    },
    meaning_reversed: {
      short: "Isolation becoming unhealthy, or avoiding necessary reflection.",
      detailed: "Reversed, The Hermit may indicate that solitude has become isolation, or conversely, that you're avoiding the introspection a situation requires. Perhaps withdrawal has gone too far, or the busyness of life prevents the reflection you need. This is a call to find healthy balance between connection and contemplation."
    },
    reflection_prompts: [
      "What might I discover if I spent more time in reflection?",
      "Am I isolating out of wisdom or avoidance?",
      "What inner wisdom am I not acknowledging?"
    ]
  },
  {
    id: "wheel-of-fortune",
    name: "Wheel of Fortune",
    arcana: "major",
    number: 10,
    keywords: ["change", "cycles", "fate", "turning points", "luck"],
    meaning_upright: {
      short: "Life moves in cycles—change is coming, embrace the turning wheel.",
      detailed: "The Wheel of Fortune reminds us that change is constant and fortune is cyclical. What goes up comes down, and what falls will rise again. This card may signal a significant turning point or shift in circumstances. Rather than resisting the wheel's movement, this is an invitation to move with it, trusting that change serves a larger pattern."
    },
    meaning_reversed: {
      short: "Resistance to change, bad luck, or feeling stuck in cycles.",
      detailed: "Reversed, the Wheel may indicate resistance to inevitable change, or feeling trapped in repetitive patterns. Perhaps bad luck seems relentless, or you're struggling against circumstances beyond your control. This is an invitation to examine what you can influence versus what you must accept and adapt to."
    },
    reflection_prompts: [
      "What cycles in my life are ready to shift?",
      "Am I resisting changes that are ultimately positive?",
      "How can I work with change rather than against it?"
    ]
  },
  {
    id: "justice",
    name: "Justice",
    arcana: "major",
    number: 11,
    keywords: ["fairness", "truth", "cause and effect", "accountability", "clarity"],
    meaning_upright: {
      short: "Truth and fairness guide the way—actions have consequences.",
      detailed: "Justice represents the principle of cause and effect, accountability, and the importance of truth. This card may indicate that a situation will be resolved fairly, or that it's time to make a decision based on logic and ethics rather than emotion. Justice asks us to be honest with ourselves about our actions and their consequences."
    },
    meaning_reversed: {
      short: "Unfairness, dishonesty, or avoiding accountability.",
      detailed: "Reversed, Justice may point to situations where fairness is lacking, truth is obscured, or someone is avoiding responsibility. Perhaps you're on the receiving end of injustice, or there's something you're not being honest about. This is a call to examine where accountability is needed—yours or others'."
    },
    reflection_prompts: [
      "What truth am I avoiding or need to acknowledge?",
      "Where do I need to take more responsibility?",
      "Is there a decision I need to make with clearer judgment?"
    ]
  },
  {
    id: "the-hanged-man",
    name: "The Hanged Man",
    arcana: "major",
    number: 12,
    keywords: ["pause", "surrender", "new perspective", "sacrifice", "letting go"],
    meaning_upright: {
      short: "Pause and surrender—a shift in perspective reveals what action cannot.",
      detailed: "The Hanged Man suggests that sometimes progress requires stopping. This isn't passive defeat but conscious surrender—choosing to see things from a completely different angle. What seems like stagnation may actually be incubation. The sacrifice of forward momentum may reveal insights that change everything about how you approach your situation."
    },
    meaning_reversed: {
      short: "Unnecessary sacrifice, stalling, or resistance to needed perspective shifts.",
      detailed: "Reversed, The Hanged Man may indicate that you're stalling unnecessarily, making sacrifices that aren't serving you, or resisting a perspective shift that could help. Perhaps it's time to stop waiting and act, or to question whether your current sacrifice is truly meaningful."
    },
    reflection_prompts: [
      "What might I see if I looked at this situation completely differently?",
      "Am I pausing productively or just stalling?",
      "What am I resisting surrendering?"
    ]
  },
  {
    id: "death",
    name: "Death",
    arcana: "major",
    number: 13,
    keywords: ["endings", "transformation", "transition", "release", "change"],
    meaning_upright: {
      short: "An ending that makes way for transformation—release the old to embrace the new.",
      detailed: "Death rarely signifies literal death—it represents the end of a cycle, the closing of a chapter, and the transformation that follows release. Something in your life may need to end for something new to begin. This card invites you to let go of what's no longer serving you, trusting that transformation, though sometimes painful, leads to renewal."
    },
    meaning_reversed: {
      short: "Resistance to necessary endings or fear of change blocking transformation.",
      detailed: "Reversed, Death may indicate that you're clinging to something that needs to end, or that fear of change is keeping you stuck. Perhaps a transition is being delayed unnecessarily, or you're avoiding the grief that accompanies letting go. This is an invitation to examine what you're holding onto and why."
    },
    reflection_prompts: [
      "What needs to end in my life for something new to begin?",
      "What am I afraid to let go of?",
      "How am I resisting a transformation that's already underway?"
    ]
  },
  {
    id: "temperance",
    name: "Temperance",
    arcana: "major",
    number: 14,
    keywords: ["balance", "moderation", "patience", "harmony", "integration"],
    meaning_upright: {
      short: "Finding balance through patience, moderation, and integrating opposites.",
      detailed: "Temperance speaks to the art of balance—not as static equilibrium, but as dynamic integration of opposing elements. This card invites patience and moderation, suggesting that extremes may not serve you right now. The blending of different aspects of yourself or your life can create something greater than the sum of its parts."
    },
    meaning_reversed: {
      short: "Imbalance, excess, or lack of harmony disrupting your life.",
      detailed: "Reversed, Temperance may indicate that something is out of balance—perhaps you're swinging to extremes, lacking patience, or struggling to integrate conflicting parts of your life. This is a call to examine where moderation is needed and what's preventing harmony."
    },
    reflection_prompts: [
      "Where in my life is balance lacking?",
      "What opposing forces need integration?",
      "Am I being patient enough with this process?"
    ]
  },
  {
    id: "the-devil",
    name: "The Devil",
    arcana: "major",
    number: 15,
    keywords: ["shadow", "attachment", "bondage", "materialism", "temptation"],
    meaning_upright: {
      short: "Examine what binds you—the chains we wear are often of our own making.",
      detailed: "The Devil invites honest examination of attachments, addictions, and the shadow aspects of ourselves we'd rather not acknowledge. This card often points to self-imposed limitations—patterns, beliefs, or behaviors that feel binding but could be released. It's about recognizing where you've given away your power and what temptations keep you from freedom."
    },
    meaning_reversed: {
      short: "Breaking free from attachments or beginning to face shadow aspects.",
      detailed: "Reversed, The Devil may indicate the beginning of liberation from unhealthy attachments or patterns. Perhaps you're starting to see clearly what's been holding you back, or finding the courage to confront uncomfortable truths about yourself. This is often a positive sign of breaking chains."
    },
    reflection_prompts: [
      "What am I attached to that may not be serving me?",
      "What shadow aspects of myself need acknowledgment?",
      "Where have I given away my power?"
    ]
  },
  {
    id: "the-tower",
    name: "The Tower",
    arcana: "major",
    number: 16,
    keywords: ["upheaval", "sudden change", "revelation", "awakening", "destruction"],
    meaning_upright: {
      short: "Sudden disruption clears away false structures—truth emerges through upheaval.",
      detailed: "The Tower represents sudden, sometimes shocking change that dismantles structures no longer serving their purpose. While often uncomfortable, this destruction is ultimately liberating. False beliefs, unstable situations, or facades crumble to reveal truth. What's built on shaky foundations cannot stand—and that's ultimately a gift, even if it doesn't feel like one."
    },
    meaning_reversed: {
      short: "Avoiding necessary change, fear of disruption, or prolonging the inevitable.",
      detailed: "Reversed, The Tower may suggest you're resisting or delaying an inevitable breakdown, or that the worst of a disruptive period is passing. Perhaps you're trying to maintain structures that need to fall, or the internal transformation is happening more quietly. This is an invitation to examine what you're propping up that should be released."
    },
    reflection_prompts: [
      "What structures in my life are built on shaky foundations?",
      "What truth am I avoiding that might feel disruptive?",
      "How might current upheaval be serving my growth?"
    ]
  },
  {
    id: "the-star",
    name: "The Star",
    arcana: "major",
    number: 17,
    keywords: ["hope", "faith", "renewal", "serenity", "inspiration"],
    meaning_upright: {
      short: "A light in the darkness—hope, healing, and renewed faith are possible.",
      detailed: "The Star brings hope after difficulty, reminding us that healing and renewal are possible. This card speaks to faith—not necessarily religious, but trust in the larger process of life. After the destruction of The Tower, The Star offers serenity and the promise that clarity and inspiration will return. Allow yourself to be vulnerable and open to restoration."
    },
    meaning_reversed: {
      short: "Despair, loss of faith, or disconnection from hope and inspiration.",
      detailed: "Reversed, The Star may indicate a period of hopelessness, loss of faith, or disconnection from what inspires you. Perhaps you're struggling to see the light at the end of the tunnel, or cynicism has replaced hope. This is an invitation to reconnect with what gives you meaning, even in small ways."
    },
    reflection_prompts: [
      "What gives me hope, even in difficult times?",
      "How might I reconnect with inspiration?",
      "What healing is available to me right now?"
    ]
  },
  {
    id: "the-moon",
    name: "The Moon",
    arcana: "major",
    number: 18,
    keywords: ["illusion", "fear", "subconscious", "intuition", "uncertainty"],
    meaning_upright: {
      short: "Not everything is as it appears—navigate uncertainty by trusting deeper instincts.",
      detailed: "The Moon illuminates the realm of the unconscious, where things are not always as they seem. This card speaks to illusions, fears, and the confusing territory between waking and dreaming. Something may be hidden or unclear, and rational analysis alone won't reveal it. Trust your instincts to guide you through uncertainty, even when the path isn't visible."
    },
    meaning_reversed: {
      short: "Confusion lifting, repressed fears surfacing, or illusions being dispelled.",
      detailed: "Reversed, The Moon may indicate that confusion is beginning to clear, or that fears and anxieties you've repressed are coming to the surface for healing. Illusions may be falling away, revealing truth that was hidden. This is often a positive sign, though facing what emerges may feel uncomfortable."
    },
    reflection_prompts: [
      "What fears or anxieties am I not fully acknowledging?",
      "Where might I be deceiving myself or being deceived?",
      "What is my intuition telling me that my mind resists?"
    ]
  },
  {
    id: "the-sun",
    name: "The Sun",
    arcana: "major",
    number: 19,
    keywords: ["joy", "success", "vitality", "clarity", "positivity"],
    meaning_upright: {
      short: "Clarity, warmth, and joy—a time of optimism and authentic expression.",
      detailed: "The Sun represents clarity after confusion, joy after difficulty, and the warmth of living authentically. This card brings optimism, success, and vitality. It speaks to the innocent joy of being fully yourself, the clarity that comes from truth, and the energy that flows when you're aligned with your path. Celebrate what's going well."
    },
    meaning_reversed: {
      short: "Temporary setbacks, dampened enthusiasm, or difficulty accessing joy.",
      detailed: "Reversed, The Sun may indicate that positive outcomes are delayed, or that something is blocking your access to joy and clarity. Perhaps self-doubt is dimming your light, or external circumstances are temporarily overshadowing your optimism. This is a reminder that the sun is still there, even behind clouds."
    },
    reflection_prompts: [
      "What brings me genuine joy and vitality?",
      "Where am I dimming my own light?",
      "How can I express myself more authentically?"
    ]
  },
  {
    id: "judgement",
    name: "Judgement",
    arcana: "major",
    number: 20,
    keywords: ["reflection", "reckoning", "awakening", "renewal", "calling"],
    meaning_upright: {
      short: "A call to rise to your higher purpose—honest self-evaluation leads to renewal.",
      detailed: "Judgement represents a moment of reckoning and awakening—a call to evaluate your life honestly and rise to meet your potential. This isn't about punishment but about clarity: seeing your past actions clearly, making peace with them, and choosing to move forward with renewed purpose. A significant decision or revelation may be at hand."
    },
    meaning_reversed: {
      short: "Self-doubt, ignoring a calling, or harsh self-judgment blocking renewal.",
      detailed: "Reversed, Judgement may indicate that you're ignoring an important calling, judging yourself too harshly, or avoiding the honest self-reflection this moment requires. Perhaps fear of judgment—your own or others'—is preventing you from answering a call to something greater."
    },
    reflection_prompts: [
      "What is calling me that I might be ignoring?",
      "Where do I need to make peace with my past?",
      "Am I being too harsh or too lenient in my self-evaluation?"
    ]
  },
  {
    id: "the-world",
    name: "The World",
    arcana: "major",
    number: 21,
    keywords: ["completion", "integration", "accomplishment", "wholeness", "fulfillment"],
    meaning_upright: {
      short: "A cycle completed—celebration of accomplishment and the beginning of a new chapter.",
      detailed: "The World represents the successful completion of a cycle, the integration of lessons learned, and the sense of wholeness that comes from seeing something through. This is a moment of accomplishment and fulfillment, but also a threshold—as one chapter closes, another begins. Celebrate what you've achieved while remaining open to what's next."
    },
    meaning_reversed: {
      short: "Incompletion, shortcuts, or delays in reaching a sense of fulfillment.",
      detailed: "Reversed, The World may indicate that something remains incomplete, or that you're seeking closure that hasn't arrived. Perhaps shortcuts have prevented true integration, or delays are frustrating your sense of accomplishment. This is an invitation to examine what's keeping the cycle from completing."
    },
    reflection_prompts: [
      "What cycle in my life is completing or ready to complete?",
      "What have I accomplished that I haven't fully acknowledged?",
      "What remains unfinished that needs attention?"
    ]
  }
];

// Minor Arcana - Wands (14 cards)
const wands: Omit<TarotCard, "imageUrl">[] = [
  {
    id: "ace-of-wands",
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "ace",
    keywords: ["inspiration", "new beginnings", "potential", "creativity", "spark"],
    meaning_upright: {
      short: "A spark of inspiration and creative potential emerges.",
      detailed: "The Ace of Wands represents the birth of creative fire—a new idea, opportunity, or burst of inspiration that carries tremendous potential. This is the beginning of something exciting, though it requires nurturing to grow. The energy is raw and full of possibility, inviting bold action and creative expression."
    },
    meaning_reversed: {
      short: "Creative blocks, delays, or misdirected energy.",
      detailed: "Reversed, this Ace suggests creative blocks, false starts, or energy that's struggling to find its outlet. Perhaps an opportunity is delayed, or inspiration feels frustratingly out of reach. Consider what might be blocking your creative fire and how to reignite it."
    },
    reflection_prompts: [
      "What new creative possibility is trying to emerge?",
      "How can I nurture this spark into something bigger?"
    ]
  },
  {
    id: "two-of-wands",
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "two",
    keywords: ["planning", "future vision", "decisions", "discovery", "direction"],
    meaning_upright: {
      short: "Planning your next steps and envisioning future possibilities.",
      detailed: "The Two of Wands speaks to standing at a crossroads with the world before you. You've moved past the initial spark and now must plan your path forward. This card encourages bold vision and strategic thinking about where you want to go, while weighing different options carefully."
    },
    meaning_reversed: {
      short: "Fear of the unknown, poor planning, or staying in your comfort zone.",
      detailed: "Reversed, this card may indicate fear of leaving your comfort zone, lack of planning, or difficulty making decisions about your direction. Perhaps you're avoiding the bigger picture or struggling to commit to a path forward."
    },
    reflection_prompts: [
      "What future am I envisioning for myself?",
      "What's holding me back from taking the next step?"
    ]
  },
  {
    id: "three-of-wands",
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "three",
    keywords: ["expansion", "foresight", "progress", "exploration", "momentum"],
    meaning_upright: {
      short: "Your plans are taking shape—expansion and progress are underway.",
      detailed: "The Three of Wands indicates that your plans have been set in motion and are beginning to show results. You're expanding your horizons and can now see further than before. This is a time of growing confidence and forward momentum, with opportunities arriving from unexpected directions."
    },
    meaning_reversed: {
      short: "Delays in plans, frustration with progress, or obstacles to expansion.",
      detailed: "Reversed, this card suggests obstacles to your expansion, delays in expected progress, or frustration with the pace of development. Perhaps your timing was off, or you need to reassess your approach before continuing forward."
    },
    reflection_prompts: [
      "How are my plans progressing, and what adjustments might help?",
      "What new horizons am I ready to explore?"
    ]
  },
  {
    id: "four-of-wands",
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "four",
    keywords: ["celebration", "homecoming", "harmony", "community", "milestone"],
    meaning_upright: {
      short: "A celebration of achievement, harmony, and community.",
      detailed: "The Four of Wands represents joyful celebration, often marking a milestone or homecoming. This card speaks to the warmth of community, the stability of belonging, and the satisfaction of reaching a point worth celebrating. Take time to acknowledge how far you've come."
    },
    meaning_reversed: {
      short: "Lack of harmony, feeling unwelcome, or incomplete celebrations.",
      detailed: "Reversed, this card may indicate tension in your home or community, celebrations that feel hollow, or difficulty feeling like you belong. Perhaps a milestone hasn't been properly acknowledged, or there's disharmony where there should be celebration."
    },
    reflection_prompts: [
      "What achievements deserve celebration?",
      "Where do I feel most at home and welcomed?"
    ]
  },
  {
    id: "five-of-wands",
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "five",
    keywords: ["conflict", "competition", "tension", "disagreement", "struggle"],
    meaning_upright: {
      short: "Healthy competition or conflict that leads to growth.",
      detailed: "The Five of Wands represents the tension of competing energies or perspectives. This conflict isn't necessarily destructive—it can be the creative friction that leads to better ideas. However, it may also indicate scattered efforts, ego clashes, or struggles that need resolution."
    },
    meaning_reversed: {
      short: "Avoiding conflict, internal struggle, or competition turning destructive.",
      detailed: "Reversed, this card suggests conflict avoidance that's becoming unhealthy, internal battles with yourself, or competition that's turned toxic. Perhaps you need to address tension directly rather than letting it fester."
    },
    reflection_prompts: [
      "What conflicts am I avoiding that need addressing?",
      "Is this competition helping or hindering my growth?"
    ]
  },
  {
    id: "six-of-wands",
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "six",
    keywords: ["victory", "recognition", "success", "confidence", "acclaim"],
    meaning_upright: {
      short: "Public recognition and success—your efforts are being celebrated.",
      detailed: "The Six of Wands brings news of victory and public recognition. Your hard work is paying off, and others are taking notice. This is a moment to feel proud of your accomplishments and confident in your abilities, while remaining gracious in success."
    },
    meaning_reversed: {
      short: "Lack of recognition, self-doubt despite success, or ego problems.",
      detailed: "Reversed, this card may indicate that success isn't being recognized, or that you're struggling with imposter syndrome despite accomplishments. Alternatively, ego might be getting in the way of genuine achievement or connection with others."
    },
    reflection_prompts: [
      "What successes am I not fully owning?",
      "How do I handle recognition—with grace or discomfort?"
    ]
  },
  {
    id: "seven-of-wands",
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "seven",
    keywords: ["defense", "perseverance", "standing ground", "challenge", "courage"],
    meaning_upright: {
      short: "Standing your ground against challenges—courage in defense of your position.",
      detailed: "The Seven of Wands speaks to defending what you've built or believe in against opposition. You may feel outnumbered or under pressure, but this card encourages you to stand firm. Your position is worth defending, and you have the strength to do so."
    },
    meaning_reversed: {
      short: "Feeling overwhelmed, giving up too easily, or fighting the wrong battles.",
      detailed: "Reversed, this card suggests being overwhelmed by opposition, considering surrender, or perhaps fighting battles that aren't worth the energy. Consider whether this position is truly worth defending or if strategic retreat might serve you better."
    },
    reflection_prompts: [
      "What am I defending, and is it worth the fight?",
      "Where do I need to stand firmer?"
    ]
  },
  {
    id: "eight-of-wands",
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "eight",
    keywords: ["speed", "movement", "swift action", "progress", "momentum"],
    meaning_upright: {
      short: "Rapid movement and swift progress—things are happening quickly.",
      detailed: "The Eight of Wands represents swift action and rapid progress. Things are moving quickly now, with messages arriving, travel possible, and momentum building. This is a time to ride the wave of energy rather than trying to slow it down."
    },
    meaning_reversed: {
      short: "Delays, frustration with pace, or scattered energy.",
      detailed: "Reversed, this card indicates delays, miscommunication, or frustration with the pace of events. Perhaps things are moving too chaotically, or expected progress has stalled. Patience may be required while obstacles clear."
    },
    reflection_prompts: [
      "How can I best work with the current pace of events?",
      "What delays am I experiencing, and how might I address them?"
    ]
  },
  {
    id: "nine-of-wands",
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "nine",
    keywords: ["resilience", "persistence", "boundaries", "last stand", "courage"],
    meaning_upright: {
      short: "Resilience after challenges—one last push toward your goal.",
      detailed: "The Nine of Wands represents the strength that comes from experience and survival. You've been through challenges and bear the marks of them, but you're still standing. This card encourages persistence—you're closer to your goal than you might realize."
    },
    meaning_reversed: {
      short: "Exhaustion, paranoia, or struggling to keep going.",
      detailed: "Reversed, this card suggests exhaustion, paranoia, or defensive walls that are keeping out help as well as harm. Perhaps you're running on empty and need to rest rather than push through, or your boundaries have become too rigid."
    },
    reflection_prompts: [
      "What reserves of strength can I draw on?",
      "Do I need to push through or take a rest?"
    ]
  },
  {
    id: "ten-of-wands",
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "ten",
    keywords: ["burden", "responsibility", "hard work", "overwhelm", "duty"],
    meaning_upright: {
      short: "Carrying a heavy burden—the weight of responsibility or overcommitment.",
      detailed: "The Ten of Wands shows the weight of accumulated responsibilities. You may have taken on too much, or success has brought demands you didn't anticipate. While the burden is real, this card also asks whether all of it is truly yours to carry."
    },
    meaning_reversed: {
      short: "Learning to delegate, releasing burdens, or avoiding responsibility.",
      detailed: "Reversed, this card may indicate learning to let go of unnecessary burdens, delegating responsibilities, or finding relief from overwhelm. Alternatively, it might suggest avoiding responsibilities that genuinely need attention."
    },
    reflection_prompts: [
      "What burdens am I carrying that aren't mine to bear?",
      "How might I delegate or release some responsibility?"
    ]
  },
  {
    id: "page-of-wands",
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "page",
    keywords: ["enthusiasm", "exploration", "discovery", "free spirit", "curiosity"],
    meaning_upright: {
      short: "Youthful enthusiasm and the excitement of new creative ventures.",
      detailed: "The Page of Wands embodies youthful enthusiasm, creative exploration, and the courage to try new things. This energy is curious and adventurous, unafraid to follow inspiration wherever it leads. A message about a new opportunity may be coming."
    },
    meaning_reversed: {
      short: "Lack of direction, hasty decisions, or creative blocks.",
      detailed: "Reversed, this Page may indicate scattered energy, lack of follow-through on creative projects, or letting enthusiasm override good judgment. There may be a tendency toward impulsiveness without considering consequences."
    },
    reflection_prompts: [
      "What new adventure is calling to me?",
      "How can I channel my enthusiasm more effectively?"
    ]
  },
  {
    id: "knight-of-wands",
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "knight",
    keywords: ["action", "adventure", "passion", "impulsiveness", "energy"],
    meaning_upright: {
      short: "Bold action and passionate pursuit of your goals.",
      detailed: "The Knight of Wands charges forward with passion and confidence. This energy is bold, action-oriented, and unafraid to take risks. While powerful, this knight may sometimes act before thinking. The invitation is to harness this dynamic energy with some awareness."
    },
    meaning_reversed: {
      short: "Recklessness, frustration, or energy without direction.",
      detailed: "Reversed, this Knight's energy becomes reckless, scattered, or frustrated by obstacles. There may be a tendency toward aggression, impatience, or starting things without the commitment to finish them."
    },
    reflection_prompts: [
      "Where do I need to take bolder action?",
      "Am I acting with passion or recklessness?"
    ]
  },
  {
    id: "queen-of-wands",
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "queen",
    keywords: ["confidence", "independence", "warmth", "determination", "vibrancy"],
    meaning_upright: {
      short: "Confident leadership and magnetic warmth that inspires others.",
      detailed: "The Queen of Wands embodies confident, vibrant energy that naturally draws others. She leads through inspiration rather than force, combining warmth with determination. This card suggests stepping into your personal power while remaining generous and authentic."
    },
    meaning_reversed: {
      short: "Self-doubt, jealousy, or demanding behavior.",
      detailed: "Reversed, this Queen may indicate insecurity masked by arrogance, jealousy of others' success, or becoming demanding rather than inspiring. Perhaps confidence has tipped into self-centeredness, or external validation is being sought at the expense of authentic expression."
    },
    reflection_prompts: [
      "How can I lead with both confidence and warmth?",
      "Where might insecurity be affecting my behavior?"
    ]
  },
  {
    id: "king-of-wands",
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "king",
    keywords: ["leadership", "vision", "entrepreneur", "honor", "bold action"],
    meaning_upright: {
      short: "Visionary leadership and the courage to pursue big goals.",
      detailed: "The King of Wands represents mastery of creative fire—visionary leadership that inspires others to action. This king leads with charisma and bold vision, willing to take calculated risks for meaningful goals. Success comes through authentic expression of your unique gifts."
    },
    meaning_reversed: {
      short: "Tyrannical leadership, setting unrealistic expectations, or losing vision.",
      detailed: "Reversed, this King's leadership may become domineering, his expectations unrealistic, or his vision clouded by ego. There may be a tendency to demand rather than inspire, or to lose sight of the bigger picture in pursuit of personal glory."
    },
    reflection_prompts: [
      "What vision am I called to lead toward?",
      "Am I inspiring others or trying to control them?"
    ]
  }
];

// Minor Arcana - Cups (14 cards)
const cups: Omit<TarotCard, "imageUrl">[] = [
  {
    id: "ace-of-cups",
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "ace",
    keywords: ["love", "new feelings", "emotional awakening", "intuition", "compassion"],
    meaning_upright: {
      short: "An outpouring of love and emotional new beginnings.",
      detailed: "The Ace of Cups represents the birth of deep emotion—new love, creative inspiration, or spiritual awakening. Your heart is opening to receive and give more fully. This is an invitation to embrace emotional vulnerability and trust the wisdom of your feelings."
    },
    meaning_reversed: {
      short: "Emotional blocks, repressed feelings, or love withheld.",
      detailed: "Reversed, this Ace suggests blocked emotions, difficulty accepting love, or creative inspiration that can't find expression. Perhaps past hurts are preventing openness, or you're struggling to connect with your emotional self."
    },
    reflection_prompts: [
      "What new emotional experience is emerging for me?",
      "How open am I to giving and receiving love?"
    ]
  },
  {
    id: "two-of-cups",
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "two",
    keywords: ["partnership", "connection", "mutual attraction", "unity", "respect"],
    meaning_upright: {
      short: "Deep connection and partnership based on mutual respect.",
      detailed: "The Two of Cups represents meaningful connection between two people—romantic or otherwise. This is a meeting of equals, based on mutual respect and authentic attraction. It speaks to the beauty of relationships where both parties are seen and valued."
    },
    meaning_reversed: {
      short: "Imbalance in relationships, disconnection, or broken bonds.",
      detailed: "Reversed, this card indicates relationships out of balance, misunderstandings, or connections that have lost their harmony. Perhaps one person is giving more than receiving, or communication has broken down."
    },
    reflection_prompts: [
      "Which relationships in my life feel truly balanced?",
      "How can I deepen my connections with others?"
    ]
  },
  {
    id: "three-of-cups",
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "three",
    keywords: ["celebration", "friendship", "community", "joy", "gathering"],
    meaning_upright: {
      short: "Joyful celebration with friends and community.",
      detailed: "The Three of Cups is a card of celebration, friendship, and the joy of community. This is about shared happiness, creative collaboration, and the support of those who care about you. A gathering or celebration may be at hand."
    },
    meaning_reversed: {
      short: "Isolation, gossip, or overindulgence in social situations.",
      detailed: "Reversed, this card may indicate isolation from community, friendships that have soured, or social gatherings that feel empty or excessive. Perhaps gossip or drama is affecting your social circle."
    },
    reflection_prompts: [
      "How am I celebrating life with others?",
      "What friendships need more attention?"
    ]
  },
  {
    id: "four-of-cups",
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "four",
    keywords: ["contemplation", "apathy", "reevaluation", "discontent", "meditation"],
    meaning_upright: {
      short: "Contemplation and possible disconnection from available opportunities.",
      detailed: "The Four of Cups shows a period of introspection that may border on apathy. You may be so focused inward that you're missing opportunities being offered. This card invites you to examine whether your contemplation is productive or has become avoidance."
    },
    meaning_reversed: {
      short: "Emerging from apathy, renewed motivation, or seizing opportunities.",
      detailed: "Reversed, this card suggests emerging from a period of discontent, seeing opportunities you'd missed, or feeling renewed motivation after a period of withdrawal. Sometimes you needed that pause to appreciate what's available."
    },
    reflection_prompts: [
      "What opportunities might I be overlooking?",
      "Is my introspection serving me or holding me back?"
    ]
  },
  {
    id: "five-of-cups",
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "five",
    keywords: ["grief", "loss", "regret", "disappointment", "mourning"],
    meaning_upright: {
      short: "Grief over loss while overlooking what remains.",
      detailed: "The Five of Cups represents grief, disappointment, or regret. While these feelings are valid and need acknowledgment, this card also reminds us that we may be so focused on what's lost that we miss what's still there. Mourning has its place, but so does recognizing remaining blessings."
    },
    meaning_reversed: {
      short: "Acceptance, moving on from grief, or finding unexpected sources of comfort.",
      detailed: "Reversed, this card indicates movement through grief, acceptance of loss, or beginning to see the good that remains. The period of intense mourning may be passing, making space for healing."
    },
    reflection_prompts: [
      "What loss am I still mourning?",
      "What blessings might I be overlooking in my grief?"
    ]
  },
  {
    id: "six-of-cups",
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "six",
    keywords: ["nostalgia", "innocence", "childhood", "reunion", "memories"],
    meaning_upright: {
      short: "Sweet nostalgia and the comfort of cherished memories.",
      detailed: "The Six of Cups brings the sweetness of nostalgia—cherished memories, childhood innocence, or reunions with people from your past. This card invites you to draw comfort from positive memories while also asking whether nostalgia is healing or an escape."
    },
    meaning_reversed: {
      short: "Living in the past, stuck in childhood patterns, or nostalgia becoming unhealthy.",
      detailed: "Reversed, this card suggests being stuck in the past, idealizing what was, or childhood patterns that no longer serve you. Perhaps nostalgia has become an escape from present challenges that need attention."
    },
    reflection_prompts: [
      "What past memories am I drawing comfort from?",
      "Am I using nostalgia to avoid the present?"
    ]
  },
  {
    id: "seven-of-cups",
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "seven",
    keywords: ["choices", "fantasy", "illusion", "wishful thinking", "options"],
    meaning_upright: {
      short: "Many choices and possibilities—but beware of illusions.",
      detailed: "The Seven of Cups presents a dazzling array of possibilities, but warns that not all that glitters is gold. This card invites discernment between genuine opportunities and wishful thinking. Dreams have value, but so does clear-eyed assessment of what's realistic."
    },
    meaning_reversed: {
      short: "Clarity emerging, making a choice, or being overwhelmed by options.",
      detailed: "Reversed, this card may indicate cutting through illusion to see clearly, finally making a decision, or alternatively, becoming paralyzed by too many options. The fog may be lifting, revealing which possibilities are truly worth pursuing."
    },
    reflection_prompts: [
      "Which of my dreams are realistic and which are fantasies?",
      "What decision have I been avoiding?"
    ]
  },
  {
    id: "eight-of-cups",
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "eight",
    keywords: ["departure", "walking away", "seeking truth", "disappointment", "journey"],
    meaning_upright: {
      short: "Walking away from what no longer fulfills you to seek something deeper.",
      detailed: "The Eight of Cups represents the difficult decision to leave something behind—even something you've invested in—because it no longer fulfills you. This journey is often solitary and uncertain, but something deeper calls you forward. Sometimes walking away is an act of courage."
    },
    meaning_reversed: {
      short: "Fear of leaving, aimless wandering, or avoiding necessary departure.",
      detailed: "Reversed, this card suggests difficulty leaving an unsatisfying situation, wandering without purpose, or staying where you don't belong out of fear. Perhaps the courage to walk away hasn't yet been found."
    },
    reflection_prompts: [
      "What am I staying in despite knowing it no longer serves me?",
      "What deeper truth am I seeking?"
    ]
  },
  {
    id: "nine-of-cups",
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "nine",
    keywords: ["satisfaction", "contentment", "wish fulfillment", "gratitude", "pleasure"],
    meaning_upright: {
      short: "Deep satisfaction and wishes fulfilled—a time of contentment.",
      detailed: "The Nine of Cups is traditionally the 'wish card'—a sign of satisfaction, contentment, and wishes coming true. This is a time to appreciate what you have, to feel genuine gratitude for the goodness in your life. Emotional fulfillment is within reach."
    },
    meaning_reversed: {
      short: "Dissatisfaction despite having what you wanted, or inner emptiness.",
      detailed: "Reversed, this card may indicate getting what you wanted but finding it doesn't bring expected satisfaction, materialism masking inner emptiness, or taking blessings for granted. True fulfillment may require looking beyond surface pleasures."
    },
    reflection_prompts: [
      "What am I truly grateful for right now?",
      "Am I appreciating what I have?"
    ]
  },
  {
    id: "ten-of-cups",
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "ten",
    keywords: ["harmony", "family", "emotional fulfillment", "happiness", "alignment"],
    meaning_upright: {
      short: "Complete emotional fulfillment and harmonious relationships.",
      detailed: "The Ten of Cups represents the highest emotional fulfillment—harmonious relationships, family happiness, and a sense of complete alignment between your life and your heart's desires. This is about lasting contentment, not fleeting pleasure."
    },
    meaning_reversed: {
      short: "Family discord, broken dreams, or disconnection from loved ones.",
      detailed: "Reversed, this card indicates disharmony in close relationships, family conflict, or a gap between the ideal and reality of your emotional life. Perhaps the picture of happiness you've been chasing doesn't match what truly fulfills you."
    },
    reflection_prompts: [
      "What does emotional fulfillment truly look like for me?",
      "How can I create more harmony in my relationships?"
    ]
  },
  {
    id: "page-of-cups",
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "page",
    keywords: ["creativity", "intuition", "sensitivity", "dreamer", "messages"],
    meaning_upright: {
      short: "Creative inspiration and emotional openness—a dreamer's spirit.",
      detailed: "The Page of Cups brings creative inspiration, intuitive messages, and an openness to emotional experience. This energy is imaginative and sensitive, often bringing unexpected ideas or emotional insights. A message about love or creative opportunity may be coming."
    },
    meaning_reversed: {
      short: "Emotional immaturity, creative blocks, or escapism through fantasy.",
      detailed: "Reversed, this Page may indicate emotional immaturity, creative blocks, or a tendency to escape reality through fantasy. Sensitivity may have become oversensitivity, or imagination has disconnected from practical reality."
    },
    reflection_prompts: [
      "What creative or intuitive message am I receiving?",
      "How can I balance imagination with reality?"
    ]
  },
  {
    id: "knight-of-cups",
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "knight",
    keywords: ["romance", "charm", "imagination", "idealism", "beauty"],
    meaning_upright: {
      short: "Following your heart and pursuing dreams with romantic idealism.",
      detailed: "The Knight of Cups follows the heart's call with romantic idealism and artistic sensitivity. This energy pursues beauty and meaning, often bringing offers of love or creative opportunity. The invitation is to honor your dreams while staying grounded."
    },
    meaning_reversed: {
      short: "Unrealistic expectations, moodiness, or disappointment in love.",
      detailed: "Reversed, this Knight's idealism may become impractical, his charm manipulative, or his sensitivity turn to moodiness. Perhaps expectations are too romantic to be realistic, or pursuing beauty has become superficial."
    },
    reflection_prompts: [
      "What dream am I being called to pursue?",
      "Are my expectations realistic?"
    ]
  },
  {
    id: "queen-of-cups",
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "queen",
    keywords: ["compassion", "intuition", "emotional depth", "nurturing", "calm"],
    meaning_upright: {
      short: "Deep emotional wisdom and nurturing compassion for self and others.",
      detailed: "The Queen of Cups embodies emotional intelligence, intuitive wisdom, and deep compassion. She nurtures without losing herself, feels deeply while maintaining boundaries, and trusts her inner knowing. This card invites you to access your own emotional wisdom."
    },
    meaning_reversed: {
      short: "Emotional overwhelm, codependency, or disconnection from feelings.",
      detailed: "Reversed, this Queen may indicate being overwhelmed by emotions—yours or others'—losing boundaries in caregiving, or alternatively, cutting off from feelings as protection. Perhaps nurturing has become codependent rather than healthy."
    },
    reflection_prompts: [
      "How can I trust my emotional wisdom more?",
      "Am I nurturing others at the expense of myself?"
    ]
  },
  {
    id: "king-of-cups",
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "king",
    keywords: ["emotional balance", "diplomacy", "compassion", "calm", "mastery"],
    meaning_upright: {
      short: "Mastery of emotions—leading with calm wisdom and compassionate presence.",
      detailed: "The King of Cups has mastered his emotional realm without suppressing it. He leads with calm wisdom, responds rather than reacts, and creates safe space for others' feelings. This is emotional intelligence in mature form—feeling deeply while remaining balanced."
    },
    meaning_reversed: {
      short: "Emotional manipulation, volatility, or suppression of feelings.",
      detailed: "Reversed, this King may indicate emotional manipulation, volatile moods beneath a calm surface, or suppressing feelings until they explode. Perhaps emotions are being used as tools rather than honored as genuine experience."
    },
    reflection_prompts: [
      "How well am I managing my emotional responses?",
      "Am I expressing or suppressing my true feelings?"
    ]
  }
];

// Minor Arcana - Swords (14 cards)
const swords: Omit<TarotCard, "imageUrl">[] = [
  {
    id: "ace-of-swords",
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "ace",
    keywords: ["clarity", "breakthrough", "truth", "mental clarity", "new ideas"],
    meaning_upright: {
      short: "A breakthrough of clarity and the power of truth.",
      detailed: "The Ace of Swords represents a breakthrough moment of mental clarity—cutting through confusion to see truth clearly. This is the birth of a new understanding, idea, or perspective that has the power to change everything. The mind is sharp and ready for decisive action."
    },
    meaning_reversed: {
      short: "Confusion, miscommunication, or using intellect destructively.",
      detailed: "Reversed, this Ace suggests mental confusion, miscommunication, or the destructive potential of sharp words and harsh judgments. Perhaps clarity is elusive, or intellect is being used as a weapon rather than a tool for understanding."
    },
    reflection_prompts: [
      "What truth is becoming clear to me?",
      "How am I using—or misusing—my mental power?"
    ]
  },
  {
    id: "two-of-swords",
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "two",
    keywords: ["indecision", "stalemate", "denial", "blocked emotions", "difficult choice"],
    meaning_upright: {
      short: "A difficult decision requiring you to face what you'd rather not see.",
      detailed: "The Two of Swords represents being stuck at a crossroads, often because both options seem equally valid or equally difficult. There may be a deliberate avoidance of looking at the situation clearly. A decision needs to be made, but first, you must remove the blindfold."
    },
    meaning_reversed: {
      short: "Information coming to light, making a decision, or overwhelm from too much information.",
      detailed: "Reversed, this card suggests the stalemate is breaking—either through new information, a forced decision, or overwhelm from seeing too much at once. The blindfold is coming off, whether you're ready or not."
    },
    reflection_prompts: [
      "What decision am I avoiding?",
      "What am I refusing to see?"
    ]
  },
  {
    id: "three-of-swords",
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "three",
    keywords: ["heartbreak", "grief", "sorrow", "painful truth", "betrayal"],
    meaning_upright: {
      short: "Heartbreak and the pain of confronting difficult truths.",
      detailed: "The Three of Swords represents heartbreak, grief, or the pain of confronting a difficult truth. This hurt is real and valid—the card doesn't minimize it. Yet sometimes the sword of truth, while painful, is necessary for healing. Allow yourself to grieve what needs grieving."
    },
    meaning_reversed: {
      short: "Healing from heartbreak, releasing pain, or suppressed grief.",
      detailed: "Reversed, this card may indicate the beginning of healing from past hurt, releasing old pain, or alternatively, grief that's been suppressed and needs expression. Sometimes we must fully feel the pain before we can release it."
    },
    reflection_prompts: [
      "What pain am I carrying that needs acknowledgment?",
      "Am I allowing myself to grieve, or am I suppressing it?"
    ]
  },
  {
    id: "four-of-swords",
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "four",
    keywords: ["rest", "recovery", "contemplation", "retreat", "restoration"],
    meaning_upright: {
      short: "A necessary period of rest, recovery, and mental restoration.",
      detailed: "The Four of Swords calls for rest and retreat—not giving up, but strategic withdrawal to recover your strength. After mental or physical exhaustion, this pause is necessary for restoration. Sometimes the best action is no action; the mind needs stillness to heal."
    },
    meaning_reversed: {
      short: "Restlessness, burnout, or premature return to activity.",
      detailed: "Reversed, this card suggests either reluctance to take needed rest, restlessness during recovery, or returning to activity before you're truly restored. Perhaps the break has gone on too long, or you're pushing yourself when you should be recuperating."
    },
    reflection_prompts: [
      "What rest does my mind or body need?",
      "Am I resisting or rushing necessary recovery?"
    ]
  },
  {
    id: "five-of-swords",
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "five",
    keywords: ["conflict", "defeat", "hollow victory", "betrayal", "loss"],
    meaning_upright: {
      short: "Conflict where winning comes at too high a cost.",
      detailed: "The Five of Swords represents conflict where victory feels hollow—you may have won the argument but lost something more important. This card asks whether the fight is worth the damage to relationships or self-respect. Sometimes the wise choice is to walk away."
    },
    meaning_reversed: {
      short: "Reconciliation after conflict, learning from defeat, or ongoing resentment.",
      detailed: "Reversed, this card may indicate reconciliation after dispute, learning valuable lessons from defeat, or resentment that lingers from past conflicts. Perhaps it's time to make peace or accept that some battles shouldn't have been fought."
    },
    reflection_prompts: [
      "What am I fighting for, and is it worth the cost?",
      "What conflicts need resolution or release?"
    ]
  },
  {
    id: "six-of-swords",
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "six",
    keywords: ["transition", "moving on", "leaving behind", "travel", "healing"],
    meaning_upright: {
      short: "Moving toward calmer waters—transition away from difficulty.",
      detailed: "The Six of Swords represents transition from troubled waters to calmer shores. While you carry the baggage of past difficulties, you're moving toward healing. This journey may be difficult but necessary—sometimes you must leave something behind to find peace."
    },
    meaning_reversed: {
      short: "Difficulty moving on, resistance to necessary change, or returning to old patterns.",
      detailed: "Reversed, this card suggests difficulty leaving behind what needs to be left, resistance to necessary transitions, or returning to troubled situations you'd thought you'd escaped. Perhaps the journey to healing keeps getting postponed."
    },
    reflection_prompts: [
      "What difficult situation am I ready to leave behind?",
      "What's preventing me from moving toward calmer waters?"
    ]
  },
  {
    id: "seven-of-swords",
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "seven",
    keywords: ["deception", "strategy", "stealth", "cunning", "getting away with something"],
    meaning_upright: {
      short: "Strategy and cunning—but watch for deception, yours or others'.",
      detailed: "The Seven of Swords speaks to strategy and sometimes necessary cunning—but it also warns about deception. Someone may not be playing fair, or you may be tempted to take shortcuts that compromise integrity. Not all battles are won through direct confrontation, but consider the ethics of your approach."
    },
    meaning_reversed: {
      short: "Deception discovered, coming clean, or failed schemes.",
      detailed: "Reversed, this card often indicates that hidden actions are coming to light—schemes are failing, secrets are being revealed, or there's an opportunity to come clean before being caught. Perhaps honesty, though harder, is the better path."
    },
    reflection_prompts: [
      "Where might I be deceiving myself or others?",
      "Is my strategy ethical, or am I taking shortcuts?"
    ]
  },
  {
    id: "eight-of-swords",
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "eight",
    keywords: ["restriction", "victim mentality", "self-imposed limitations", "trapped", "fear"],
    meaning_upright: {
      short: "Feeling trapped by circumstances, often more than is really true.",
      detailed: "The Eight of Swords shows feeling trapped, restricted, or powerless—but often the bonds are more psychological than physical. Fear, negative thinking, or victim mentality may be keeping you stuck when movement is actually possible. The blindfold can be removed; the way out exists."
    },
    meaning_reversed: {
      short: "Breaking free from limitations, seeing options, or temporary relief.",
      detailed: "Reversed, this card indicates beginning to see through self-imposed limitations, finding ways out of seemingly trapped situations, or temporary relief from feelings of restriction. The prison may have been largely mental."
    },
    reflection_prompts: [
      "What limitations might I be imposing on myself?",
      "What options am I not seeing because of fear?"
    ]
  },
  {
    id: "nine-of-swords",
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "nine",
    keywords: ["anxiety", "worry", "nightmares", "despair", "fear"],
    meaning_upright: {
      short: "Anxiety and worry that weighs heavily, often in the dark hours.",
      detailed: "The Nine of Swords represents the weight of worry, anxiety, or guilt that keeps you up at night. The mental anguish is real, but often what we fear is worse than reality. This card acknowledges your suffering while gently suggesting that the swords above your head may not fall as you fear."
    },
    meaning_reversed: {
      short: "Anxiety beginning to ease, reaching out for help, or learning to manage worry.",
      detailed: "Reversed, this card may indicate anxiety beginning to lessen, finding ways to manage worry, or reaching out for the support you need. Perhaps you're realizing that your worst fears haven't materialized."
    },
    reflection_prompts: [
      "What worries are keeping me up at night?",
      "How much of my fear is based on reality versus imagination?"
    ]
  },
  {
    id: "ten-of-swords",
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "ten",
    keywords: ["ending", "rock bottom", "betrayal", "loss", "painful endings"],
    meaning_upright: {
      short: "A painful ending—but also the promise that the worst is over.",
      detailed: "The Ten of Swords shows a painful ending, complete defeat, or hitting rock bottom. While this image is stark, there's a hidden message: when you're at the bottom, the only direction is up. This ending, however painful, makes way for new beginnings. Dawn is visible on the horizon."
    },
    meaning_reversed: {
      short: "Recovery beginning, surviving the worst, or refusing to let go of pain.",
      detailed: "Reversed, this card may indicate beginning to recover from a devastating blow, surviving something you thought would destroy you, or alternatively, prolonging pain by refusing to accept that something has ended."
    },
    reflection_prompts: [
      "What painful ending am I facing or recovering from?",
      "Can I see that this ending might make space for new beginnings?"
    ]
  },
  {
    id: "page-of-swords",
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "page",
    keywords: ["curiosity", "restlessness", "mental energy", "vigilance", "new ideas"],
    meaning_upright: {
      short: "Mental curiosity and the eager energy of new ideas.",
      detailed: "The Page of Swords brings sharp mental energy—curiosity, quick thinking, and eagerness for knowledge. This energy is vigilant and questioning, perhaps bringing news or a new perspective. There's restlessness here too, a mind that's always active and ready to engage."
    },
    meaning_reversed: {
      short: "Scattered thinking, gossip, or using words carelessly.",
      detailed: "Reversed, this Page may indicate scattered mental energy, gossip, or using words as weapons without considering their impact. Perhaps there's a tendency toward cynicism or intellectual arrogance that undercuts genuine understanding."
    },
    reflection_prompts: [
      "What am I curious about learning or understanding?",
      "Am I using my words and ideas constructively?"
    ]
  },
  {
    id: "knight-of-swords",
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "knight",
    keywords: ["action", "ambition", "drive", "assertiveness", "speed"],
    meaning_upright: {
      short: "Swift action and determined pursuit of truth or goals.",
      detailed: "The Knight of Swords charges forward with fierce determination and mental acuity. This energy is fast, ambitious, and unafraid to speak truth or pursue goals assertively. While powerful, this knight may sometimes forget to consider the impact of his rush forward."
    },
    meaning_reversed: {
      short: "Recklessness, impatience, or scattered direction.",
      detailed: "Reversed, this Knight's speed becomes reckless, his determination turns to stubbornness, or his direction becomes scattered. Perhaps words are being spoken without thought of their impact, or ambition has override wisdom."
    },
    reflection_prompts: [
      "Where do I need to be more assertive?",
      "Am I moving forward thoughtfully or recklessly?"
    ]
  },
  {
    id: "queen-of-swords",
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "queen",
    keywords: ["perception", "clear boundaries", "independence", "honest communication", "discernment"],
    meaning_upright: {
      short: "Clear perception and the wisdom of healthy boundaries.",
      detailed: "The Queen of Swords sees clearly and communicates honestly, even when the truth is difficult. She maintains independence and healthy boundaries, valuing clarity over comfort. Her wisdom comes from experience, including pain, which has sharpened rather than hardened her."
    },
    meaning_reversed: {
      short: "Coldness, bitterness, or overly harsh judgment.",
      detailed: "Reversed, this Queen's clarity may become coldness, her boundaries too rigid, or her honesty harsh rather than helpful. Perhaps past pain has led to bitterness, or self-protection has turned into isolation from genuine connection."
    },
    reflection_prompts: [
      "Where do I need clearer boundaries?",
      "Am I being honest or harsh in my communication?"
    ]
  },
  {
    id: "king-of-swords",
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "king",
    keywords: ["intellectual power", "authority", "truth", "justice", "clarity"],
    meaning_upright: {
      short: "Mastery of the mind—clear thinking and ethical authority.",
      detailed: "The King of Swords represents intellectual mastery and the authority that comes from clear thinking and ethical standards. He makes decisions based on truth and principle rather than emotion or popularity. This is the energy of fair judgment and strategic wisdom."
    },
    meaning_reversed: {
      short: "Abuse of power, cold manipulation, or tyrannical thinking.",
      detailed: "Reversed, this King may use his intellectual power for manipulation, become tyrannical in his judgments, or mistake rigid thinking for clarity. Perhaps authority has become authoritarian, or logic is being used to justify what the heart knows is wrong."
    },
    reflection_prompts: [
      "Where do I need to think more clearly or ethically?",
      "Am I using my mental power wisely or manipulatively?"
    ]
  }
];

// Minor Arcana - Pentacles (14 cards)
const pentacles: Omit<TarotCard, "imageUrl">[] = [
  {
    id: "ace-of-pentacles",
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "ace",
    keywords: ["opportunity", "prosperity", "new venture", "manifestation", "abundance"],
    meaning_upright: {
      short: "A new opportunity for material prosperity or practical accomplishment.",
      detailed: "The Ace of Pentacles represents the seed of material opportunity—a new job, financial opportunity, or practical venture with real potential. This is the beginning of something that can grow into tangible abundance if nurtured carefully. The offer is real; the work of building it is ahead."
    },
    meaning_reversed: {
      short: "Missed opportunities, poor planning, or financial setbacks.",
      detailed: "Reversed, this Ace may indicate a missed opportunity, poor planning that undermines potential success, or financial setbacks. Perhaps an opportunity isn't as solid as it appears, or you're not ready to do the work required to make it real."
    },
    reflection_prompts: [
      "What new opportunity is presenting itself?",
      "Am I prepared to do the work to make this real?"
    ]
  },
  {
    id: "two-of-pentacles",
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "two",
    keywords: ["balance", "adaptability", "juggling", "flexibility", "priorities"],
    meaning_upright: {
      short: "Juggling multiple priorities with adaptability and grace.",
      detailed: "The Two of Pentacles represents the art of balance—managing multiple responsibilities, adapting to changing circumstances, and keeping things moving even when life feels like a juggling act. Flexibility and prioritization are key; you can handle this if you stay nimble."
    },
    meaning_reversed: {
      short: "Overwhelm, poor time management, or dropping responsibilities.",
      detailed: "Reversed, this card suggests the juggling act is becoming overwhelming, priorities are confused, or some balls are being dropped. Perhaps it's time to simplify rather than continue trying to manage too much at once."
    },
    reflection_prompts: [
      "How am I managing my competing priorities?",
      "What might I need to let go of to create more balance?"
    ]
  },
  {
    id: "three-of-pentacles",
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "three",
    keywords: ["teamwork", "collaboration", "skill", "implementation", "craftsmanship"],
    meaning_upright: {
      short: "Successful collaboration and the rewards of skilled work.",
      detailed: "The Three of Pentacles celebrates teamwork and skilled craftsmanship. Different talents coming together create something greater than any individual could achieve. This card speaks to the early stages of building something significant—plans being implemented, skills being recognized, collaboration bearing fruit."
    },
    meaning_reversed: {
      short: "Lack of teamwork, poor quality work, or skills going unrecognized.",
      detailed: "Reversed, this card indicates collaboration problems—team conflict, skills not being valued, or work quality suffering. Perhaps everyone is working at cross-purposes, or good work isn't being acknowledged."
    },
    reflection_prompts: [
      "How am I contributing my skills to collaborative efforts?",
      "Is my work being recognized appropriately?"
    ]
  },
  {
    id: "four-of-pentacles",
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "four",
    keywords: ["security", "control", "conservation", "possessiveness", "stability"],
    meaning_upright: {
      short: "Holding onto security, perhaps too tightly.",
      detailed: "The Four of Pentacles represents the desire for security and control over your resources. While prudent conservation has its place, this card asks whether your grip is too tight. Fear of loss can become its own prison, preventing both generosity and growth."
    },
    meaning_reversed: {
      short: "Letting go of control, generosity, or financial instability.",
      detailed: "Reversed, this card may indicate releasing tight control, finding freedom through generosity, or alternatively, financial instability from poor planning. Perhaps it's time to loosen your grip and trust that security doesn't require clutching."
    },
    reflection_prompts: [
      "What am I holding onto too tightly?",
      "Is my desire for security limiting my growth?"
    ]
  },
  {
    id: "five-of-pentacles",
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "five",
    keywords: ["hardship", "isolation", "worry", "insecurity", "struggle"],
    meaning_upright: {
      short: "Material or spiritual hardship—but help may be closer than you realize.",
      detailed: "The Five of Pentacles represents difficult times—financial struggle, feeling left out in the cold, or spiritual poverty. The suffering is real, but this card also hints that help may be available if you're willing to seek it. Sometimes pride or shame keeps us from the support that's nearby."
    },
    meaning_reversed: {
      short: "Recovery from hardship, finding help, or end of isolation.",
      detailed: "Reversed, this card indicates recovery from difficult times, finally accepting help that's been available, or the end of a period of isolation and worry. The worst may be passing; warmth is within reach."
    },
    reflection_prompts: [
      "What help might be available that I haven't sought?",
      "What would it take to ask for support?"
    ]
  },
  {
    id: "six-of-pentacles",
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "six",
    keywords: ["generosity", "charity", "sharing", "fairness", "reciprocity"],
    meaning_upright: {
      short: "The flow of giving and receiving—generosity and fair exchange.",
      detailed: "The Six of Pentacles represents the healthy flow of resources—giving and receiving in balance. This may be a time of generosity (yours or someone else's), fair payment for work, or charitable exchange. The card reminds us that wealth is meant to circulate, not stagnate."
    },
    meaning_reversed: {
      short: "Strings attached, unfair exchange, or imbalanced giving.",
      detailed: "Reversed, this card suggests generosity with strings attached, unfair exchanges, or giving and receiving out of balance. Perhaps what looks like charity is actually control, or you're giving more than you're receiving (or vice versa)."
    },
    reflection_prompts: [
      "How is the flow of giving and receiving in my life?",
      "Am I generous without strings attached?"
    ]
  },
  {
    id: "seven-of-pentacles",
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "seven",
    keywords: ["assessment", "patience", "investment", "waiting", "evaluation"],
    meaning_upright: {
      short: "Pausing to assess progress and consider whether your investment is paying off.",
      detailed: "The Seven of Pentacles represents a moment of assessment—looking at what you've cultivated and evaluating whether the results justify the effort. This is a time for patience and reflection rather than more planting. Sometimes we need to pause and see what's actually growing before deciding next steps."
    },
    meaning_reversed: {
      short: "Impatience with results, poor returns, or lack of planning.",
      detailed: "Reversed, this card suggests impatience with the pace of growth, investments that aren't paying off, or a lack of long-term planning. Perhaps you expected faster results, or it's becoming clear that this isn't the right field to cultivate."
    },
    reflection_prompts: [
      "What investments am I making, and are they paying off?",
      "Do I need to continue cultivating, or is it time to change direction?"
    ]
  },
  {
    id: "eight-of-pentacles",
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "eight",
    keywords: ["skill development", "diligence", "mastery", "detail", "craftsmanship"],
    meaning_upright: {
      short: "Dedicated effort to develop skills and master your craft.",
      detailed: "The Eight of Pentacles represents the diligent work of skill development—the apprentice committed to mastering their craft one careful detail at a time. This is about showing up every day to do the work, knowing that mastery comes through sustained effort rather than shortcuts."
    },
    meaning_reversed: {
      short: "Shortcuts, lack of focus, or wasted effort.",
      detailed: "Reversed, this card suggests taking shortcuts instead of doing proper work, scattered effort that doesn't build real skill, or perfectionism that paralyzes rather than refines. Perhaps you're working hard but not smart, or avoiding the discipline true mastery requires."
    },
    reflection_prompts: [
      "What skill am I developing through dedicated practice?",
      "Am I taking shortcuts or doing the real work?"
    ]
  },
  {
    id: "nine-of-pentacles",
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "nine",
    keywords: ["abundance", "self-sufficiency", "luxury", "accomplishment", "independence"],
    meaning_upright: {
      short: "Enjoying the fruits of your labor—self-sufficient abundance.",
      detailed: "The Nine of Pentacles represents the rewards of discipline and hard work—a comfortable abundance you've created through your own efforts. This is self-sufficient prosperity, the satisfaction of enjoying what you've built. Take time to appreciate your accomplishments and the security they've created."
    },
    meaning_reversed: {
      short: "Over-investment in work, superficial success, or financial setbacks.",
      detailed: "Reversed, this card may indicate that material success has come at too high a personal cost, success that feels hollow, or financial setbacks threatening hard-won security. Perhaps you've sacrificed too much for prosperity, or appearances of abundance mask real struggles."
    },
    reflection_prompts: [
      "What abundance have I created through my efforts?",
      "Am I enjoying my success, or is work consuming my life?"
    ]
  },
  {
    id: "ten-of-pentacles",
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "ten",
    keywords: ["legacy", "inheritance", "family wealth", "long-term success", "tradition"],
    meaning_upright: {
      short: "Lasting wealth and the security of family or legacy.",
      detailed: "The Ten of Pentacles represents lasting prosperity—wealth that spans generations, the security of family support, or the culmination of long-term planning. This card speaks to legacy, tradition, and the foundation you're building not just for yourself but for those who come after."
    },
    meaning_reversed: {
      short: "Family financial issues, squandered inheritance, or focusing too much on material legacy.",
      detailed: "Reversed, this card may indicate family disputes about money, inherited wealth being squandered, or an overemphasis on material legacy at the expense of other values. Perhaps the family business isn't as solid as it appears, or tradition has become burden rather than blessing."
    },
    reflection_prompts: [
      "What legacy am I building or receiving?",
      "Is my focus on material security balanced with other values?"
    ]
  },
  {
    id: "page-of-pentacles",
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "page",
    keywords: ["ambition", "desire to learn", "opportunity", "planning", "studiousness"],
    meaning_upright: {
      short: "The beginning of a practical venture or new skill to learn.",
      detailed: "The Page of Pentacles brings opportunity for practical growth—a new course of study, a promising new job, or the early stages of a venture that could become significant. This energy is studious and ambitious, willing to learn from the ground up and plan carefully for future success."
    },
    meaning_reversed: {
      short: "Lack of focus, procrastination, or missed opportunities.",
      detailed: "Reversed, this Page may indicate lack of focus that undermines practical goals, procrastination on important projects, or opportunities missed due to poor follow-through. Perhaps grand plans aren't being matched by practical action."
    },
    reflection_prompts: [
      "What practical skill or opportunity is emerging for me?",
      "Am I taking concrete steps toward my material goals?"
    ]
  },
  {
    id: "knight-of-pentacles",
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "knight",
    keywords: ["responsibility", "routine", "hard work", "reliability", "persistence"],
    meaning_upright: {
      short: "Steady, reliable progress through dedicated work.",
      detailed: "The Knight of Pentacles moves forward through steady, reliable effort. Unlike the impetuous Knights of other suits, this knight values persistence over speed, routine over excitement. He gets things done through showing up consistently and doing the work, even when it's not glamorous."
    },
    meaning_reversed: {
      short: "Stubbornness, boredom, or stagnation from too much routine.",
      detailed: "Reversed, this Knight's steadiness becomes stubbornness, his reliability turns to rigidity, or routine has become rut. Perhaps progress has stalled because the approach isn't working, or life has become all work and no joy."
    },
    reflection_prompts: [
      "Where do I need more steadiness and dedication?",
      "Is my routine supporting growth or creating stagnation?"
    ]
  },
  {
    id: "queen-of-pentacles",
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "queen",
    keywords: ["nurturing", "abundance", "practical wisdom", "security", "generosity"],
    meaning_upright: {
      short: "Creating abundance through practical wisdom and generous nurturing.",
      detailed: "The Queen of Pentacles embodies abundant, grounded nurturing. She creates security and comfort for herself and those she cares for, combining practical wisdom with generous warmth. Her prosperity comes from understanding that true wealth includes the richness of a well-tended life."
    },
    meaning_reversed: {
      short: "Neglecting self or others, financial insecurity, or material obsession.",
      detailed: "Reversed, this Queen may indicate neglecting yourself while caring for others, financial worries that undermine your peace, or obsession with material comfort at the expense of other values. Perhaps nurturing has become smothering, or insecurity drives unhealthy behaviors."
    },
    reflection_prompts: [
      "How am I nurturing myself and others?",
      "Is my relationship with material security healthy?"
    ]
  },
  {
    id: "king-of-pentacles",
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "king",
    keywords: ["abundance", "security", "leadership", "discipline", "success"],
    meaning_upright: {
      short: "Mastery of the material world—successful, secure, and generous leadership.",
      detailed: "The King of Pentacles has achieved material mastery through discipline, wisdom, and hard work. He leads with the security of proven success, generous because he has enough to share. This is the energy of successful business, wise investment, and the satisfaction of goals achieved through persistent effort."
    },
    meaning_reversed: {
      short: "Greed, materialism, or using wealth for power.",
      detailed: "Reversed, this King's success may have curdled into greed, his security become hoarding, or his authority turned into financial manipulation. Perhaps wealth has become the goal rather than the means, or business success has come at ethical cost."
    },
    reflection_prompts: [
      "How am I using my material resources and success?",
      "Is my pursuit of security balanced with generosity?"
    ]
  }
];

// Complete deck combining all cards
export const tarotDeck: TarotCard[] = [
  ...majorArcana,
  ...wands,
  ...cups,
  ...swords,
  ...pentacles
].map((card) => ({ ...card, imageUrl: getCardImageUrl(card) }));

// Helper function to draw cards with random orientation
export function drawCards(count: number = 3, spreadId: string = "three-card"): DrawnCard[] {
  const spread = spreads.find(s => s.id === spreadId) || spreads[1];
  const actualCount = Math.min(count, spread.cardCount, tarotDeck.length);
  
  // Shuffle deck
  const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);
  
  // Draw cards with random orientation
  return shuffled.slice(0, actualCount).map((card, index) => ({
    ...card,
    orientation: Math.random() < 0.5 ? "upright" : "reversed" as Orientation,
    positionLabel: spread.positions[index] || `Position ${index + 1}`
  }));
}

// For backwards compatibility with old code
export function drawThreeCards(): DrawnCard[] {
  return drawCards(3, "three-card");
}

// Helper to get meaning based on orientation
export function getCardMeaning(card: DrawnCard): { short: string; detailed: string } {
  return card.orientation === "upright" ? card.meaning_upright : card.meaning_reversed;
}

// Overlays the Lithuanian translation for a card's display text (name, keywords,
// meanings, reflection prompts) when the active language is Lithuanian. Structural
// fields (id, arcana, suit, rank, orientation, positionLabel, imageUrl) pass through unchanged.
export function localizeCard<T extends DrawnCard | TarotCard>(card: T, lang: string): T {
  if (!lang.startsWith("lt")) return card;
  const translation = tarotDeckLt[card.id];
  if (!translation) return card;
  return {
    ...card,
    name: translation.name,
    keywords: translation.keywords,
    meaning_upright: translation.meaning_upright,
    meaning_reversed: translation.meaning_reversed,
    reflection_prompts: translation.reflection_prompts,
  };
}

// Resolves a spread position into display text. `key` is one of the i18n keys
// stored in Spread.positions (e.g. "present"), or already-final text built from
// user input (e.g. "Stay in my role — Energy") which simply passes through
// unchanged since it won't match a translation key.
export function translatePosition(key: string, t: (key: string, values?: Record<string, string | number | Date>) => string): string {
  return t(`ritual.position.${key}`);
}
