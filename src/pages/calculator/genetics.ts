export const LOCI = ["K", "E", "A", "B", "D", "S"] as const;
export type Locus = (typeof LOCI)[number];

/** Alleles listed from most to least dominant. */
export const ALLELES: Record<Locus, string[]> = {
  K: ["Kᴮ", "kᵇʳ", "kʸ"], E: ["Eᵐ", "E", "e"], A: ["Aʸ", "aᵗ", "a"],
  B: ["B", "b"], D: ["D", "d"], S: ["S", "sᵖ"],
};

/** Allele frequencies for show and pedigree dogs, used only for genes without an exact DNA result.
 *  MEASURED in up to 297 AmStaffs: S and kʸ. Dreger et al. 2019, PLOS ONE, table S2 ("AMST"),
 *  https://doi.org/10.1371/journal.pone.0223995
 *  ESTIMATED from 15 years of experience with show dogs:
 *  - Kᴮ and kᵇʳ: measured together in the study (0.42); split so that brindle is much more common than black
 *  - e: two red parents with black or brindle puppies were never seen (0.04 in the study);
 *    Eᵐ and E keep the proportion measured in the study
 *  - aᵗ: tan points are rarely seen (0.19 in the study)
 *  - b: brown noses are almost never seen (0.33 in the study, whose dogs were not only show dogs)
 *  - d: 5 to 10% of show dogs are blue, which means 0.22 to 0.32 (not in the study's color tables)
 *  a was not found in the study, but is kept just above zero because it cannot be ruled out. */
const FREQ: Record<Locus, number[]> = {
  K: [0.07, 0.35, 0.58], E: [0.68, 0.31, 0.01], A: [0.899, 0.1, 0.001],
  B: [0.97, 0.03], D: [0.75, 0.25], S: [0.72, 0.28],
};

export type Pair = [number, number];
export type Genotype = Record<Locus, Pair>;
/** "piebald" = sᵖ/sᵖ: colored patches on white, from a lot of color to almost none. */
export type White = "little" | "some" | "piebald";
export type Pigment = "black" | "blue" | "liver" | "lilac";
export type Pattern = "solid" | "sable" | "brindle" | "tan" | "tanBrindle";

/** Shade of the red pigment. In brindles it also says how much dark there is: red and fawn brindles have thin
 *  stripes, "medium" shows red and dark about equally and "dark" is mostly dark with thin red stripes.
 *  It has no single gene, so it never changes the odds. */
export type Shade = "red" | "fawn" | "medium" | "dark";

export type Parent = {
  color: string;                 // "" = not known
  shade?: Shade;                 // only for drawing and naming the dog
  mask: "" | "yes" | "no";
  white: "" | White;
  dna: Partial<Record<Locus, string>>; // missing = not tested
};
export const emptyParent = (): Parent => ({ color: "", mask: "", white: "", dna: {} });

export const pairs = (l: Locus): Pair[] =>
  ALLELES[l].flatMap((_, i) => ALLELES[l].slice(i).map((_, j): Pair => [i, i + j]));

/** DNA result options, written as on the lab report. Brindle dogs also test as
 *  Kᴮ, so for K the result cannot separate Kᴮ from kᵇʳ. */
function dnaLabel(l: Locus, [a, b]: Pair): string {
  if (l === "K") return [a, b].map(i => ALLELES.K[i === 2 ? 2 : 0]).join("/");
  return `${ALLELES[l][a]}/${ALLELES[l][b]}`;
}

/** More ways to enter a result, with the genotypes they can mean. Some labs do not separate every allele, and
 *  kᵇʳ is not identified by the K test, but breeders often know it from the dog's relatives.
 *  n = no Kᴮ found (kᵇʳ or kʸ). Eˣ = no mask allele (E or e). */
const PARTIAL_RESULTS: Partial<Record<Locus, Record<string, Pair[]>>> = {
  K: {
    "Kᴮ/kᵇʳ": [[0, 1]], "kᵇʳ/kᵇʳ": [[1, 1]], "kᵇʳ/kʸ": [[1, 2]],
    "Kᴮ/n": [[0, 1], [0, 2], [1, 2]], "n/n": [[1, 1], [1, 2], [2, 2]],
  },
  E: { "Eᵐ/Eˣ": [[0, 1], [0, 2]], "Eˣ/Eˣ": [[1, 1], [1, 2], [2, 2]] },
};

export const dnaOptions = (l: Locus) =>
  [...new Set([...pairs(l).map(p => dnaLabel(l, p)), ...Object.keys(PARTIAL_RESULTS[l] ?? {})])];

function fitsResult(l: Locus, pair: Pair, result: string): boolean {
  const partial = PARTIAL_RESULTS[l]?.[result];
  return partial ? partial.some(([a, b]) => a === pair[0] && b === pair[1]) : dnaLabel(l, pair) === result;
}

export type Look = {
  base: string;
  pigment: Pigment;
  pattern: Pattern;
  mask: boolean;
  maskable: boolean;
  white: White;
};

const PIGMENT_NAMES: Record<Pigment, { dark: string; fawn: string }> = {
  black: { dark: "Black", fawn: "Red or fawn" },
  blue: { dark: "Blue", fawn: "Blue fawn" },
  liver: { dark: "Liver", fawn: "Liver fawn" },
  lilac: { dark: "Lilac", fawn: "Lilac fawn" },
};

/** The name breeders use for a combination of pigment and pattern. */
export function coatName(pigment: Pigment, pattern: Pattern): string {
  const { dark, fawn } = PIGMENT_NAMES[pigment];
  switch (pattern) {
    case "solid": return dark;
    case "sable": return fawn;
    case "brindle": return pigment === "black" ? "Brindle" : `${dark} brindle`;
    case "tan": return `${dark} and tan`;
    case "tanBrindle": return `${dark} and tan (brindled tan)`;
  }
}

export function look(g: Genotype): Look {
  const has = (l: Locus, i: number) => g[l].includes(i);
  const liver = g.B[0] === 1, dilute = g.D[0] === 1;
  const pigment: Pigment = liver ? (dilute ? "lilac" : "liver") : dilute ? "blue" : "black";
  const white: White = (["little", "some", "piebald"] as const)[g.S[0] + g.S[1]];
  const out = (pattern: Pattern, maskable = false): Look =>
    ({ base: coatName(pigment, pattern), pigment, pattern, maskable, mask: maskable && has("E", 0), white });

  if (g.E[0] === 2) return out("sable");          // e/e hides K and A
  if (has("K", 0)) return out("solid");           // dominant black
  const agouti = g.A[0];                          // most dominant A allele
  if (agouti === 2) return out("solid");          // recessive black
  const brindle = has("K", 1);
  if (agouti === 1) return out(brindle ? "tanBrindle" : "tan", true);
  return out(brindle ? "brindle" : "sable", true);
}

function allGenotypes(): Genotype[] {
  return LOCI.reduce<Genotype[]>(
    (acc, l) => acc.flatMap(g => pairs(l).map(p => ({ ...g, [l]: p }))),
    [{} as Genotype]);
}
const ALL = allGenotypes();
const LOOKS = new Map(ALL.map(look).map(x => [x.base, x]));
export const COLORS = [...LOOKS.keys()].sort();
/** Pigment and pattern of a named color, for drawing it. */
export const lookOfColor = (color: string) => LOOKS.get(color);

function weight(g: Genotype, p: Parent): number {
  let w = 1;
  for (const l of LOCI) {
    const [a, b] = g[l];
    const tested = p.dna[l];
    if (tested && !fitsResult(l, g[l], tested)) return 0;
    // Also applies to tested genes, to split results that cover several genotypes (K).
    w *= FREQ[l][a] * FREQ[l][b] * (a === b ? 1 : 2);
  }
  const x = look(g);
  if (p.color && x.base !== p.color) return 0;
  if (p.mask === "yes" && g.E[0] === 2) return 0; // e/e cannot make a dark mask
  if (p.mask && x.maskable && x.mask !== (p.mask === "yes")) return 0;
  // The only certain link between visible white and S: two copies of sᵖ always give a lot of white.
  if (p.white === "little" && x.white === "piebald") return 0;
  return w;
}

type Candidate = { genotype: Genotype; weight: number };

/** Every set of genes that fits what is known about a parent, with how likely it is. */
const candidates = (p: Parent): Candidate[] =>
  ALL.map(genotype => ({ genotype, weight: weight(genotype, p) })).filter(c => c.weight > 0);

/** Probability of each set of genes a parent can pass to a puppy. */
function gametes(dogs: Candidate[]): Map<string, number> {
  const out = new Map<string, number>();
  const total = dogs.reduce((sum, d) => sum + d.weight, 0);
  for (const { genotype: g, weight: w } of dogs) {
    let hs: string[] = [""];
    for (const l of LOCI) hs = hs.flatMap(h => g[l].map(i => h + i));
    for (const h of hs) out.set(h, (out.get(h) ?? 0) + w / hs.length / total);
  }
  return out;
}

const PUPPY_LOOKS = new Map<string, Look>();
function puppyLook(a: string, b: string): Look {
  const key = a + b;
  let x = PUPPY_LOOKS.get(key);
  if (!x) {
    const g = {} as Genotype;
    LOCI.forEach((l, i) => { g[l] = a[i] < b[i] ? [+a[i], +b[i]] : [+b[i], +a[i]]; });
    x = look(g);
    PUPPY_LOOKS.set(key, x);
  }
  return x;
}

export type Result = Pick<Look, "base" | "pigment" | "pattern" | "mask"> & { p: number };
export type Litter = { colors: Result[]; white: Record<White, number> };

function litterOf(sire: Map<string, number>, dam: Map<string, number>): Litter {
  const colors = new Map<string, Result>();
  const white: Record<White, number> = { little: 0, some: 0, piebald: 0 };
  for (const [a, pa] of sire) for (const [b, pb] of dam) {
    const x = puppyLook(a, b), p = pa * pb, key = x.base + x.mask;
    const r = colors.get(key) ?? { base: x.base, pigment: x.pigment, pattern: x.pattern, mask: x.mask, p: 0 };
    r.p += p;
    colors.set(key, r);
    white[x.white] += p;
  }
  return { colors: [...colors.values()].sort((a, b) => b.p - a.p), white };
}

/** True when only one set of color genes fits the parent. S is left out, because it does not change the colors. */
const isCertain = (dogs: Candidate[]) =>
  dogs.every(d => LOCI.every(l => l === "S" || String(d.genotype[l]) === String(dogs[0].genotype[l])));

/** "estimated" = at least one color gene of a parent had to be filled in with how common it is. */
export function cross(sire: Parent, dam: Parent): Litter & { estimated: boolean } | { error: string } {
  const s = candidates(sire), d = candidates(dam);
  if (!s.length || !d.length) {
    const who = !s.length ? "father" : "mother";
    return { error: `The ${who}'s color and DNA results contradict each other. Check them.` };
  }
  return { ...litterOf(gametes(s), gametes(d)), estimated: !isCertain(s) || !isCertain(d) };
}

/** What the puppies' chances depend on, and the genes that can change it. */
const TRAITS: { name: string; loci: Locus[]; has: (r: Result) => boolean }[] = [
  { name: "black or other solid-colored puppies", loci: ["K"], has: r => r.pattern === "solid" },
  { name: "brindle puppies", loci: ["K", "A"], has: r => r.pattern === "brindle" },
  { name: "red or fawn puppies", loci: ["K", "A", "E"], has: r => r.pattern === "sable" },
  { name: "puppies with tan points", loci: ["K", "A"], has: r => r.pattern === "tan" || r.pattern === "tanBrindle" },
  { name: "puppies with a mask", loci: ["E"], has: r => r.mask },
  { name: "blue puppies", loci: ["D"], has: r => r.pigment === "blue" || r.pigment === "lilac" },
  { name: "liver puppies", loci: ["B"], has: r => r.pigment === "liver" || r.pigment === "lilac" },
];

export type TestAdvice = {
  parent: "father" | "mother";
  locus: Locus;
  trait: string;
  /** Chance of the trait for each result the test can give */
  outcomes: { result: string; p: number }[];
  /** How much the test is expected to change that chance */
  gain: number;
};

const MIN_RESULT = 0.02; // results less likely than this are not mentioned
const MIN_GAIN = 0.02;

/** White does not depend on the other genes, so leaving S out makes the many litters below quicker to compare. */
function withoutS(genes: Map<string, number>): Map<string, number> {
  const out = new Map<string, number>();
  genes.forEach((p, key) => {
    const short = `${key.slice(0, -1)}0`;
    out.set(short, (out.get(short) ?? 0) + p);
  });
  return out;
}

/** The DNA tests that would change what we know about this litter the most. */
export function usefulTests(sire: Parent, dam: Parent): TestAdvice[] {
  const dogs = { father: candidates(sire), mother: candidates(dam) };
  const known = { father: sire.dna, mother: dam.dna };
  if (!dogs.father.length || !dogs.mother.length) return [];
  const chance = (litter: Litter, has: (r: Result) => boolean) =>
    litter.colors.reduce((sum, r) => sum + (has(r) ? r.p : 0), 0);

  return (["father", "mother"] as const).flatMap(parent => {
    const own = dogs[parent];
    const mate = withoutS(gametes(dogs[parent === "father" ? "mother" : "father"]));
    const total = own.reduce((sum, d) => sum + d.weight, 0);
    // Repeating the K test does not help: a result such as Kᴮ/n is all that the lab can say
    return LOCI.filter(l => l !== "S" && !(l === "K" && known[parent].K)).flatMap((locus): TestAdvice[] => {
      const byResult = new Map<string, Candidate[]>();
      for (const d of own) {
        const result = dnaLabel(locus, d.genotype[locus]);
        const fitting = byResult.get(result);
        if (fitting) fitting.push(d);
        else byResult.set(result, [d]);
      }
      if (byResult.size < 2) return [];
      const results = [...byResult].map(([result, fitting]) => ({
        result,
        likely: fitting.reduce((sum, d) => sum + d.weight, 0) / total,
        litter: litterOf(withoutS(gametes(fitting)), mate),
      }));
      const [best] = TRAITS.filter(t => t.loci.includes(locus)).map(({ name, has }) => {
        const outcomes = results.map(r => ({ ...r, p: chance(r.litter, has) }));
        const now = outcomes.reduce((sum, o) => sum + o.likely * o.p, 0);
        return {
          parent, locus, trait: name,
          outcomes: outcomes.filter(o => o.likely >= MIN_RESULT).map(({ result, p }) => ({ result, p })),
          gain: outcomes.reduce((sum, o) => sum + o.likely * Math.abs(o.p - now), 0),
        };
      }).sort((a, b) => b.gain - a.gain);
      return best.gain >= MIN_GAIN && best.outcomes.length > 1 ? [best] : [];
    });
  }).sort((a, b) => b.gain - a.gain);
}
