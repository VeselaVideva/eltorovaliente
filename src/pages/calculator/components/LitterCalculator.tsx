import { useMemo, useState } from "react";

import {
  Accordion,
  Alert,
  Box,
  Button,
  Group,
  List,
  NativeSelect,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import { describeLook, EL_TORO, GENES, hasShade, PARENT_COLORS, shadeName, standardNote } from "../coats";
import { cross, dnaOptions, emptyParent, isExactResult, LOCI, lookOfColor } from "../genetics";
import { AmstaffIllustration } from "./AmstaffIllustration";
import { StandardWarning } from "./StandardWarning";
import type { Locus, Parent } from "../genetics";
import type { Coat, ParentFormProps } from "../types";

const NAMES: Record<Locus, string> = {
  K: "K, dominant black / brindle", E: "E, melanistic mask / recessive red", A: "A, agouti",
  B: "B, brown", D: "D, dilution", S: "S, piebald",
};

const MASK_OPTIONS = [
  { value: "", label: "Not known, or hidden by white" },
  { value: "yes", label: "Yes, fully or partly visible" },
  { value: "no", label: "No" },
];

const WHITE_OPTIONS = [
  { value: "", label: "Not known" },
  { value: "little", label: "Little or none" },
  { value: "some", label: "Irish-type markings, “Boston” (muzzle, collar, chest, belly, feet)" },
  { value: "piebald", label: "Piebald (colored patches on white) or mostly white" },
];

const COLOR_OPTIONS = [{ value: "", label: "Not known" }, ...PARENT_COLORS.map(({ label }) => ({ value: label, label }))];

const dnaSelectOptions = (l: Locus) =>
  [{ value: "", label: "Not tested" }, ...dnaOptions(l).map(o => ({ value: o, label: o }))];

const EXTRA_HINTS: Partial<Record<Locus, string>> = {
  K: "Brindle dogs can also test as Kᴮ. n = kᵇʳ or kʸ.",
  E: "Eˣ = no mask allele.",
  S: "N/S on some reports means S/sᵖ.",
};
const dnaHint = (l: Locus) => [GENES.find(g => g.locus === l)?.mode, EXTRA_HINTS[l]].filter(Boolean).join(". ");

const EXAMPLE_SIRE: Parent = { color: "Black", mask: "", white: "some", dna: { D: "D/d" } };
const EXAMPLE_DAM: Parent = { color: "Brindle", shade: "medium", mask: "yes", white: "little", dna: { D: "D/d" } };

const MIN_SHOWN = 0.01; // colors less likely than this are not listed

/** 0% and 100% are shown only when the result is certain. */
function pct(p: number): string {
  if (p === 0) return "0%";
  if (p < 0.01) return "under 1%";
  const certain = p > 1 - 1e-9;
  return certain ? "100%" : `${Math.min(99, Math.round(p * 100))}%`;
}

/** Name of the parent's color in the list, for example "Red" for a red "Red or fawn" dog. */
function parentColorLabel({ color, shade = "medium" }: Parent): string {
  const known = lookOfColor(color);
  return known ? shadeName(known.pigment, known.pattern, shade) : "";
}

function parentCoat({ color, shade, mask, white }: Parent): Coat | null {
  const known = lookOfColor(color);
  if (!known) return null;
  const { pigment, pattern } = known;
  return { pigment, pattern, mask: mask === "yes" && pattern !== "solid", white: white || "little", tone: shade };
}

function ParentForm({ title, value, onChange }: ParentFormProps) {
  const set = (patch: Partial<Parent>) => onChange({ ...value, ...patch });
  const coat = parentCoat(value);
  return (
    <Paper withBorder radius="md" p="md" role="group" aria-label={title}>
      <Stack spacing="sm">
        <Text fw={700}>{title}</Text>
        <Box maw={240} w="100%" mx="auto">
          <AmstaffIllustration
            coat={coat ?? { pigment: "black", pattern: "solid", mask: false, white: "little" }}
            faded={!coat}
            label={coat ? `${title}: ${parentColorLabel(value)}` : `${title}: color not chosen yet`}
          />
        </Box>
        <NativeSelect label="Visible color" data={COLOR_OPTIONS} value={parentColorLabel(value)}
          onChange={e => {
            const picked = PARENT_COLORS.find(c => c.label === e.currentTarget.value);
            set({ color: picked?.color ?? "", shade: picked?.shade });
          }} />
        <NativeSelect label="Face mask" data={MASK_OPTIONS} value={value.mask}
          onChange={e => set({ mask: e.currentTarget.value as Parent["mask"] })} />
        <NativeSelect label="White" data={WHITE_OPTIONS} value={value.white}
          onChange={e => set({ white: e.currentTarget.value as Parent["white"] })} />
        <Accordion variant="contained" defaultValue="dna">
          <Accordion.Item value="dna">
            <Accordion.Control>DNA test results</Accordion.Control>
            <Accordion.Panel>
              <Stack spacing="sm">
                {LOCI.map(l => (
                  <NativeSelect key={l} label={NAMES[l]} description={dnaHint(l)} data={dnaSelectOptions(l)} value={value.dna[l] ?? ""}
                    onChange={e => set({ dna: { ...value.dna, [l]: e.currentTarget.value || undefined } })} />
                ))}
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Stack>
    </Paper>
  );
}

export function LitterCalculator() {
  const [sire, setSire] = useState(emptyParent);
  const [dam, setDam] = useState(emptyParent);
  const ready = [sire, dam].every(p => p.color || Object.values(p.dna).some(Boolean));
  const litter = useMemo(() => (ready ? cross(sire, dam) : null), [sire, dam, ready]);
  const estimated = [sire, dam].some(p => LOCI.some(l => !isExactResult(l, p.dna[l])));

  const bothMarked = sire.white === "some" && dam.white === "some";
  const piebaldTested = [sire, dam].every(p => isExactResult("S", p.dna.S));

  // Two red parents can have black or brindle puppies only through a parent that is e/e, or when both carry recessive black (a)
  const redParents = [sire, dam].every(p => lookOfColor(p.color)?.pattern === "sable");
  const bothCarryBlack = [sire, dam].every(p => p.dna.A?.endsWith("/a"));
  const darkFromRed = redParents && !bothCarryBlack && !!litter && "colors" in litter
    && litter.colors.some(c => c.p >= MIN_SHOWN && (c.pattern === "solid" || c.pattern === "brindle"));

  const setBoth = (father: Parent, mother: Parent) => {
    setSire(father);
    setDam(mother);
  };

  return (
    <Stack spacing="xl">
      <Group position="apart">
        <Text>Describe both parents to see which colors their puppies can have.</Text>
        <Group spacing="xs">
          <Button variant="light" size="xs" onClick={() => setBoth(EXAMPLE_SIRE, EXAMPLE_DAM)}>Show an example</Button>
          <Button variant="light" size="xs" onClick={() => setSire(EL_TORO)}>El Toro Valiente as father</Button>
          <Button variant="default" size="xs" onClick={() => setBoth(emptyParent(), emptyParent())}>Clear</Button>
        </Group>
      </Group>
      <SimpleGrid cols={2} spacing="md" breakpoints={[{ maxWidth: "sm", cols: 1 }]} sx={{ alignItems: "start" }}>
        <ParentForm title="Father" value={sire} onChange={setSire} />
        <ParentForm title="Mother" value={dam} onChange={setDam} />
      </SimpleGrid>
      <Stack spacing="md" aria-live="polite">
        <Title order={2} fz="lg">Puppy colors</Title>
        {!litter && <Text>Choose a color or enter a DNA result for both parents.</Text>}
        {litter && "error" in litter && <Alert color="red">{litter.error}</Alert>}
        {litter && "colors" in litter && <>
          {estimated && (
            <Text size="sm" color="dimmed">
              These percentages are estimates. Genes that are not fully known are filled in with how common they are in AmStaffs, based on a 2019 study and, for recessive red, black, brindle, tan points, liver and blue, on experience with show dogs.
            </Text>
          )}
          <List listStyleType="none" spacing="xs" styles={{ item: { whiteSpace: "normal" }, itemWrapper: { display: "block" } }}>
            {litter.colors.filter(c => c.p >= MIN_SHOWN).map(c => {
              const coat: Coat = { pigment: c.pigment, pattern: c.pattern, mask: c.mask, white: "little" };
              const note = standardNote(coat);
              return (
                <List.Item key={describeLook(c)}>
                  <Group noWrap>
                    <Box w={96} sx={{ flexShrink: 0 }}>
                      <AmstaffIllustration coat={coat} label={describeLook(c)} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Group spacing={6} noWrap>
                        <Text>{describeLook(c)}</Text>
                        {note && <StandardWarning note={note} />}
                      </Group>
                      <Progress value={c.p * 100} size="sm" mt={4} aria-hidden />
                    </Box>
                    <Text fw={700} w="3rem" align="right">{pct(c.p)}</Text>
                  </Group>
                </List.Item>
              );
            })}
          </List>
          {litter.colors.some(c => c.p < MIN_SHOWN) && (
            <Text size="sm" color="dimmed">Colors with a chance under 1% are not shown.</Text>
          )}
          {litter.colors.some(c => c.p >= MIN_SHOWN && hasShade(c.pattern)) && (
            <Text size="sm" color="dimmed">
              These genes do not show how red a puppy will be, so each red, fawn or brindle puppy can be either red or fawn. They also do not show how dark a brindle will be.
            </Text>
          )}
          {darkFromRed && (
            <Alert title="Black or brindle puppies from two red or fawn parents?">
              This is possible only when one parent, not both, is recessive red (e/e), which is rare. Such a dog can hide a black or brindle gene. If both parents are e/e, all puppies are red or fawn. To rule out black and brindle, both parents need an E result without e/e, or both need the K result kʸ/kʸ.
            </Alert>
          )}
          {bothMarked && (
            <Alert color="orange" title="Both parents have Irish-type (“Boston”) markings">
              Most puppies will probably have white too. Some can have a completely white head, be piebald or be mostly white.
            </Alert>
          )}
          {piebaldTested ? (
            <Text>
              White, from the piebald gene only: little or none {pct(litter.white.little)}, some {pct(litter.white.some)}, piebald or mostly white {pct(litter.white.piebald)}.
            </Text>
          ) : (
            <Text size="sm" color="dimmed">
              White is not predicted here. In AmStaffs it usually comes from “whitehead”, which has no DNA test. Enter the S result of both parents to see the part that comes from the piebald gene.
            </Text>
          )}
        </>}
      </Stack>
    </Stack>
  );
}
