export type MembershipTier = "free" | "plus" | "premium";

export interface MembershipPlan {
  tier: MembershipTier | "single";
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    tier: "free",
    name: "Free",
    price: "€0",
    period: "always",
    description: "Draw cards and read the start of every interpretation, no account required.",
    features: [
      "Unlimited card draws",
      "Preview of every reading",
      "All 4 ritual types",
    ],
  },
  {
    tier: "single",
    name: "Unlock a Reading",
    price: "€1",
    period: "per reading",
    description: "Unlock the full interpretation for one specific reading, right after you receive it.",
    features: [
      "Full text for that one reading",
      "One-time payment, no subscription",
      "Available right after each reading",
    ],
  },
  {
    tier: "plus",
    name: "Plus",
    price: "€8",
    period: "/month",
    description: "Full interpretations for every reading, every ritual type, no per-reading payment.",
    features: [
      "Full interpretation, all 4 ritual types",
      "No €1 unlock needed",
      "Cancel anytime",
    ],
    highlight: true,
  },
  {
    tier: "premium",
    name: "Premium",
    price: "€12",
    period: "/month",
    description: "Everything in Plus, plus full access to your My Space history.",
    features: [
      "Everything in Plus",
      "Full journal & mood check-in history",
      "Full reflection calendar (no date limit)",
      "Complete monthly overview, not just this month",
    ],
  },
];

/** All paid tiers unlock full reading text for every ritual type. */
export function hasFullReadingAccess(tier: MembershipTier, isReadingUnlocked: boolean): boolean {
  return tier !== "free" || isReadingUnlocked;
}

/** Only Premium unlocks unrestricted My Space (journal/calendar/monthly history). */
export function hasFullSpaceAccess(tier: MembershipTier): boolean {
  return tier === "premium";
}
