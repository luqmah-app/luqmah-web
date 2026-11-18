import { Check, Clock, X, createLucideIcon, type LucideIcon } from "lucide-react";
import type { ProductStatus } from "@/lib/types";

// Bare question mark, path from design-source/Components.dc.html (Lucide only has it inside a circle).
const QuestionMark = createLucideIcon("verdict-question-mark", [
  ["path", { d: "M9.2 9.2a2.9 2.9 0 1 1 4.1 2.6c-0.8 0.4-1.3 1-1.3 1.9v0.6", key: "q1" }],
  ["circle", { cx: "12", cy: "17.8", r: "1.2", fill: "currentColor", stroke: "none", key: "q2" }],
]);

export type Verdict = {
  label: "Halal" | "Doubtful" | "Haram" | "Checking";
  solid: string;
  tint: string;
  text: string;
  /** Icon color on the solid circle. */
  iconColor: string;
  icon: LucideIcon;
};

// BRAND.md section 4. UNKNOWN shows as Checking.
export const VERDICT: Record<ProductStatus, Verdict> = {
  HALAL: {
    label: "Halal",
    solid: "bg-halal-solid",
    tint: "bg-halal-tint",
    text: "text-halal-text",
    iconColor: "text-white",
    icon: Check,
  },
  DOUBTFUL: {
    label: "Doubtful",
    solid: "bg-doubtful-solid",
    tint: "bg-doubtful-tint",
    text: "text-doubtful-text",
    iconColor: "text-doubtful-text",
    icon: QuestionMark,
  },
  HARAM: {
    label: "Haram",
    solid: "bg-haram-solid",
    tint: "bg-haram-tint",
    text: "text-haram-text",
    iconColor: "text-white",
    icon: X,
  },
  UNKNOWN: {
    label: "Checking",
    solid: "bg-unknown-solid",
    tint: "bg-unknown-tint",
    text: "text-unknown-text",
    iconColor: "text-white",
    icon: Clock,
  },
};
