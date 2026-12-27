import type { Genotype, Locus, Parent, Pattern, Pigment, Shade, White } from "./genetics";

export type RedTone = Shade | "cream";

export type Option = { value: string; label: string };

export type Coat = {
  pigment: Pigment;
  pattern: Pattern;
  mask: boolean;
  white: White;
  /** Which piebald drawing to use: every piebald dog has its patches in other places */
  layout?: number;
  tone?: RedTone;
};

export type IllustrationProps = {
  coat: Coat;
  label: string;
  faded?: boolean;
};

export type StandardWarningProps = {
  note: string;
};

export type ParentFormProps = {
  title: string;
  value: Parent;
  showDna: boolean;
  onChange: (parent: Parent) => void;
};

export type CoatPickerProps = {
  title: string;
  value: Parent;
  onChange: (picked: Pick<Parent, "color" | "shade">) => void;
};

export type LitterCalculatorProps = {
  onExplore: (coat: Coat) => void;
};

export type TestAdviceProps = {
  sire: Parent;
  dam: Parent;
};

export type LitterPdfData = {
  parents: { title: string; lines: string[]; dog: SVGSVGElement | null }[];
  puppies: { name: string; p: number; dog: SVGSVGElement | null }[];
  tests: string[];
  notes: string[];
};

export type GeneExplorerProps = {
  genotype: Genotype;
  shade: Shade;
  /** Which piebald drawing to show */
  layout: number;
  onChange: (genotype: Genotype) => void;
  onShadeChange: (shade: Shade) => void;
};

export type ColorChartProps = {
  onExplore: (coat: Coat) => void;
};

export type GeneInfo = {
  locus: Locus;
  title: string;
  /** Expression mode in short */
  mode: string;
  gene: string;
  /** Mutations as listed on the lab report */
  variants: { symbol: string; mutation: string; mode: string }[];
  summary: string;
  alleles: { symbol: string; meaning: string }[];
  inBreed: string;
  examples: { label: string; coat: Coat }[];
};

/** The I locus is explained in the guide, but it is not part of the calculator. */
export type GuideGene = Omit<GeneInfo, "locus" | "mode" | "gene"> & { locus: Locus | "I"; gene?: string };

export type WhiteCause = {
  name: string;
  litter: string;
  test: string;
};

export type QuizQuestion = {
  coat: Coat;
  answer: string;
  options: string[];
};
