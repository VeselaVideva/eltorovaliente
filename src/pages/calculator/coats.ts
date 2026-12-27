import { ALLELES, coatName, COLORS, LOCI, look, lookOfColor, pairs } from "./genetics";
import type { Genotype, Locus, Look, Pair, Parent, Pattern, Pigment, Shade } from "./genetics";
import type { Coat, GeneInfo, GuideGene, WhiteCause } from "./types";

export const PIGMENTS: { pigment: Pigment; label: string; genes: string; nose: string; note: string }[] = [
  { pigment: "black", label: "Black", genes: "B/– D/–", nose: "black", note: "Full-strength black pigment, with the black nose that the breed standard asks for." },
  { pigment: "blue", label: "Blue", genes: "B/– d/d", nose: "blue-gray", note: "Two copies of d dilute black pigment to gray. The nose is always blue-gray too, although it can be so dark that it looks black." },
  { pigment: "liver", label: "Liver", genes: "b/b D/–", nose: "brown (“red nose”)", note: "Two copies of b turn black pigment brown. The eyes are usually light and yellowish. The breed standard discourages liver." },
  { pigment: "lilac", label: "Lilac", genes: "b/b d/d", nose: "light brown", note: "Brown and diluted at the same time. Falls under the discouraged liver colors." },
];

export const PATTERNS: { pattern: Exclude<Pattern, "tanBrindle">; label: string; genes: string; note: string; hint?: string }[] = [
  { pattern: "solid", label: "Solid", genes: "Kᴮ/–", note: "Dominant black covers the whole coat with dark pigment and hides the pattern underneath. A “seal” dog lets a little of that pattern shine through, so it looks brownish in the sun." },
  { pattern: "sable", label: "Fawn and red", genes: "kʸ/kʸ Aʸ/–", note: "From light tan to deep red. Dark hair tips are called “smut”. With dark hairs along the back and tail, the dog is a “buckskin”; with a much heavier dark overlay, breeders call it “sable”. Geneticists use “sable” for all of these coats.", hint: "Look at the nose, eye rims, lips, paw pads and mask: only they show the dark pigment. The coat is red pigment, so black and liver dogs have the same coat, and dilution makes it only a little lighter." },
  { pattern: "brindle", label: "Brindle", genes: "kᵇʳ/– Aʸ/–", note: "Dark stripes over a fawn or red coat. The name follows the color that stands out: a black brindle is mostly dark with thin red stripes, and a red or fawn brindle is mostly red or fawn with thin dark stripes." },
  { pattern: "tan", label: "Tan points", genes: "kʸ/kʸ aᵗ/aᵗ", note: "A dark dog with tan eyebrows, muzzle, chest and legs. With white as well, it is a tricolor; with striped tan points, a “trindle”. The breed standard discourages black and tan." },
];

export const SHADES: { value: Shade; label: string }[] = [
  { value: "red", label: "Red" },
  { value: "fawn", label: "Fawn" },
];
const BRINDLE_SHADES: typeof SHADES = [{ value: "medium", label: "Medium" }, { value: "dark", label: "Mostly dark" }, ...SHADES];
/** Shades that can be told apart in a pattern: medium and mostly dark coats exist only in brindles. */
export const shadesOf = (pattern: Pattern) => (pattern === "brindle" ? BRINDLE_SHADES : SHADES);

/** The shade that a coat's usual name stands for: "Blue fawn" is fawn and "Blue brindle" is mostly blue. */
export function usualShade({ pigment, pattern }: Pick<Coat, "pigment" | "pattern">): Shade {
  if (pigment === "black") return "medium";
  return pattern === "sable" ? "fawn" : pattern === "brindle" ? "dark" : "medium";
}

/** Fawn and red dogs and brindles are named by their shade; it is not visible or not named in other coats. */
export const hasShade = (pattern: Pattern) => pattern === "sable" || pattern === "brindle";

/** Like coatName, but with the shade: "Red", "Blue fawn", "Brindle", "Black brindle", "Red brindle, blue stripes". */
export function shadeName(pigment: Pigment, pattern: Pattern, shade: Shade): string {
  if (!hasShade(pattern)) return coatName(pigment, pattern);
  const brindle = pattern === "brindle";
  if (brindle && shade === "dark") return `${pigment[0].toUpperCase()}${pigment.slice(1)} brindle`;
  if (shade !== "fawn") {
    const name = !brindle ? "Red" : shade === "red" ? "Red brindle" : "Brindle";
    return pigment === "black" ? name : `${name}, ${pigment} ${brindle ? "stripes" : "nose"}`;
  }
  const name = pigment === "black" ? "Fawn" : coatName(pigment, "sable");
  return brindle ? `${name} brindle` : name;
}

/** Every other shade of a pattern is described by how it differs from the first one. */
const SHADE_HINTS: Partial<Record<Pattern, Partial<Record<Shade, string>>>> = {
  sable: { fawn: "but a paler shade of the red pigment." },
  brindle: {
    dark: "but mostly dark, with thin red stripes.",
    red: "but mostly red, with thin dark stripes.",
    fawn: "but mostly fawn, with thin dark stripes.",
  },
};

/** Rows of the color chart. Shades of the same pattern have the same genes, but each gets its own row. */
export const CHART_ROWS = PATTERNS.flatMap((row): (Omit<(typeof PATTERNS)[number], "hint"> & { shade?: Shade; hint?: string })[] =>
  hasShade(row.pattern)
    ? shadesOf(row.pattern).map(({ value }, i, [first]) => ({
      ...row, shade: value, label: shadeName("black", row.pattern, value),
      hint: i === 0 ? row.hint : `Same genes as ${shadeName("black", row.pattern, first.value).toLowerCase()}, ${SHADE_HINTS[row.pattern]?.[value]}`,
    }))
    : [row]);

const PATTERN_ORDER: Pattern[] = ["solid", "sable", "brindle", "tan", "tanBrindle"];
const orderOf = (color: string) => PATTERN_ORDER.indexOf(lookOfColor(color)?.pattern ?? "solid");

/** Visible colors a parent can have, in the order of the color chart and with every shade listed separately. */
export const PARENT_COLORS: { label: string; color: string; shade?: Shade }[] = [...COLORS].sort((a, b) => orderOf(a) - orderOf(b)).flatMap(color => {
  const known = lookOfColor(color);
  return known && hasShade(known.pattern)
    ? shadesOf(known.pattern).map(({ value }) => ({ label: shadeName(known.pigment, known.pattern, value), color, shade: value }))
    : [{ label: color, color }];
});

const DISCOURAGED_NOTE = "Not encouraged by the AKC breed standard.";

export function standardNote({ pigment, pattern }: Coat): string | null {
  const tanPoints = pattern === "tan" || pattern === "tanBrindle";
  return pigment === "liver" || pigment === "lilac" || tanPoints ? DISCOURAGED_NOTE : null;
}

export const pairLabel = (l: Locus, [a, b]: Pair) => `${ALLELES[l][a]}/${ALLELES[l][b]}`;

/** One set of genes that produces the given coat. */
export function genotypeOfCoat({ pigment, pattern, mask, white }: Coat): Genotype {
  const tanPoints = pattern === "tan" || pattern === "tanBrindle";
  const brindle = pattern === "brindle" || pattern === "tanBrindle";
  const brown = pigment === "liver" || pigment === "lilac";
  const dilute = pigment === "blue" || pigment === "lilac";
  return {
    K: pattern === "solid" ? [0, 2] : brindle ? [1, 2] : [2, 2],
    E: mask ? [0, 1] : [1, 1],
    A: tanPoints ? [1, 1] : [0, 0],
    B: brown ? [1, 1] : [0, 0],
    D: dilute ? [1, 1] : [0, 0],
    S: white === "piebald" ? [1, 1] : white === "some" ? [0, 1] : [0, 0],
  };
}

export function randomGenotype(): Genotype {
  const pick = (l: Locus) => { const all = pairs(l); return all[Math.floor(Math.random() * all.length)]; };
  return Object.fromEntries(LOCI.map(l => [l, pick(l)])) as Genotype;
}

export const describeLook = ({ base, mask }: Pick<Look, "base" | "mask">) => `${base}${mask ? " with mask" : ""}`;

/** Explains step by step, in the order the genes act, why a dog looks the way it does. */
export function explain(g: Genotype): string[] {
  const x = look(g);
  const steps: string[] = [];
  if (g.E[0] === 2) {
    steps.push("E: with e/e the coat cannot hold any dark pigment, so the dog is red or fawn whatever its K and A genes say.");
  } else if (g.K.includes(0)) {
    steps.push("K: one copy of Kᴮ (dominant black) is enough for a solid dark coat. The A pattern is still there, but hidden.");
  } else {
    if (g.K.includes(1)) steps.push("K: kᵇʳ adds dark stripes to every red or fawn area.");
    else steps.push("K: kʸ/kʸ lets the A gene show its pattern.");
    if (g.A[0] === 0) steps.push("A: one copy of Aʸ is enough for a fawn or red (sable) coat.");
    else if (g.A[0] === 1) steps.push("A: without Aʸ, the aᵗ gene gives a dark coat with tan points.");
    else steps.push("A: a/a (recessive black) gives a solid dark coat, so no stripes can be seen.");
    if (x.mask && x.white !== "little") steps.push("E: one copy of Eᵐ gives a dark mask, but white hides it. The mask shows only where the face is colored, for example around an eye or on the lip.");
    else if (x.mask) steps.push("E: one copy of Eᵐ gives a dark mask on the face.");
    else if (g.E[0] === 0) steps.push("E: Eᵐ is present, but a dark mask cannot be seen on a dark face.");
  }
  if (x.pigment === "black") steps.push("B and D: at least one B and one D keep dark pigment black, on the nose too.");
  if (x.pigment === "blue") steps.push("D: d/d dilutes black pigment to blue-gray, on the nose too.");
  if (x.pigment === "liver") steps.push("B: b/b turns black pigment brown, on the nose too.");
  if (x.pigment === "lilac") steps.push("B and D: b/b makes dark pigment brown and d/d dilutes it, which gives lilac.");
  if (x.white === "some") steps.push("S: one copy of sᵖ is drawn here with white markings, but many such dogs have only a little white.");
  if (x.white === "piebald") steps.push("S: sᵖ/sᵖ gives a piebald dog: white with colored patches. The amount of white varies a lot, and some of these dogs are more than 80% white.");
  return steps;
}

/** Genes a dog can pass on although they cannot be seen in its own coat. */
export function hiddenGenes(g: Genotype): string[] {
  const hidden: string[] = [];
  const recessiveRed = g.E[0] === 2, solid = g.K.includes(0);
  if (g.B[0] === 0 && g.B[1] === 1) hidden.push("b (liver)");
  if (g.D[0] === 0 && g.D[1] === 1) hidden.push("d (blue dilution)");
  if (g.E[0] !== 2 && g.E[1] === 2) hidden.push("e (recessive red)");
  if (recessiveRed && solid) hidden.push("Kᴮ (dominant black)");
  if (g.E[0] === 0 && !look(g).mask) hidden.push("Eᵐ (mask)");
  if (g.K[0] !== 2 && g.K[1] === 2) hidden.push("kʸ (lets the A pattern show)");
  if ((recessiveRed || solid) && g.A[0] === 0) hidden.push("Aʸ (fawn or red)");
  if ((recessiveRed || solid || g.A[0] === 2) && g.K.includes(1)) hidden.push("kᵇʳ (brindle)");
  if (g.A.includes(1) && (recessiveRed || solid || g.A[0] === 0)) hidden.push("aᵗ (tan points)");
  if (g.A.includes(2) && (recessiveRed || solid || g.A[0] !== 2)) hidden.push("a (recessive black)");
  return hidden;
}

/** DNA results of El Toro Valiente, from his lab report. The S locus was not tested. */
export const EL_TORO: Parent = {
  color: "Red or fawn", shade: "red", mask: "yes", white: "some",
  dna: { K: "kʸ/kʸ", E: "Eᵐ/E", A: "Aʸ/Aʸ", B: "B/B", D: "D/d" },
};
/** The same results for the gene explorer. S is a guess that matches his white markings. */
export const EL_TORO_GENOTYPE: Genotype = { K: [2, 2], E: [0, 1], A: [0, 0], B: [0, 0], D: [0, 1], S: [0, 1] };

const coat = (pigment: Pigment, pattern: Pattern, extra: Partial<Coat> = {}): Coat =>
  ({ pigment, pattern, mask: false, white: "little", ...extra });

export const GENES: GeneInfo[] = [
  {
    locus: "E", title: "E: mask and recessive red",
    mode: "Eᵐ autosomal dominant, e autosomal recessive",
    gene: "MC1R",
    variants: [
      { symbol: "Eᵐ", mutation: "c.790A>G", mode: "Autosomal dominant" },
      { symbol: "e", mutation: "c.916C>T", mode: "Autosomal recessive" },
      { symbol: "e²", mutation: "g.63695679C>G", mode: "Autosomal recessive" },
      { symbol: "e³", mutation: "c.816_817delCT", mode: "Autosomal recessive" },
    ],
    summary: "Decides whether dark pigment is allowed in the coat at all. It has the last word over K and A.",
    alleles: [
      { symbol: "Eᵐ", meaning: "dark mask on the face" },
      { symbol: "E", meaning: "normal, no mask" },
      { symbol: "e", meaning: "recessive red; needs two copies" },
    ],
    inBreed: "Most AmStaffs carry the mask, but white on the head often covers it. El Toro Valiente is Eᵐ/E: his mask shows only around the left eye and on the left lip, where his face is red. Recessive red (e/e) is very rare, because a dog needs two copies of e. A 2019 study of 292 AmStaffs found that 4% of their E genes were e, but did not say whether any dog was e/e. In show dogs e seems to be even rarer, so the calculator uses 1%, which is an estimate. Almost all red AmStaffs are red because of Aʸ. The mask can also darken the ears, and sometimes the chest or back. It cannot be seen on black, blue or liver dogs, although it may appear for a while when they turn gray with age. A dog with a hidden mask can still pass it on. Some labs test e and Eᵐ separately and write Eˣ for “no mask allele”; E/E in one test and Eᵐ/Eˣ in the other together mean Eᵐ/E.",
    examples: [
      { label: "Fawn, no mask", coat: coat("black", "sable", { tone: "fawn" }) },
      { label: "Fawn, black mask", coat: coat("black", "sable", { tone: "fawn", mask: true }) },
      { label: "Mask partly hidden by white", coat: coat("black", "sable", { mask: true, white: "some" }) },
    ],
  },
  {
    locus: "K", title: "K: solid, brindle or pattern",
    mode: "Kᴮ autosomal dominant",
    gene: "CBD103",
    variants: [
      { symbol: "Kᴮ", mutation: "c.231_233del", mode: "Autosomal dominant" },
    ],
    summary: "Decides whether the pattern of the A gene can be seen, and whether it is striped.",
    alleles: [
      { symbol: "Kᴮ", meaning: "dominant black: solid dark coat" },
      { symbol: "kᵇʳ", meaning: "brindle stripes" },
      { symbol: "kʸ", meaning: "lets the A pattern show" },
    ],
    inBreed: "Sometimes Kᴮ is not fully dominant. Such “seal” dogs look brownish, and may show faint “ghost” stripes if they also carry kᵇʳ. DNA tests do not identify kᵇʳ. Some labs say brindle dogs also test as Kᴮ, while Eurovetgene writes n for “kᵇʳ or kʸ”. The calculator accepts both ways of writing the result.",
    examples: [
      { label: "Kᴮ: solid", coat: coat("black", "solid") },
      { label: "kᵇʳ: brindle", coat: coat("black", "brindle") },
      { label: "kʸ/kʸ: pattern shows", coat: coat("black", "sable") },
    ],
  },
  {
    locus: "A", title: "A: where dark and red go",
    mode: "Aʸ autosomal dominant, a autosomal recessive",
    gene: "ASIP",
    variants: [
      { symbol: "Aʸ", mutation: "c.244G>T/248G>A", mode: "Autosomal dominant" },
      { symbol: "a", mutation: "c.286C>T", mode: "Autosomal recessive" },
    ],
    summary: "Places red and dark pigment on the body. It only shows in dogs without Kᴮ and without e/e.",
    alleles: [
      { symbol: "Aʸ", meaning: "fawn or red (sable)" },
      { symbol: "aᵗ", meaning: "tan points; needs two copies to show" },
      { symbol: "a", meaning: "recessive black; needs two copies to show" },
    ],
    inBreed: "Aʸ is the most common version, and most AmStaffs are Aʸ/Aʸ. Dogs with one aᵗ gene can have more dark hair tips. According to Eurovetgene, recessive black (a) occurs only in herding breeds, so do not expect it in an AmStaff. Labs also test aʷ (wolf gray), which ranks between Aʸ and aᵗ; this calculator does not include it. If a report also shows aʷ/aʷ on the line for a, it only means that the a variant was not found.",
    examples: [
      { label: "Aʸ: sable", coat: coat("black", "sable") },
      { label: "aᵗ/aᵗ: tan points", coat: coat("black", "tan") },
      { label: "aᵗ/aᵗ + kᵇʳ: brindled tan", coat: coat("black", "tanBrindle") },
    ],
  },
  {
    locus: "B", title: "B: black or liver",
    mode: "b autosomal recessive",
    gene: "TYRP1",
    variants: [
      { symbol: "bᵃ", mutation: "c.555T>G", mode: "Autosomal recessive" },
      { symbol: "bᶜ", mutation: "c.121T>A", mode: "Autosomal recessive" },
      { symbol: "bᵈ", mutation: "c.1033_1035del", mode: "Autosomal recessive" },
      { symbol: "bᵉ", mutation: "c.1025T>G", mode: "Autosomal recessive" },
      { symbol: "bˢ", mutation: "c.991C>T", mode: "Autosomal recessive" },
    ],
    summary: "Decides if dark pigment is black or brown, in the coat, on the nose and on the eye rims.",
    alleles: [
      { symbol: "B", meaning: "black" },
      { symbol: "b", meaning: "brown (liver); needs two copies" },
    ],
    inBreed: "Most AmStaffs are B/B. Liver (“red nose”) dogs exist, but the breed standard asks for a black nose and discourages liver. Two different b variants also give a liver dog if they come from different parents; if both came from the same parent, the dog is only a carrier. B colors the nose and paw pads even in e/e dogs.",
    examples: [
      { label: "B/–: black", coat: coat("black", "solid", { white: "some" }) },
      { label: "b/b: liver", coat: coat("liver", "solid", { white: "some" }) },
    ],
  },
  {
    locus: "D", title: "D: full color or diluted",
    mode: "d autosomal recessive",
    gene: "MLPH",
    variants: [
      { symbol: "d", mutation: "c.-22G>A", mode: "Autosomal recessive" },
      { symbol: "d²", mutation: "c.705G>C", mode: "Autosomal recessive" },
      { symbol: "d³", mutation: "c.667_668insC", mode: "Autosomal recessive" },
    ],
    summary: "Dilutes dark pigment. Red and fawn areas often stay the same, or become a little lighter.",
    alleles: [
      { symbol: "D", meaning: "full color" },
      { symbol: "d", meaning: "diluted; needs two copies" },
    ],
    inBreed: "Black becomes blue, and liver becomes lilac. Diluted dogs often have lighter eyes, especially as puppies, and the nose, paw pads and eyelids are diluted too. The d variant is found in many breeds. Eurovetgene lists d² and d³ only in other breeds, such as the French Bulldog (d²) and the Chihuahua (d³). Any two of them together dilute the coat.",
    examples: [
      { label: "D/–: black", coat: coat("black", "brindle") },
      { label: "d/d: blue", coat: coat("blue", "brindle") },
      { label: "b/b d/d: lilac", coat: coat("lilac", "brindle") },
    ],
  },
  {
    locus: "S", title: "S: white spotting",
    mode: "sᵖ autosomal codominant",
    gene: "MITF",
    variants: [
      { symbol: "sᵖ", mutation: "SINE insertion", mode: "Autosomal codominant" },
    ],
    summary: "The piebald gene removes pigment from parts of the coat. The dog underneath still has all its other color genes.",
    alleles: [
      { symbol: "S", meaning: "no piebald" },
      { symbol: "sᵖ", meaning: "piebald; two copies give a piebald dog, white with colored patches; some are almost completely white" },
    ],
    inBreed: "Most white in AmStaffs is thought to come from another trait called “whitehead”, which spreads from the face backwards. The piebald test does not detect it, nor even, symmetrical “Irish” white, so white is hard to predict. Most dogs with one copy of sᵖ have little or no white, for example only on the toes. Some labs write N/S instead of S/sᵖ. Breed literature often lists four versions: S (solid), sⁱ (Irish spotting), sᵖ (piebald) and sʷ (extreme white). A 2014 study found that they are probably combinations of several changes in the same MITF gene. The test finds a change that sᵖ and sʷ share, so it cannot tell them apart.",
    examples: [
      { label: "Little white", coat: coat("black", "brindle") },
      { label: "White markings", coat: coat("black", "brindle", { white: "some" }) },
      { label: "sᵖ/sᵖ: piebald", coat: coat("black", "brindle", { white: "piebald" }) },
    ],
  },
];

/** Shown in the guide only: the calculator treats every shade of red as one color. */
export const INTENSITY: GuideGene = {
  locus: "I", title: "I: how strong the red is",
  variants: [],
  summary: "Controls how intense the red pigment is. Two copies of the recessive i can fade red to cream or white. Black pigment stays as it is.",
  alleles: [
    { symbol: "I", meaning: "normal red" },
    { symbol: "i", meaning: "cream to white instead of red; needs two copies" },
  ],
  inBreed: "Eurovetgene offers this test for AmStaffs, but does not say how common i is in the breed. A dog that is both e/e and i/i can look completely white. It is not an albino, because its nose, eyelids and lips keep their color. Other genes also affect the shade, so the calculator does not predict it.",
  examples: [
    { label: "Red", coat: coat("black", "sable", { mask: true }) },
    { label: "i/i: cream", coat: coat("black", "sable", { tone: "cream", mask: true }) },
    { label: "i/i: cream with black stripes", coat: coat("black", "brindle", { tone: "cream" }) },
  ],
};

/** Three causes that can look almost the same, and what two marked parents can give. */
export const WHITE_CAUSES: WhiteCause[] = [
  { name: "Whitehead", litter: "Often white puppies, but the amount is hard to predict. Some can have a completely white head.", test: "No DNA test: the gene is not known yet. Probably the usual cause in AmStaffs." },
  { name: "One piebald copy (S/sᵖ)", litter: "On average 25% with little or no white, 50% like the parents and 25% piebald or mostly white.", test: "The S locus test shows it. Not every dog with one copy has these markings." },
  { name: "True Irish spotting", litter: "All puppies have the same even markings, with little white on the face.", test: "No DNA test. Typical of breeds such as the Collie and Basenji. R. Nuberg’s guide also lists it for AmStaffs, but without DNA results." },
];

export const FACTS: { title: string; text: string }[] = [
  { title: "White heads", text: "Dogs with a lot of white on the head are more likely to have pink eye rims, blue eyes or pink spots on the nose." },
  { title: "Piebald is not the same as white", text: "A piebald AmStaff has colored patches on a white body, in different places on every dog. The head can be colored, half white or completely white. The breed standard allows it; only dogs that are more than 80% white are not encouraged." },
  { title: "White toes and chest", text: "A little white here does not always come from a white gene. Pigment cells travel from the back of the embryo to the rest of the body, and sometimes they do not reach the toes or the chest in time." },
  { title: "Relatives give clues", text: "A dog with a blue parent or a blue puppy always carries d. A black dog with a red parent or a red puppy almost always carries kʸ, so it is not Kᴮ/Kᴮ. The rare exception is a red relative that is e/e. Use such clues to choose which DNA tests to do." },
  { title: "Merle is not an AmStaff color", text: "Purebred AmStaffs do not carry merle. Where it appears, it was brought in by crossing with another breed." },
  { title: "No ticking either", text: "Ticking means small colored flecks in the white areas. According to R. Nuberg’s guide, AmStaffs do not have the ticking gene. Similar flecks are rare exceptions." },
  { title: "The nose tells the truth", text: "The nose shows the dog’s real dark pigment, even in a red or white dog: black, blue-gray, brown (liver) or light brown (lilac). A dark blue nose can look black, so check it in good light. That is how you can tell a red dog from a liver fawn." },
  { title: "Red or fawn?", text: "Many small genes together set how deep the red is, from pale tan to dark red. The I gene is one of them. No single test predicts the exact shade, so the calculator cannot say which puppies will be red and which fawn. The color chart shows both." },
  { title: "Two dogs that look alike can differ", text: "Recessive genes such as d, b, aᵗ and e can stay hidden for generations. When both parents carry one copy of the same gene, each puppy has a 25% chance of receiving two copies." },
];
