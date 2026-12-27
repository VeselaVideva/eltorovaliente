import { Box, NativeSelect, Paper, Stack, Text } from "@mantine/core";

import { LOCI } from "../genetics";
import { dnaHint, dnaSelectOptions, dnaSummary, LOCUS_NAMES, MASK_OPTIONS, parentCoat, parentColorLabel, WHITE_OPTIONS } from "../parents";
import { AmstaffIllustration } from "./AmstaffIllustration";
import { CoatPicker } from "./CoatPicker";
import type { Parent } from "../genetics";
import type { ParentFormProps } from "../types";

export function ParentForm({ title, value, showDna, onChange }: ParentFormProps) {
  const set = (patch: Partial<Parent>) => onChange({ ...value, ...patch });
  const coat = parentCoat(value);
  const dna = dnaSummary(value);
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
        <CoatPicker title={title} value={value} onChange={set} />
        <NativeSelect label="Face mask" data={MASK_OPTIONS} value={value.mask}
          onChange={e => set({ mask: e.currentTarget.value as Parent["mask"] })} />
        <NativeSelect label="White" data={WHITE_OPTIONS} value={value.white}
          onChange={e => set({ white: e.currentTarget.value as Parent["white"] })} />
        {!showDna && dna && <Text size="sm" color="dimmed">DNA results in use: {dna}</Text>}
        {showDna && LOCI.map(l => (
          <NativeSelect key={l} label={LOCUS_NAMES[l]} description={dnaHint(l)} data={dnaSelectOptions(l)} value={value.dna[l] ?? ""}
            onChange={e => set({ dna: { ...value.dna, [l]: e.currentTarget.value || undefined } })} />
        ))}
      </Stack>
    </Paper>
  );
}
