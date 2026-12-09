import type { PricingPlan } from "./PricingCard";

/* The pricing card's demo plans — its gallery's and its test's only. */

export const DEMO_PLANS: readonly PricingPlan[] = [
  { id: "free", name: "Free", price: 0, currency: "USD", description: "For trying it out.", features: ["One project", "Community support"] },
  {
    id: "pro",
    name: "Professional",
    price: 15,
    currency: "USD",
    description: "For a growing team.",
    features: ["Unlimited projects", "Priority support", "תמיכה בעברית"],
    recommended: true,
  },
  { id: "enterprise", name: "Enterprise", price: null, currency: "USD", description: "For an organisation.", features: ["Single sign-on", "An agreed service level"] },
];
