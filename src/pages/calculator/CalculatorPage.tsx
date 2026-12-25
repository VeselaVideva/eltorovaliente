import { useMemo, useState } from "react";

import {
  Accordion,
  Alert,
  Box,
  Container,
  Group,
  List,
  NativeSelect,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import { COLORS, cross, dnaOptions, emptyParent, LOCI } from "./genetics";
import type { Locus, Parent } from "./genetics";
import type { ParentFormProps } from "./types";

const NAMES: Record<Locus, string> = {
  K: "K, dominant black / brindle", E: "E, mask / recessive red", A: "A, agouti",
  B: "B, brown", D: "D, dilution", S: "S, piebald",
};

const MASK_OPTIONS = [
  { value: "", label: "Not known" },
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

const WHITE_OPTIONS = [
  { value: "", label: "Not known" },
  { value: "little", label: "Little or none" },
  { value: "some", label: "Some (chest, collar, feet)" },
  { value: "mostly", label: "Mostly white" },
];

const COLOR_OPTIONS = [{ value: "", label: "Not known" }, ...COLORS.map(c => ({ value: c, label: c }))];

const dnaSelectOptions = (l: Locus) =>
  [{ value: "", label: "Not tested" }, ...dnaOptions(l).map(o => ({ value: o, label: o }))];

function swatch(base: string): string {
  const coat = base.startsWith("Blue fawn") ? "#c4ab92" : base.startsWith("Red") ? "#b4632a"
    : base.startsWith("Blue") ? "#6d7886" : base.startsWith("Liver") ? "#6b3d26"
    : base.startsWith("Lilac") ? "#a08b86" : "#1c1a19";
  if (base.includes("tan")) return `linear-gradient(90deg, ${coat} 65%, #b4773a 65%)`;
  if (base.toLowerCase().includes("brindle")) {
    const stripe = base === "Brindle" ? "#1c1a19" : coat;
    return `repeating-linear-gradient(105deg, #a8682f 0 9px, ${stripe} 9px 15px)`;
  }
  return coat;
}

function ParentForm({ title, value, onChange }: ParentFormProps) {
  const set = (patch: Partial<Parent>) => onChange({ ...value, ...patch });
  return (
    <Paper withBorder radius="md" p="md" role="group" aria-label={title}>
      <Stack spacing="sm">
        <Text fw={700}>{title}</Text>
        <NativeSelect label="Visible color" data={COLOR_OPTIONS} value={value.color}
          onChange={e => set({ color: e.currentTarget.value })} />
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
                  <NativeSelect key={l} label={NAMES[l]} data={dnaSelectOptions(l)} value={value.dna[l] ?? ""}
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

const MIN_SHOWN = 0.01; // colors less likely than this are not listed

const pct = (p: number) => (p < 0.01 ? "under 1%" : `${Math.round(p * 100)}%`);

export default function CalculatorPage() {
  const [sire, setSire] = useState(emptyParent);
  const [dam, setDam] = useState(emptyParent);
  const ready = [sire, dam].every(p => p.color || Object.values(p.dna).some(Boolean));
  const litter = useMemo(() => (ready ? cross(sire, dam) : null), [sire, dam, ready]);
  const estimated = [sire, dam].some(p => LOCI.some(l => !p.dna[l]) || p.dna.K?.includes("K"));

  return (
    <Container size="md">
      <Title order={1} fz="xl" align="center" mb="xl" className="section-title">
        AmStaff color genetics calculator
      </Title>
      <SimpleGrid cols={2} spacing="md" breakpoints={[{ maxWidth: "sm", cols: 1 }]} sx={{ alignItems: "start" }}>
        <ParentForm title="Father" value={sire} onChange={setSire} />
        <ParentForm title="Mother" value={dam} onChange={setDam} />
      </SimpleGrid>
      <Stack spacing="md" mt="xl" aria-live="polite">
        <Title order={2} fz="lg">Puppy colors</Title>
        {!litter && <Text>Choose a color or enter a DNA result for both parents.</Text>}
        {litter && "error" in litter && <Alert color="red">{litter.error}</Alert>}
        {litter && "colors" in litter && <>
          {estimated && (
            <Text size="sm" color="dimmed">
              These percentages are estimates. Genes that are not fully known are filled in using assumed frequencies.
            </Text>
          )}
          <List listStyleType="none" spacing="xs" styles={{ itemWrapper: { display: "block" } }}>
            {litter.colors.filter(c => c.p >= MIN_SHOWN).map(c => (
              <List.Item key={c.base + c.mask}>
                <Group noWrap>
                  <Box w="5rem" h="2rem" sx={theme => ({
                    flexShrink: 0,
                    background: swatch(c.base),
                    borderRadius: theme.radius.sm,
                  })} />
                  <Text sx={{ flex: 1 }}>{c.base}{c.mask ? " with mask" : ""}</Text>
                  <Text fw={700}>{pct(c.p)}</Text>
                </Group>
              </List.Item>
            ))}
          </List>
          {litter.colors.some(c => c.p < MIN_SHOWN) && (
            <Text size="sm" color="dimmed">Colors with a chance under 1% are not shown.</Text>
          )}
          <Text>
            White (rough guide): little or none {pct(litter.white.little)}, some {pct(litter.white.some)}, mostly white {pct(litter.white.mostly)}.
          </Text>
        </>}
      </Stack>
    </Container>
  );
}
