import { GENES, PARENT_COLORS, shadeName } from "./coats";
import { dnaOptions, LOCI, lookOfColor, usefulTests } from "./genetics";
import type { Locus, Parent, TestAdvice } from "./genetics";
import type { Coat, Option } from "./types";

export const LOCUS_NAMES: Record<Locus, string> = {
  K: "K, dominant black / brindle", E: "E, melanistic mask / recessive red", A: "A, agouti",
  B: "B, brown", D: "D, dilution", S: "S, piebald",
};

export const MASK_OPTIONS: Option[] = [
  { value: "", label: "Not known, or hidden by white" },
  { value: "yes", label: "Yes, fully or partly visible" },
  { value: "no", label: "No" },
];

export const WHITE_OPTIONS: Option[] = [
  { value: "", label: "Not known" },
  { value: "little", label: "Little or none" },
  { value: "some", label: "Irish-type markings, “Boston” (muzzle, collar, chest, belly, feet)" },
  { value: "piebald", label: "Piebald (colored patches on white) or mostly white" },
];

/** What each K result means, because the K test does not identify brindle. */
const K_MEANINGS: Record<string, string> = {
  "Kᴮ/Kᴮ": "black or brindle",
  "Kᴮ/kʸ": "black or brindle, carries kʸ",
  "kʸ/kʸ": "not brindle, not dominant black",
  "Kᴮ/kᵇʳ": "black, carries brindle",
  "kᵇʳ/kᵇʳ": "brindle, two copies",
  "kᵇʳ/kʸ": "brindle, one copy",
  "Kᴮ/n": "black or brindle",
  "n/n": "brindle or kʸ, not dominant black",
};
const resultLabel = (l: Locus, result: string) => l === "K" ? `${result}: ${K_MEANINGS[result]}` : result;

export const dnaSelectOptions = (l: Locus): Option[] =>
  [{ value: "", label: "Not tested" }, ...dnaOptions(l).map(o => ({ value: o, label: resultLabel(l, o) }))];

const EXTRA_HINTS: Partial<Record<Locus, string>> = {
  K: "Lab tests do not identify kᵇʳ (brindle), so choose it only if you know it from the dog’s relatives. n = kᵇʳ or kʸ.",
  E: "Eˣ = no mask allele.",
  S: "N/S on some reports means S/sᵖ.",
};
export const dnaHint = (l: Locus) => [GENES.find(g => g.locus === l)?.mode, EXTRA_HINTS[l]].filter(Boolean).join(". ");

/** Name of the parent's color in the list, for example "Red" for a red "Red or fawn" dog. */
export function parentColorLabel({ color, shade = "medium" }: Pick<Parent, "color" | "shade">): string {
  const known = lookOfColor(color);
  return known ? shadeName(known.pigment, known.pattern, shade) : "";
}

export function parentCoat({ color, shade, mask, white }: Parent): Coat | null {
  const known = lookOfColor(color);
  if (!known) return null;
  const { pigment, pattern } = known;
  return { pigment, pattern, mask: mask === "yes" && pattern !== "solid", white: white || "little", tone: shade };
}

/** The entered DNA results in one line, for example "K: kʸ/kʸ, D: D/d". */
export const dnaSummary = ({ dna }: Parent) =>
  LOCI.filter(l => dna[l]).map(l => `${l}: ${dna[l]}`).join(", ");

/** Colors to choose from, by dark pigment and in the order of the color chart. */
export const colorsOf = (pigment: Coat["pigment"]) =>
  PARENT_COLORS.filter(c => lookOfColor(c.color)?.pigment === pigment);

/** 0% and 100% are shown only when the result is certain. */
export function pct(p: number): string {
  if (p < 1e-9) return "0%";
  if (p < 0.01) return "under 1%";
  const certain = p > 1 - 1e-9;
  return certain ? "100%" : `${Math.min(99, Math.round(p * 100))}%`;
}

const MIN_POSSIBLE = 0.01;

/** One suggested DNA test in words. */
export function adviceText({ parent, locus, trait, outcomes }: TestAdvice): { advice: string; results: string } {
  const decides = outcomes.some(o => o.p < MIN_POSSIBLE) && outcomes.some(o => o.p >= MIN_POSSIBLE);
  const askFirst = locus === "K" ? " Not every lab can tell brindle apart, so ask first how it reports it." : "";
  return {
    advice: `Test the ${parent} for ${locus}: it ${decides ? `shows whether ${trait} are possible` : `makes the chance of ${trait} more exact`}.`,
    results: `Chance of ${trait}: ${outcomes.map(o => `${pct(o.p)} with ${o.result}`).join(", ")}.${askFirst}`,
  };
}

export const MAX_TESTS = 3;

/** What the PDF says about the parents and the suggested tests. */
export function litterPdfTexts(sire: Parent, dam: Parent) {
  const labelOf = (options: Option[], value: string) => options.find(o => o.value === value)?.label ?? "";
  return {
    parents: [sire, dam].map((parent, i) => ({
      title: i === 0 ? "Father" : "Mother",
      lines: [
        `Color: ${parentColorLabel(parent) || "not known"}`,
        `Face mask: ${labelOf(MASK_OPTIONS, parent.mask)}`,
        `White: ${labelOf(WHITE_OPTIONS, parent.white)}`,
        `DNA results: ${dnaSummary(parent) || "none"}`,
      ],
    })),
    tests: usefulTests(sire, dam).slice(0, MAX_TESTS).map(test => {
      const { advice, results } = adviceText(test);
      return `${advice} ${results}`;
    }),
  };
}
