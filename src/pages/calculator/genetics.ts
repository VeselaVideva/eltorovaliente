export const LOCI = ["K", "E", "A", "B", "D", "S"] as const;
export type Locus = (typeof LOCI)[number];

/** Alleles listed from most to least dominant. */
export const ALLELES: Record<Locus, string[]> = {
  K: ["KB", "kbr", "ky"], E: ["Em", "E", "e"], A: ["Ay", "at", "a"],
  B: ["B", "b"], D: ["D", "d"], S: ["N", "S"],
};

/** ASSUMED allele frequencies, used only for genes without a DNA result.
 *  These are not measured AmStaff data. Replace them when you have better numbers. */
const FREQ: Record<Locus, number[]> = {
  K: [0.25, 0.25, 0.5], E: [0.4, 0.5, 0.1], A: [0.9, 0.08, 0.02],
  B: [0.95, 0.05], D: [0.75, 0.25], S: [0.5, 0.5],
};

type Pair = [number, number];
type Genotype = Record<Locus, Pair>;
export type White = "little" | "some" | "mostly";

export type Parent = {
  color: string;                 // "" = not known
  mask: "" | "yes" | "no";
  white: "" | White;
  dna: Partial<Record<Locus, string>>; // missing = not tested
};
export const emptyParent = (): Parent => ({ color: "", mask: "", white: "", dna: {} });

const pairs = (l: Locus): Pair[] =>
  ALLELES[l].flatMap((_, i) => ALLELES[l].slice(i).map((_, j): Pair => [i, i + j]));

/** DNA result options. The K test reports only K (dominant black variant) or N,
 *  and brindle dogs also test as carrying K, so it cannot separate KB from kbr. */
function dnaLabel(l: Locus, [a, b]: Pair): string {
  if (l === "K") return [a, b].map(i => (i === 2 ? "N" : "K")).join("/");
  return `${ALLELES[l][a]}/${ALLELES[l][b]}`;
}
export const dnaOptions = (l: Locus) => [...new Set(pairs(l).map(p => dnaLabel(l, p)))];

export type Look = { base: string; mask: boolean; maskable: boolean; white: White };

export function look(g: Genotype): Look {
  const has = (l: Locus, i: number) => g[l].includes(i);
  const liver = g.B[0] === 1, dilute = g.D[0] === 1;
  const dark = liver ? (dilute ? "Lilac" : "Liver") : dilute ? "Blue" : "Black";
  const red = (dilute ? "Blue fawn" : "Red or fawn") + (liver ? " (liver nose)" : "");
  const white: White = (["little", "some", "mostly"] as const)[g.S[0] + g.S[1]];
  const out = (base: string, maskable = false): Look =>
    ({ base, maskable, mask: maskable && has("E", 0), white });

  if (g.E[0] === 2) return out(red);              // e/e hides K and A
  if (has("K", 0)) return out(dark);              // dominant black
  const agouti = g.A[0];                          // most dominant A allele
  if (agouti === 2) return out(dark);             // recessive black
  const brindle = has("K", 1);
  if (agouti === 1) return out(`${dark} and tan${brindle ? " (brindled tan)" : ""}`, true);
  if (brindle) return out(dark === "Black" ? "Brindle" : `${dark} brindle`, true);
  return out(red, true);
}

function allGenotypes(): Genotype[] {
  return LOCI.reduce<Genotype[]>(
    (acc, l) => acc.flatMap(g => pairs(l).map(p => ({ ...g, [l]: p }))),
    [{} as Genotype]);
}
const ALL = allGenotypes();
export const COLORS = [...new Set(ALL.map(g => look(g).base))].sort();

function weight(g: Genotype, p: Parent): number {
  let w = 1;
  for (const l of LOCI) {
    const [a, b] = g[l];
    const tested = p.dna[l];
    if (tested && dnaLabel(l, g[l]) !== tested) return 0;
    // Also applies to tested genes, to split results that cover several genotypes (K).
    w *= FREQ[l][a] * FREQ[l][b] * (a === b ? 1 : 2);
  }
  const x = look(g);
  if (p.color && x.base !== p.color) return 0;
  if (p.mask && x.maskable && x.mask !== (p.mask === "yes")) return 0;
  // White is a soft clue: Irish spotting is not covered by the piebald test.
  if (p.white === "mostly" && x.white !== "mostly") w *= 0.05;
  if (p.white === "little" && x.white === "mostly") return 0;
  if (p.white === "some" && x.white === "mostly") w *= 0.05;
  if (p.white === "little" && x.white === "some") w *= 0.3;
  return w;
}

/** Probability of each set of genes a parent can pass to a puppy. */
function gametes(p: Parent): Map<string, number> | null {
  const out = new Map<string, number>();
  let total = 0;
  for (const g of ALL) {
    const w = weight(g, p);
    if (!w) continue;
    total += w;
    let hs: string[] = [""];
    for (const l of LOCI) hs = hs.flatMap(h => g[l].map(i => h + i));
    for (const h of hs) out.set(h, (out.get(h) ?? 0) + w / hs.length);
  }
  if (!total) return null;
  out.forEach((v, k) => out.set(k, v / total));
  return out;
}

export type Result = { base: string; mask: boolean; p: number };
export type Litter = { colors: Result[]; white: Record<White, number> };

export function cross(sire: Parent, dam: Parent): Litter | { error: string } {
  const s = gametes(sire), d = gametes(dam);
  if (!s || !d) {
    const who = !s ? "father" : "mother";
    return { error: `The ${who}'s color and DNA results contradict each other. Check them.` };
  }
  const colors = new Map<string, Result>();
  const white: Record<White, number> = { little: 0, some: 0, mostly: 0 };
  for (const [a, pa] of s) for (const [b, pb] of d) {
    const g = {} as Genotype;
    LOCI.forEach((l, i) => {
      const x = +a[i], y = +b[i];
      g[l] = x < y ? [x, y] : [y, x];
    });
    const x = look(g), p = pa * pb, key = x.base + x.mask;
    const r = colors.get(key) ?? { base: x.base, mask: x.mask, p: 0 };
    r.p += p;
    colors.set(key, r);
    white[x.white] += p;
  }
  return { colors: [...colors.values()].sort((a, b) => b.p - a.p), white };
}
