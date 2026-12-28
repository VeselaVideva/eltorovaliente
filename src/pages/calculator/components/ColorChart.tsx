import { useState } from "react";

import { Badge, Box, Button, Group, Modal, Paper, SegmentedControl, SimpleGrid, Stack, Switch, Text, Title, UnstyledButton } from "@mantine/core";

import { CHART_ROWS, PATTERNS, PIGMENTS, shadeName, standardNote } from "../coats";
import { AmstaffIllustration } from "./AmstaffIllustration";
import { StandardWarning } from "./StandardWarning";
import type { White } from "../genetics";
import type { Coat, ColorChartProps } from "../types";

const WHITE_LEVELS = [
  { value: "little", label: "Little white" },
  { value: "some", label: "Irish-type (Boston)" },
  { value: "piebald", label: "Piebald" },
];

const nameOf = ({ pigment, pattern, tone }: Coat) => shadeName(pigment, pattern, !tone || tone === "cream" ? "medium" : tone);

export function ColorChart({ onExplore }: ColorChartProps) {
  const [mask, setMask] = useState(false);
  const [white, setWhite] = useState<White>("little");
  const [selected, setSelected] = useState<Coat | null>(null);

  const pattern = PATTERNS.find(p => p.pattern === selected?.pattern);
  const pigment = PIGMENTS.find(p => p.pigment === selected?.pigment);
  const note = selected && standardNote(selected);

  return (
    <Stack spacing="xl">
      <Text>
        Each row is a pattern and each column a dark pigment: black, blue, liver or lilac. Add a mask or white, and click a dog to learn more about it.
      </Text>
      <Group>
        <SegmentedControl size="xs" data={WHITE_LEVELS} value={white} onChange={value => setWhite(value as White)} />
        <Switch label="Dark mask" checked={mask} onChange={e => setMask(e.currentTarget.checked)} />
      </Group>
      {white === "piebald" && (
        <Text size="sm" color="dimmed">
          Every piebald dog has its patches in different places. The head can be half white, completely white or have color only on the ear. Each row shows one example; the position does not depend on the color.
        </Text>
      )}
      {CHART_ROWS.map(({ pattern: name, shade, label, genes, hint }, row) => (
        <Box key={label}>
          <Group spacing="xs" mb="xs">
            <Title order={2} fz="md">{label}</Title>
            <Badge fz="0.875rem" variant="light" sx={{ textTransform: "none" }}>{genes}</Badge>
          </Group>
          {hint && <Text size="sm" color="dimmed" mb="xs">{hint}</Text>}
          <SimpleGrid cols={4} spacing="sm" breakpoints={[{ maxWidth: "sm", cols: 2 }]}>
            {PIGMENTS.map(({ pigment: color }) => {
              const coat: Coat = { pigment: color, pattern: name, mask: mask && name !== "solid", white, tone: shade, layout: row };
              const discouraged = standardNote(coat);
              return (
                <UnstyledButton key={color} onClick={() => setSelected(coat)}>
                  <Paper withBorder radius="md" p="xs" pos="relative" sx={theme => ({ "&:hover": { borderColor: theme.colors.blue[5] } })}>
                    {discouraged && <Box pos="absolute" top={6} right={6}><StandardWarning note={discouraged} /></Box>}
                    <AmstaffIllustration coat={coat} label="" />
                    <Text size="sm" align="center" mt={4}>{nameOf(coat)}</Text>
                  </Paper>
                </UnstyledButton>
              );
            })}
          </SimpleGrid>
        </Box>
      ))}
      <Modal opened={!!selected} onClose={() => setSelected(null)} size="lg" centered closeButtonProps={{ "aria-label": "Close" }}
        title={selected && <Text fw={700}>{nameOf(selected)}</Text>}>
        {selected && pattern && pigment && (
          <Stack spacing="sm">
            <Box maw={380} w="100%" mx="auto">
              <AmstaffIllustration coat={selected} label={nameOf(selected)} />
            </Box>
            <Group spacing="xs">
              <Badge fz="0.875rem" sx={{ textTransform: "none" }}>{pattern.genes} {pigment.genes}</Badge>
              <Badge fz="0.875rem" variant="outline" sx={{ textTransform: "none" }}>Nose: {pigment.nose}</Badge>
              {note && <Badge fz="0.875rem" color="orange" styles={{ root: { height: "auto" }, inner: { whiteSpace: "normal" } }} sx={{ textTransform: "none" }}>{note}</Badge>}
            </Group>
            <Text size="sm">{pattern.note}</Text>
            <Text size="sm">{pigment.note}</Text>
            <Button variant="light" onClick={() => { onExplore(selected); setSelected(null); }}>
              Open in the gene explorer
            </Button>
          </Stack>
        )}
      </Modal>
    </Stack>
  );
}
